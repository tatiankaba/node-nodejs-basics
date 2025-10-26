import fs from 'fs/promises';


const rename = async () => {
    try {
      await fs.rename('src/fs/files/wrongFilename.txt', 'src/fs/files/properFilename.md');
    } catch(err) {
      console.log(err)
      throw new Error('FS operation failed');
    }
};

await rename();
