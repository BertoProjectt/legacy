/*
 * Intl.NumberFormat / toLocaleString on macOS 10.15 Catalina.
 *
 * Catalina ships ICU 64. The JavaScriptCore inside Claude Code (Bun) builds
 * number "skeletons" with syntax from ICU 67+ (for example "integer-width/*0"),
 * so ICU 64 answers U_NUMBER_SKELETON_SYNTAX_ERROR and every
 * Intl.NumberFormat, Number.prototype.toLocaleString and Intl.PluralRules
 * throws "Failed to initialize NumberFormat".
 *
 * This wrapper rewrites the skeleton to the ICU 64 syntax before calling the
 * system function. If ICU still refuses it, it drops the tokens ICU does not
 * understand, one by one, so the formatter always opens (worst case: slightly
 * different formatting, never a crash).
 *
 * Included from icu.c. Define NUMSKEL_REAL_LIB / NUMSKEL_REAL_SYM to test it
 * against another ICU build.
 */
#include <dlfcn.h>
#include <stdio.h>
#include <string.h>

#ifndef NUMSKEL_REAL_LIB
#define NUMSKEL_REAL_LIB "/usr/lib/libicucore.A.dylib"
#endif
#ifndef NUMSKEL_REAL_SYM
#define NUMSKEL_REAL_SYM "unumf_openForSkeletonAndLocale"
#define NUMSKEL_CLOSE_SYM "unumf_close"
#endif

typedef void* (*numskel_open_fn)(const UChar*, int32_t, const char*, UErrorCode*);
typedef void (*numskel_close_fn)(void*);

static numskel_open_fn numskel_real_open(void){
  static numskel_open_fn f;
  if (!f){ void* h = dlopen(NUMSKEL_REAL_LIB, RTLD_LAZY | RTLD_LOCAL); if (h) f = (numskel_open_fn)dlsym(h, NUMSKEL_REAL_SYM); }
  return f;
}
static numskel_close_fn numskel_real_close(void){
  static numskel_close_fn f;
  if (!f){ void* h = dlopen(NUMSKEL_REAL_LIB, RTLD_LAZY | RTLD_LOCAL); if (h) f = (numskel_close_fn)dlsym(h, NUMSKEL_CLOSE_SYM); }
  return f;
}

/* ECMA-402 simple units -> ICU 64 "type-subtype" identifiers */
static const char* const numskel_units[][2] = {
  {"acre","area-acre"},{"hectare","area-hectare"},{"percent","concentr-percent"},
  {"bit","digital-bit"},{"byte","digital-byte"},{"kilobit","digital-kilobit"},{"kilobyte","digital-kilobyte"},
  {"megabit","digital-megabit"},{"megabyte","digital-megabyte"},{"gigabit","digital-gigabit"},{"gigabyte","digital-gigabyte"},
  {"terabit","digital-terabit"},{"terabyte","digital-terabyte"},{"petabyte","digital-petabyte"},
  {"nanosecond","duration-nanosecond"},{"microsecond","duration-microsecond"},{"millisecond","duration-millisecond"},
  {"second","duration-second"},{"minute","duration-minute"},{"hour","duration-hour"},{"day","duration-day"},
  {"week","duration-week"},{"month","duration-month"},{"year","duration-year"},
  {"millimeter","length-millimeter"},{"centimeter","length-centimeter"},{"meter","length-meter"},{"kilometer","length-kilometer"},
  {"inch","length-inch"},{"foot","length-foot"},{"yard","length-yard"},{"mile","length-mile"},{"mile-scandinavian","length-mile-scandinavian"},
  {"gram","mass-gram"},{"kilogram","mass-kilogram"},{"ounce","mass-ounce"},{"pound","mass-pound"},{"stone","mass-stone"},
  {"celsius","temperature-celsius"},{"fahrenheit","temperature-fahrenheit"},{"degree","angle-degree"},
  {"liter","volume-liter"},{"milliliter","volume-milliliter"},{"gallon","volume-gallon"},{"fluid-ounce","volume-fluid-ounce"},
  {"kilometer-per-hour","speed-kilometer-per-hour"},{"meter-per-second","speed-meter-per-second"},{"mile-per-hour","speed-mile-per-hour"},
  {"liter-per-kilometer","consumption-liter-per-kilometer"},{"mile-per-gallon","consumption-mile-per-gallon"},
};
static const char* numskel_unit(const char* u, size_t n){
  for (size_t i = 0; i < sizeof numskel_units / sizeof *numskel_units; i++)
    if (strlen(numskel_units[i][0]) == n && !strncmp(numskel_units[i][0], u, n)) return numskel_units[i][1];
  return NULL;
}

static int numskel_put(char* out, size_t cap, size_t* o, const char* s, size_t n){
  if (*o + n + 2 >= cap) return 0;
  if (*o) out[(*o)++] = ' ';
  memcpy(out + *o, s, n); *o += n; out[*o] = 0; return 1;
}

/* Rewrites one ICU 67+ token to ICU 64. Returns 0 if out of space. */
static int numskel_token(const char* t, size_t n, char* out, size_t cap, size_t* o){
  char buf[160];
  if (n >= sizeof buf) return numskel_put(out, cap, o, t, n);
  memcpy(buf, t, n); buf[n] = 0;
#define IS(x) (!strcmp(buf, x))
  if (!strncmp(buf, "integer-width/*", 15)) buf[14] = '+';                    /* ICU 67: '*' was '+' */
  else if (IS("sign-negative")) strcpy(buf, "sign-auto");                     /* ICU 69 */
  else if (IS("sign-accounting-negative")) strcpy(buf, "sign-accounting");    /* ICU 69 */
  else if (IS("rounding-mode-half-ceiling") || IS("rounding-mode-half-floor") || IS("rounding-mode-half-odd"))
    strcpy(buf, "rounding-mode-half-up");                                     /* ICU 69 */
  else if (IS("unit-width-formal")) strcpy(buf, "unit-width-short");          /* ICU 68 */
  else if (!strncmp(buf, "unit/", 5)){                                        /* ICU 68 concise units */
    const char* u = buf + 5; const char* per = strstr(u, "-per-");
    const char* a = numskel_unit(u, strlen(u));
    char tmp[200];
    if (a){ snprintf(tmp, sizeof tmp, "measure-unit/%s", a); return numskel_put(out, cap, o, tmp, strlen(tmp)); }
    if (per){
      const char* x = numskel_unit(u, (size_t)(per - u)); const char* y = numskel_unit(per + 5, strlen(per + 5));
      if (x && y){ snprintf(tmp, sizeof tmp, "measure-unit/%s per-measure-unit/%s", x, y); return numskel_put(out, cap, o, tmp, strlen(tmp)); }
    }
  }
  else if (buf[0] == '.' || buf[0] == '@'){
    size_t l = strlen(buf);
    if (l > 2 && !strcmp(buf + l - 2, "/w")) buf[l -= 2] = 0;                /* ICU 69: trailingZeroDisplay */
    char* slash = strchr(buf, '/');                                           /* ICU 69: ".##/@@@r" roundingPriority */
    if (slash && (buf[l - 1] == 'r' || buf[l - 1] == 's')) *slash = 0;
    for (char* c = buf; *c; c++) if (*c == '*') *c = '+';                     /* ICU 67: "@@*" was "@@+" */
  }
#undef IS
  return numskel_put(out, cap, o, buf, strlen(buf));
}

static void* numskel_try(const char* sk, const char* loc, UErrorCode* status){
  UChar u[512]; int32_t n = 0;
  for (; sk[n] && n < 511; n++) u[n] = (UChar)(unsigned char)sk[n];
  u[n] = 0;
  *status = 0;
  return numskel_real_open()(u, n, loc, status);
}

void* unumf_openForSkeletonAndLocale(const UChar* skeleton, int32_t len, const char* locale, UErrorCode* status){
  numskel_open_fn real = numskel_real_open();
  if (!real){ FAIL(status); return NULL; }
  if (status && *status > 0) return NULL;

  void* f = real(skeleton, len, locale, status);
  if (*status <= 0) return f;

  /* Skeletons are ASCII. Copy to char, rewrite token by token. */
  char in[512], out[640]; size_t n = 0, o = 0;
  if (len < 0) while (skeleton[n]) n++; else n = (size_t)len;
  if (n >= sizeof in) return f;
  for (size_t i = 0; i < n; i++){ if (skeleton[i] > 0x7f) return f; in[i] = (char)skeleton[i]; }
  in[n] = 0; out[0] = 0;
  for (char* t = in; *t; ){
    while (*t == ' ') t++;
    char* e = t; while (*e && *e != ' ') e++;
    if (e > t && !numskel_token(t, (size_t)(e - t), out, sizeof out, &o)) break;
    t = e;
  }
  f = numskel_try(out, locale, status);
  if (*status <= 0) return f;

  /* Still refused: keep only the tokens ICU 64 accepts. */
  char kept[640] = "", test[640]; size_t k = 0;
  numskel_close_fn close = numskel_real_close();
  for (char* t = out; *t; ){
    while (*t == ' ') t++;
    char* e = t; while (*e && *e != ' ') e++;
    if (e > t){
      size_t m = (size_t)(e - t);
      /* "measure-unit/x per-measure-unit/y" must travel together */
      if (!strncmp(e, " per-measure-unit/", 18)){ e += 1; while (*e && *e != ' ') e++; m = (size_t)(e - t); }
      if (k + m + 2 < sizeof test){
        memcpy(test, kept, k); size_t q = k; if (q) test[q++] = ' ';
        memcpy(test + q, t, m); test[q + m] = 0;
        void* g = numskel_try(test, locale, status);
        if (*status <= 0){ if (g && close) close(g); memcpy(kept, test, q + m + 1); k = q + m; }
      }
    }
    t = e;
  }
  return numskel_try(kept, locale, status);
}
