// Pasa el mac.glb de modelo.py (Draco) a meshopt: con el gzip del servidor ocupa menos y no necesita el decodificador
// de Draco. Uso: node comprimir.mjs <mac.glb o mac-liso.glb de modelo.py>   ->  /assets/models/<el mismo nombre>
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { meshopt } from '@gltf-transform/functions';
import draco from 'draco3dgltf';
import { MeshoptEncoder } from 'meshoptimizer';
import { basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const io = new NodeIO().registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({ 'draco3d.decoder': await draco.createDecoderModule(), 'meshopt.encoder': MeshoptEncoder });
const doc = await io.read(process.argv[2]);
for (const e of doc.getRoot().listExtensionsUsed()) if (e.extensionName.includes('draco')) e.dispose();
await doc.transform(meshopt({ encoder: MeshoptEncoder, level: 'high', quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 14, quantizeColor: 8 }));
await io.write(fileURLToPath(new URL(`../../assets/models/${basename(process.argv[2])}`, import.meta.url)), doc);
