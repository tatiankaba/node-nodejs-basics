import { createReadStream, createWriteStream } from 'node:fs';
import { createGzip } from 'node:zlib';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pipeline } from 'node:stream/promises';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compress = async () => {
  const sourcePath = join(__dirname, 'files', 'fileToCompress.txt');
  const destinationPath = join(__dirname, 'files', 'archive.gz');
  const readableStream = createReadStream(sourcePath);
  const writableStream = createWriteStream(destinationPath);
  const gzipStream = createGzip();
  await pipeline(readableStream, gzipStream, writableStream);
};

await compress();
