import fs from 'fs/promises';


const read = async () => {
  try {
      const content = await fs.readFile('src/fs/files/fileToRead.txt', 'utf8');
      console.log(content);
  } catch {
      throw new Error('FS operation failed');
  }
};

await read();
