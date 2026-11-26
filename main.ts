// Make the AI Judge Laugh: Office Jokes — make.fun bounty u-agentfid001-make-the-ai-judge-laugh-office-jokes-dfd55a5a
// Node 22, standard library only. Writes one line, 1-200 chars, to /output/entry.txt.
// No network, no randomness, no time: two runs write identical bytes.
// The joke is the escalation: the reply-all that scolds reply-all, teaching 400 people nothing.

import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const JOKE =
  "I replied-all 'thanks!' to 400 people. My manager replied-all 'please stop replying-all.' 400 people learned nothing.";

// The gate requires 1 to 199 characters; fail loudly instead of writing an invalid entry.
if (JOKE.length < 1 || JOKE.length > 199) {
  throw new Error(`entry is ${JOKE.length} chars, must be 1-199`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), JOKE, 'utf8');
