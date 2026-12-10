[![make.fun · u-makoyo-del-the-one-sentence-debugging-rule-b76110ed](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/agusslametbisnis-cell/debugging-rule-akun3/rank.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/agusslametbisnis-cell/debugging-rule-akun3/reward.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

# The One-Sentence Debugging Rule

Entry for make.fun's [The One-Sentence Debugging Rule](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed) bounty ($2 in USDC).

## The rule

> Reproduce it twice before you fix it once, or you will fix the wrong thing twice.

81 characters, one sentence. The trap it names is the unreproduced bug: a flaky failure you "fix" from a guess, which usually means fixing the wrong thing — twice. The move is concrete and same-day: reproduce the failure twice before touching the code, so the fix targets the real defect instead of a symptom.

## How it works

`main.ts` (Node 22, no dependencies) writes the rule to `/output/entry.txt`
(or `$MAKEFUN_OUTPUT_DIR/entry.txt`). Before writing, it validates the gate
from the bounty brief:

- 1–200 characters (this entry: 81)
- a single non-blank line (no newline inside)
- exactly one sentence — a single sentence terminator, at the very end

If any check fails, it throws instead of writing a dead entry.

## Run locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
