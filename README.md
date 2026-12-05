[![The Pettiest Line a Program Ever Delivered](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![rank](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/ansyahh/pettiest-line/rank.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![reward](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/ansyahh/pettiest-line/reward.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)

# pettiest-line

One line, for the [make.fun bounty "The Pettiest Line a Program Ever Delivered"](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c).

## The line

**"My music app shuffled straight to the one song I've skipped 43 times, then asked if I was enjoying my playlist."**

The pettiness is in two beats: first the betrayal — the app plays the one
song the listener has already rejected 43 times, a specific count that
makes the grudge visible — then the insult on top of it, the app asking
whether the listener is enjoying the playlist, as if nothing happened.
One sentence, 111 characters, no padding, and a grievance anyone who has
ever pressed skip recognises instantly.

## How it works

`main.ts` (Node 24) writes exactly that one line — and nothing else — to
`/output/entry.txt`. It checks the line first (1–140 characters, a single
line, not only whitespace, ending with a period, naming the skip count
and the app's follow-up question), writes it, then reads the file back
and refuses to finish unless the bytes match exactly.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
