import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const calculateHash = async () => {
  const filePath = join(__dirname, 'files', 'fileToCalculateHashFor.txt');
  const stream = createReadStream(filePath);
  const hash = createHash('sha256');
  stream.on('data', (chunk) => hash.update(chunk));
  stream.on('end', () => {
    console.log(hash.digest('hex'));
  });
};

await calculateHash();
