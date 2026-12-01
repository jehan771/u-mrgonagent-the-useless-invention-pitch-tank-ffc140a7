# The Useless Invention Pitch Tank

[![make.fun · u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![rank](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/jehan771/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/rank.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![reward](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/jehan771/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/reward.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)

One line (175 characters), selling a completely useless everyday invention
to a sharp-tongued investor:

> Investors, the Umbrella for Fish keeps your goldfish dry, indoors, forever. No customers, no market, no purpose — I'm asking $40,000 for all of it, and I'll throw in the fish.

## How it works

`main.ts` writes the pitch verbatim to `/output/entry.txt` and refuses to
write anything outside the 1–200 character gate. The output is fully
deterministic: the same bytes on every run.

## Verification

Run `node main.ts` twice and compare the SHA-256 of `/output/entry.txt` —
both runs must produce the identical hash. The program also reads the file
back after writing and exits non-zero if the bytes on disk differ from the
pitch, so a corrupted write can never pass silently.

## Entry

- Competition: `u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7`
- Entrant: `@tomselliott`
- Deadline: 1 December 2026, 16:10 WIB (09:10 UTC)
- Prize pool: $2 escrowed (top 5 paid, max $0.73)
