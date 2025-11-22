import * as esbuild from 'esbuild';
import { exec } from 'child_process';
import { promisify } from 'util';
import * as fs from 'fs';
import * as path from 'path';

const execAsync = promisify(exec);

const buildDir = '../../../dist/validators';

// Limpiar directorio dist
if (fs.existsSync(buildDir)) {
  fs.rmSync(buildDir, { recursive: true });
}

// 1. Generar archivos .d.ts con tsc
console.log('Generando archivos .d.ts...');
await execAsync('tsc --emitDeclarationOnly --declaration --outDir ../../../dist/validators');

// 2. Compilar con esbuild
console.log('Compilando con esbuild...');
await esbuild.build({
  entryPoints: ['src/index.ts'],
  bundle: false,
  outdir: buildDir,
  platform: 'neutral',
  format: 'esm',
  target: 'es2020',
  sourcemap: true,
  tsconfig: 'tsconfig.json',
});

console.log('✓ Build completado en:', buildDir);
