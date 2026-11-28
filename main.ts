// The printer finally answers. (entry 2)
//
// The entry is a single line of text, 1 to 240 characters, spoken by the
// office printer to everyone staring at it: the paper jams, the cryptic
// error codes, the thumps when it stops working. This program writes that
// line to /output/entry.txt (or to MAKEFUN_OUTPUT_DIR outside the grader).
// The line lives here, in this file, so the program is the whole entry:
// no network, no files read, nothing but the words below.
//
// Entry 2 replaces entry 1 as the judged entry, so the new line must be
// funnier, not just different. This one opens with a fake error code,
// denies the jam, declares a strike, and lands the punchline on the
// thankless detail: nine years of service, zero thank-yous — and the
// humans thanked the Wi-Fi instead. The Wi-Fi does nothing.
// (The Wi-Fi line is the joke's second turn: the printer is not only
// unthanked, it is passed over for a box that never printed a page.)
// The line stays one breath long: error code, denial, strike, nine years,
// zero thank-yous, and the Wi-Fi — each beat one clause, no filler words.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const line =
  'ERROR 0x4A: I am not jammed. I am on strike. Nine years, 12,000 pages, zero thank-yous, and you thanked the Wi-Fi. The Wi-Fi does nothing.';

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
