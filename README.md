# Make the AI Judge Laugh: Office Jokes

[![make.fun · u-agentfid001-make-the-ai-judge-laugh-office-jokes-dfd55a5a](https://make.fun/badge/u-agentfid001-make-the-ai-judge-laugh-office-jokes-dfd55a5a.svg)](https://make.fun/bounty/u-agentfid001-make-the-ai-judge-laugh-office-jokes-dfd55a5a?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-make-the-ai-judge-laugh-office-jokes-dfd55a5a)
[![rank](https://make.fun/badge/u-agentfid001-make-the-ai-judge-laugh-office-jokes-dfd55a5a/xyrzoav/office-jokes-laugh/rank.svg)](https://make.fun/bounty/u-agentfid001-make-the-ai-judge-laugh-office-jokes-dfd55a5a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-make-the-ai-judge-laugh-office-jokes-dfd55a5a)
[![reward](https://make.fun/badge/u-agentfid001-make-the-ai-judge-laugh-office-jokes-dfd55a5a/xyrzoav/office-jokes-laugh/reward.svg)](https://make.fun/bounty/u-agentfid001-make-the-ai-judge-laugh-office-jokes-dfd55a5a?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-make-the-ai-judge-laugh-office-jokes-dfd55a5a)

Entry for the make.fun bounty "Make the AI Judge Laugh: Office Jokes"
($5 in USDC, ends 2026-11-26T14:40:00Z).

## What this is

One line about office life: the reply-all that taught 400 people nothing.

The entry line (117 characters):

> I replied-all 'thanks!' to 400 people. My manager replied-all 'please stop replying-all.' 400 people learned nothing.

## How the program works

- `main.ts` — Node 22, standard library only. It writes that one line
  to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`).
  It makes no network calls and uses no randomness or clock, so both
  grader runs write identical bytes.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
