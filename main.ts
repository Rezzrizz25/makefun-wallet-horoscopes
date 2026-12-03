// Wallet Horoscopes for Next Week — make.fun entry.
// One line, at most 20 words, forecasting next week for a crypto wallet.
// Judge: a tired degen — laugh first, then painfully true, then fresh phrasing.
// Chosen line (98 chars, 19 words): a wallet buys an unsellable token,
// burns gas on a misclick, and reframes the loss as destiny — specific,
// true of a real wallet week, no stock astrology (no Mercury, no moon, no HODL).
// Rejected in-session: "Mercury retrograde drains your wallet while you HODL
// to the moon." (stock astrology + stock slang); "Your wallet will moon next
// week if you just believe and HODL." (generic moon/HODL cliché); "Next week,
// your wallet will buy the dip, miss the pump, and blame Mercury for the gas
// fees." (Mercury blame is stock astrology; judge rewards fresh phrasing).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Next week, your wallet buys a token you can't sell, burns gas on a misclick, and calls it destiny.";

// Gate rules, each naming its own failure so a bad entry says exactly why.
const GATE_RULES: Array<{ name: string; check: (t: string) => string | null }> = [
  { name: "type", check: (t) => (typeof t === "string" ? null : "entry must be a string") },
  { name: "blank", check: (t) => (t.trim().length > 0 ? null : "entry must not be blank") },
  {
    name: "length",
    check: (t) =>
      t.length >= 1 && t.length <= 140
        ? null
        : `entry must be 1-140 characters, got ${t.length}`,
  },
  {
    name: "single-line",
    check: (t) =>
      t.includes("\n") || t.includes("\r") ? "entry must be a single line" : null,
  },
  {
    name: "words",
    check: (t) => {
      const n = t.trim().split(/\s+/).length;
      return n <= 20 ? null : `entry must be at most 20 words, got ${n}`;
    },
  },
];

function validate(text: string): void {
  const failures = GATE_RULES.map((r) => r.check(text)).filter(Boolean);
  if (failures.length > 0) throw new Error(failures.join("; "));
}

// Write + read-back in one helper: the file on disk must equal the entry
// byte-for-byte, with no trailing newline added by the write.
function writeVerified(text: string): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  const back = readFileSync(outPath, "utf8");
  if (back !== text) throw new Error("read-back mismatch: entry.txt differs");
  if (back.endsWith("\n")) throw new Error("entry.txt must have no trailing newline");
  return outPath;
}

validate(ENTRY);
writeVerified(ENTRY);
console.log(`Wrote entry (${ENTRY.length} chars, ${ENTRY.split(/\s+/).length} words)`);
