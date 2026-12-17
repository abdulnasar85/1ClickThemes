import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createZip } from '../src/lib/zip.js';

const root = new URL('../', import.meta.url);
const extensionDir = new URL('extension/', root);
const outputDir = new URL('dist-extension/', root);
const outputFile = new URL('one-click-themes-extension.zip', outputDir);

async function collect(dir, prefix = '') {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    if (entry.name.startsWith('.')) continue;
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    const url = new URL(entry.isDirectory() ? `${entry.name}/` : entry.name, dir);
    if (entry.isDirectory()) {
      files.push(...(await collect(url, relative)));
    } else {
      files.push({ name: relative, data: new Uint8Array(await readFile(url)) });
    }
  }
  return files;
}

const files = await collect(extensionDir);
const blob = createZip(files);
await mkdir(outputDir, { recursive: true });
await writeFile(outputFile, new Uint8Array(await blob.arrayBuffer()));
console.log(`Packaged ${files.length} files into ${fileURLToPath(outputFile)}`);
