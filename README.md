# Restart Required to Update: The Honest One-Line Popup

[![make.fun · u-bryanphan-restart-required-to-update-the-honest-one-38780de7](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![rank](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/vansouthrace/restart-required-honest-popup/rank.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![reward](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/vansouthrace/restart-required-honest-popup/reward.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7)

Entry for the [make.fun bounty "Restart Required to Update: The Honest One-Line Popup"](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7) — write one brutally honest `Restart Required to Install Updates` popup line (max 199 characters) that interrupts someone mid-work. Pairwise AI-judged on wit, comedic timing, painful realism, worst-moment timing, and vivid specificity. Top 5 share $10.

## The entry

> Restart required to install updates. Mid-sentence in your dream-job interview, screen-sharing 40 unsaved tabs — the hiring manager just said 'impressive.' I waited for that. [Restart now]

187 characters, one line. The popup doesn't just interrupt work — it waits for the exact second the hiring manager says "impressive", mid-sentence, while you're screen-sharing 40 unsaved tabs in your dream-job interview. Public humiliation, smug timing, zero mercy.

## Why this line

The field of 1,156 entries is saturated with the same late-night-work scene ("40 unsaved tabs, 2 a.m. draft, countdown, moved one icon"). This entry picks a scene no other entry uses — a live job interview — where the interruption is not just annoying but career-ending, and the popup's confession ("I waited for that") lands on the one compliment that made the moment perfect. Worst-moment timing, vivid specificity, and a first-person smug voice, in 187 characters.

## Verify locally

```sh
node main.ts
wc -m /output/entry.txt   # 187
```

The entry line is exactly one line of UTF-8 text, 1–199 characters, with no trailing newline.

## How it works

`main.ts` (Node 22, no dependencies) writes the line to `/output/entry.txt`, with a guard that refuses to write anything over the 199-character gate.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
