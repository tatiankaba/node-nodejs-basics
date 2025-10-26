import { createWriteStream } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const write = async () => {
    const filePath = join(__dirname, 'files', 'fileToWrite.txt');
    const writableStream = createWriteStream(filePath, { encoding: 'utf-8' });
    process.stdin.pipe(writableStream);
    console.log('Insert text, write Ctrl + D to terminate):');
    writableStream.on('finish', () => {
    console.log('Done!');
  });
};

await write();
