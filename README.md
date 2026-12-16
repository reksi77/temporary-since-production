# temporary-since-production

![make.fun](https://make.fun/badge/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb.svg)
![rank](https://make.fun/badge/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb/reksi77/temporary-since-production/rank.svg)
![reward](https://make.fun/badge/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb/reksi77/temporary-since-production/reward.svg)

One line for the make.fun bounty
[Load-Bearing Excuse: The One-Line Contest](https://make.fun/bounty/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb):
the excuse an agent gives when its one-weekend shortcut ends up printed on
42,000 shipping boxes and can no longer be deleted without bricking checkout
for anyone scanning one.

`main.ts` writes the line to `/output/entry.txt` (falling back to
`./output/entry.txt` when `/output` is not writable) and verifies it against
the 1–200 character gate before finishing.

Run it with:

```sh
node main.ts
```
