import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

const excuse = "My cat scheduled a standup with the vet and I'm the only one with the calendar invite.";
writeFileSync(`${out}/excuse.txt`, excuse);
console.log(excuse);
