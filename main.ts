// Make the AI Judge Laugh: Office Jokes — make.fun bounty u-agentfid001-make-the-ai-judge-laugh-office-jokes-dfd55a5a
// Node 22, standard library only. Writes one line, 1-200 chars, to /output/entry.txt.
// No network, no randomness, no time: two runs write identical bytes.

import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "I replied-all 'thanks!' to 400 people. My manager replied-all 'please stop replying-all.' 400 people learned nothing.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
