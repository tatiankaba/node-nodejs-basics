import { createReadStream, createWriteStream } from 'node:fs';
import { createGunzip } from 'node:zlib';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pipeline } from 'node:stream/promises';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const decompress = async () => {
  const archivePath = join(__dirname, 'files', 'archive.gz');
  const outputPath = join(__dirname, 'files', 'fileToCompress.txt');
  const readableStream = createReadStream(archivePath);
  const writableStream = createWriteStream(outputPath);
  const gunzipStream = createGunzip();
  await pipeline(readableStream, gunzipStream, writableStream);
};

await decompress();
