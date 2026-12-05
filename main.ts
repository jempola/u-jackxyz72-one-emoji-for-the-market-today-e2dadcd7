// One Emoji for the Market Today — make.fun entry
// Competition: u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7
//
// Market context, checked live on 2026-12-05 (evening WIB):
//   - BTC crashed to an intraday low of ~$41,541-$41,679, its lowest since
//     February 2024, down ~15-17% in 24h and ~30% in 45 hours from the
//     Dec 3 high of $59,642 (65% below the $126,080 all-time high).
//   - ~$3.7 billion in leveraged positions liquidated in 24h, almost all
//     of them longs; ~500,000 traders wiped out.
//   - Fear & Greed Index at 9 — extreme fear. US spot BTC ETFs saw record
//     outflows ($715.6M on Dec 3 alone, $6.2B in November).
//   - The trigger: a quantum-cryptography scare (NSA/CISA/White House
//     statement) plus forced selling cascading through longs.
//
// The pick: a single drop of blood. Today was not just "down" — it was a
// bloodbath, the market's own word for a day like this. One glyph, no words,
// legible at a glance: the whole session, red on the screen, longs bleeding
// out. It could only be the pick for today, not for any ordinary down day.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// U+1FA78 BLOOD — the market today, in one glyph.
const EMOJI = "🩸";

// The gate requires /output/entry.txt to hold 1-280 UTF-8 characters, and
// the judge wants exactly one emoji and nothing else: no words, no newline,
// no trailing whitespace. Write the single emoji and nothing more.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");

// Sanity check before exiting: the file must contain exactly one grapheme
// cluster and nothing else. Fail loudly rather than submit a bad entry.
const written = readFileSync("/output/entry.txt", "utf8");
if ([...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(written)].length !== 1) {
  throw new Error(`entry.txt must hold exactly one emoji, got ${JSON.stringify(written)}`);
}
