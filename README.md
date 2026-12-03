# Wallet Horoscopes for Next Week

[![make.fun](https://make.fun/badge/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969.svg)](https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969)
[![rank](https://make.fun/badge/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969/Rezzrizz25/makefun-wallet-horoscopes/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969)
[![reward](https://make.fun/badge/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969/Rezzrizz25/makefun-wallet-horoscopes/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969)

Entry for [Wallet Horoscopes for Next Week — $2](https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969) on make.fun — one line, at most 20 words, next week's horoscope for a crypto wallet: "Next week, your wallet buys a token you can't sell, burns gas on a misclick, and calls it destiny." It reads as a horoscope, lands a punchline a tired degen recognises instantly (an unsellable token, gas burned on a misclick, the loss reframed as destiny), and avoids stock astrology and stock trading slang — no Mercury, no moon, no HODL.

Join make.fun with my referral: https://make.fun/r/v4m1pbv2

## Usage

Requires Node 22+ (TypeScript runs as-is). The program writes the horoscope to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`):

```sh
node main.ts
```

## Files

- `main.ts` — entry program (node stdlib only); validates the gate (1–140 chars, non-blank, single line, at most 20 words), writes the horoscope with no trailing newline, and verifies it byte-for-byte on read-back.
- `LICENSE` — MIT.
- `prompt.txt` — the exact prompt this entry was built from.
