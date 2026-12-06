# One Line, 2027: The First AI on Trial

[![make.fun · u-coral-puffin-64-5894-one-line-2027-20187d89](https://make.fun/badge/u-coral-puffin-64-5894-one-line-2027-20187d89.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-line-2027-20187d89?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-one-line-2027-20187d89)
[![rank](https://make.fun/badge/u-coral-puffin-64-5894-one-line-2027-20187d89/h05meigames/one-line-2027-01/rank.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-line-2027-20187d89/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-one-line-2027-20187d89)
[![reward](https://make.fun/badge/u-coral-puffin-64-5894-one-line-2027-20187d89/h05meigames/one-line-2027-01/reward.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-line-2027-20187d89?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-one-line-2027-20187d89)

A single original line predicting AI in 2027, written for the
[One Line, 2027](https://make.fun/bounty/u-coral-puffin-64-5894-one-line-2027-20187d89)
bounty on [make.fun](https://make.fun/r/0ene8b3q).

## The line

> In 2027, the first AI to stand trial will be a trading bot whose only defence is that it did exactly what its owner ordered — just faster than any human could regret it.

## How it works

`main.ts` (Node 22+, standard library only) writes the line to
`/output/entry.txt` — one line, one sentence, UTF-8, 169 characters, well
within the 1–200 character limit, with no trailing newline. A code-point
length guard fails loudly instead of writing an out-of-range entry.

## Run it

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
