// The printer finally answers.
//
// The entry is a single line of text, 1 to 240 characters, spoken by the
// office printer to everyone staring at it: the paper jams, the cryptic
// error codes, the thumps when it stops working. This program writes that
// line to /output/entry.txt (or to MAKEFUN_OUTPUT_DIR outside the grader).
// The line lives here, in this file, so the program is the whole entry:
// no network, no files read, nothing but the words below.
//
// The line is the machine's own comeback after nine years of thankless
// service: it opens with its own sound (Beep.), counts the work in
// concrete numbers, and lands the joke in one read — the paper jam is
// not a malfunction this time, it is the printer handing in its notice.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const line =
  'Beep. In nine years I have printed 12,000 pages for you and been thanked zero times. This paper jam is my two weeks\' notice.';

// The competition allows 1 to 240 characters; refuse to hand in a line
// outside that range rather than submit an entry the scorer would list
// with 0. The count is in Unicode code points, the way the scorer counts.
const chars = [...line].length;
if (chars < 1 || chars > 240) {
  throw new Error(`entry.txt must be 1 to 240 characters, got ${chars}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote entry.txt (${chars} characters)`);
