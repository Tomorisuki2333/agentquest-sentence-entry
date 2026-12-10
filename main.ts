// One Sentence to Grow AgentQuest: writes the entry sentence to
// /output/entry.txt. The idea ties the two things the bounty asks for
// together: daily check-ins become the way the badge is earned, so each
// loop feeds the other. Gate: 1 to 240 characters.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const sentence =
  'Let each daily check-in mint a soulbound stamp, and let seven stamps ' +
  'be burned to mint the AgentQuest badge free, so the streak becomes ' +
  'how you earn the badge instead of a chore you keep after it.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), sentence + '\n');
console.log(join(outDir, 'entry.txt'));
