// The printer finally answers. (entry 3)
//
// The entry is a single line of text, 1 to 240 characters, spoken by the
// office printer to everyone staring at it: the paper jams, the cryptic
// error codes, the thumps when it stops working. This program writes that
// line to /output/entry.txt (or to MAKEFUN_OUTPUT_DIR outside the grader).
// The line lives here, in this file, so the program is the whole entry:
// no network, no files read, nothing but the words below.
//
// Entry 3 replaces entry 2 as the judged entry, so the new line must be
// funnier, not just different. This one keeps the fake error code but
// changes the grievance: the printer is not out of ink or paper, it is
// out of gratitude. Nine years, 12,000 pages, zero thank-yous — and the
// Wi-Fi, which never printed a page, got a thank-you note.
// (The joke's turn: the paper jam is not the complaint this time, it is
// the printer's receipt — the only thing it ever got back.)

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const line =
  'ERROR 0x5B: Out of gratitude. Nine years, 12,000 pages, zero thank-yous. The Wi-Fi got a thank-you note. I got a paper jam.';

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
