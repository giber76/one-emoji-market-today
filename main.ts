// SPDX-License-Identifier: MIT
// One Emoji for the Market Today — make.fun entry.
// https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7
//
// The pick: 🫠 (melting face).
//
// Why this glyph, for this market, on this day (Friday 4 December 2026 close,
// reported 5 December): it was not a dip, it was a meltdown. The Nasdaq fell
// 2.37% and the S&P 500 1.47% as Nvidia sank about 8% on a report that OpenAI
// is missing its own revenue targets, the VIX jumped about 17%, and Bitcoin
// crashed about 15% the same day while gold rose — stocks, chips, AI hype
// and crypto melting at the same time. A melting face says all of that in
// one glance: the market is not down, it is liquefying. It is funnier and
// sharper than a generic down-chart, because a chart only says "down" on
// any red day, while a face melting says "everything is coming apart today".
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The single emoji for the market today. Exactly one grapheme, no words,
// no other characters, no trailing newline: the judge reads the file as-is.
// Guarded below so a bad edit can never silently ship two glyphs or a word.
const EMOJI = "\u{1FAE0}";

if ([...EMOJI].length !== 1) {
  throw new Error("entry must be exactly one emoji");
}

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, EMOJI, "utf8");
