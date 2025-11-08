import fs from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const pathFile = path.join(__dirname, '/files/fileToRead.txt')

const read = async () => {
  const rs = fs.createReadStream(pathFile);
  rs.on('data', (chunk) => {
    process.stdout.write(chunk.toString());
  })

  rs.on('end', ()=>{
    process.stdout.write('\nDone');
    process.exit();
  })
}



await read();
