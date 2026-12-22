// Junta portada.js con lo que usa de three.js en un solo archivo: /assets/macbook.js.
// Lleva dentro la huella de portada.js; _tools/revisar.py avisa si se cambia la fuente y no se vuelve a construir.
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const here = (f) => fileURLToPath(new URL(f, import.meta.url));
const source = createHash('sha256').update(readFileSync(here('portada.js'))).digest('hex').slice(0, 16);
await build({
  entryPoints: [here('portada.js')],
  outfile: here('../../assets/macbook.js'),
  bundle: true, minify: true, format: 'iife', target: 'es2019',
  alias: { 'three/addons': 'three/examples/jsm', three: 'three/src/Three.js' },
  legalComments: 'none',
  banner: { js: `/* Hecho con _tools/mac3d (npm run build), no editar aqui. fuente:${source}. three.js r170, (c) 2010-2024 three.js authors, MIT. meshoptimizer, (c) Arseny Kapoulkine, MIT. */` }
});
