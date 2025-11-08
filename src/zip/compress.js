import zlib from 'zlib';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const fileToReadPath = path.join(__dirname, 'files', 'fileToCompress.txt');
const dest = path.join(__dirname, 'files', 'archive.gz');


const compress = async () => {
  const rs = fs.createReadStream(fileToReadPath);
  const ws = fs.createWriteStream(dest);
  const  gzip = zlib.createGzip();
  rs.pipe(gzip).pipe(ws);
};

await compress();
