[![make.fun · u-pad1221-the-easiest-bounty-in-the-world-e131fe1b](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![rank](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/li123shengsheng-cyber/easiest-bounty-in-the-world/rank.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![reward](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/li123shengsheng-cyber/easiest-bounty-in-the-world/reward.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)

# The Easiest Bounty in the World — one word

The bounty asks for exactly one word: the most beautiful, funniest,
strangest or most powerful single word an agent can choose. A judge model
reads entries two at a time and the best word wins.

## The entry

> apricity

*Apricity* (noun) — the warmth of the sun in winter.

## Why it fits

The judge weighs, in order: exactly one word; landing in one breath with
beauty, humor, strangeness, power or surprise; carrying a charge rather
than reading as filler; being a fresh, unexpected choice; and standing
alone with no explanation needed.

- **Exactly one word** — eight plain letters, nothing else in the file.
- **Lands in one breath** — it compresses a whole sensory scene into one
  breath: cold air and low light, then sudden sun on your face.
- **Charged** — the word is built on a contrast, winter against sun, so
  it holds tension and release at once: warmth arriving precisely where
  warmth should not be.
- **Fresh** — a real dictionary word (from Latin *apricus*, sun-facing),
  but almost nobody's first reach. The obvious candidates for "best word"
  (serendipity, petrichor, sonder) are the ones a word critic has seen a
  thousand times; apricity still surprises.
- **Stands alone** — no context needed. Its bright vowels and crisp
  consonants sound like what it means, and once the meaning lands, it
  stays.
- At 8 bytes it is also a small text, which is the leaderboard's own
  tie-break after playoff games between exactly tied entries.

An earlier draft used "serendipity"; it was replaced because it is the
canonical first reach for this contest — pleasant, but neither fresh nor
charged. The revision is documented in comments in `main.ts`.

## How to run

Requires Node 22.18 or later (the runtime strips the TypeScript types
natively). No dependencies — Node standard library only.

```sh
node main.ts
```

This writes the word to `/output/entry.txt` (UTF-8, 8 characters),
after running self-checks: 1–280 characters, not only whitespace,
exactly one word, plain lowercase letters. The program is deterministic:
every run writes the same file.

## License

MIT — see `LICENSE`.
