// One mosquito, standing ovation: the 5 AM alarm, revised.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const LINE = '5 AM! I switched your alarm to one mosquito. Thank you for the applause.';
const output = process.argv[2] ?? '/output/entry.txt';

mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, LINE, 'utf8');
