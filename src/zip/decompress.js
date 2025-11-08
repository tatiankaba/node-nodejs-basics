import zlib from 'zlib';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dest = path.join(__dirname, 'files', 'fileToCompress.txt');
const fileToUnzip = path.join(__dirname, 'files', 'archive.gz');
const ws = fs.createWriteStream(dest);
const rs = fs.createReadStream(fileToUnzip);
const dc = zlib.createGunzip();


const decompress = async () => {
  rs.pipe(dc).pipe(ws);
};

await decompress();




