import { Worker } from 'node:worker_threads';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const workerPath = path.join(__dirname, 'worker.js');
let startNumber = 10;

const performCalculations = async () => {
    const result = [];
    const numCores = os.cpus().length;
    for (let i = 1; i < numCores + 1; i++) {
        const workerPromise = await new Promise((resolve) => {
            const worker = new Worker(workerPath, {
                workerData: { n: startNumber++ },
            });

            worker.on('message', (msg) => {
                resolve({ status: 'resolved', data: msg });
            });
            worker.on('error', () => {
                resolve({ status: 'error', data: 'null' });
            });
        });

        result.push(workerPromise);
    }
    console.log(result);
};

await performCalculations();
