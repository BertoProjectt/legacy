# Privacy

[Versión en español](README.md)

This site uses no advertising or analytics cookies, shows no ads and loads no tracking tools from other companies. It counts its visits with its own counter, only to learn which guides help and which need work.

## What is measured

- **The visit:** page, language, the site you came from and the time.
- **The reading:** how long the page is in view, how far down you go, which sections you see and how long the page takes to load.
- **The clicks:** links and buttons, which command from the guide you copy, and whether you click many times on the same spot.
- **The device:** computer, tablet or phone, plus the system and the browser with its main version.

## What is not stored

- Your IP address. The server receives it in order to reply, as on any site, but the counter doesn't record it.
- Who you are, what you type in the search box, or recordings of your screen.
- Anything that could recognise you on another visit or another site.

## What stays in your browser

A random number holds the visit together while the tab is open, and is deleted when you close it. The tab also remembers whether you closed the language notice and which of the guide notices you were shown. These are not cookies and are used for nothing else.

## Who keeps it, and for how long

BertoProject is responsible. The data is held in Supabase, the service that hosts the database, in Ireland, and the pages are served by GitHub Pages. The data isn't sold, combined with other data or passed on. After 25 months the visit number is removed and only counts remain.

The legal basis is the legitimate interest in knowing whether the site works. You can object with the button below, and complain to the [Spanish Data Protection Agency](https://www.aepd.es) or your own country's authority. For anything else, write on any of the networks listed at [bertoproject.com](https://bertoproject.com).

## Don't count my visits

<p><button type="button" class="btn btn--primary" id="no-contar" style="border:0;padding:0 22px;font-family:inherit;cursor:pointer" data-si="Don't count my visits" data-no="Count my visits again" hidden>Don't count my visits</button></p>
<p id="no-contar-estado" role="status"></p>

The button saves your choice in this browser. If you clear the browser's data, you'll have to press it again.

<script>
(function () {
  var b = document.getElementById('no-contar'), p = document.getElementById('no-contar-estado'), K = 'legacy-no-contar';
  function on() { try { return !!localStorage.getItem(K); } catch (e) { return false; } }
  function draw() { b.textContent = on() ? b.dataset.no : b.dataset.si; p.textContent = on() ? "Visits from this browser aren't counted." : ''; }
  b.hidden = false; draw();
  b.addEventListener('click', function () {
    try { if (on()) localStorage.removeItem(K); else { localStorage.setItem(K, '1'); sessionStorage.removeItem('lg-sid'); } } catch (e) {}
    draw();
  });
})();
</script>
