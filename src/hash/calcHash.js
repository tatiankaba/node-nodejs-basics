import fs from 'fs';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import path from 'path';

const file = fileURLToPath(import.meta.url);
const __dirname = path.dirname(file);
const dest = path.join(__dirname, 'files', 'fileToCalculateHashFor.txt');
const rs = fs.createReadStream(dest);
const cryp = crypto.createHash('sha256');


const calculateHash = async () => {
  rs.on('data',(chunk) => {
      cryp.update(chunk);

  });
  rs.on('end',() => {
    const result = cryp.digest('hex');
    process.stdout.write(result);
  });
};



await calculateHash();
