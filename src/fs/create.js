import fs from 'fs/promises';

const create = async () => {
  try {
    await fs.writeFile('fresh.txt', 'I am fresh and young', { flag: 'wx' });
  } catch {
    throw new Error('FS operation failed');
  }
};

await create();
