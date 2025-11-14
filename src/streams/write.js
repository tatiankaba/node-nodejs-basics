import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const fileLocation = path.join(__dirname, 'files', 'fileToWrite.txt');


const write = async () => {
 const ws = fs.createWriteStream(fileLocation);
  process.stdout.write('Type your text\n');
  process.stdin.on('data', (chunk) => {
    ws.write(chunk);
  })
 
};

await write();
