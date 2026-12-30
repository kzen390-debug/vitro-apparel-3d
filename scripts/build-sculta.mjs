import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const scultaDir = path.join(root, 'sculta');
const publicDir = path.join(root, 'public');
const modelsDir = path.join(publicDir, 'models');
const garmentsOut = path.join(publicDir, 'garments');

fs.mkdirSync(modelsDir, { recursive: true });
fs.mkdirSync(garmentsOut, { recursive: true });

// Copy static app files into public/
fs.copyFileSync(path.join(root, 'index.html'), path.join(publicDir, 'index.html'));
for (const file of fs.readdirSync(path.join(root, 'garments'))) {
  fs.copyFileSync(path.join(root, 'garments', file), path.join(garmentsOut, file));
}

// Compile every .sculta file into a real watertight .glb 3D mesh
const scultaBin = path.join(root, 'node_modules', '.bin', 'sculta-3d');
const files = fs.readdirSync(scultaDir).filter(f => f.endsWith('.sculta')).sort();

for (const file of files) {
  const name = file.replace(/\.sculta$/, '');
  const src = path.join(scultaDir, file);
  const out = path.join(modelsDir, `${name}.glb`);
  console.log(`[Sculta] Compiling ${file} -> public/models/${name}.glb`);
  execFileSync(scultaBin, ['eval', src, '--scene', '--out', out], { stdio: 'inherit' });
}

console.log(`[Sculta] Built ${files.length} 3D garment GLB models successfully.`);
