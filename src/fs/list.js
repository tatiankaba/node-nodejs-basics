import fs from 'fs/promises';

const list = async () => {
  try {
    const files = await fs.readdir('src/fs/files', {recursive: true});
      for (const file of files) {
            console.log(file);
      }
  } catch {
        throw new Error('FS operation failed');
  }
};

await list();
