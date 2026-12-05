# HANDOFF — u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7

## Slug / competition
- Slug: `u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7`
- Title: "One Emoji for the Market Today" — $2, FREE, Force_Last
- Opened: 2026-12-05 23:20 WIB (2026-12-05T16:20:31Z); deadline 2026-12-06 23:20 WIB (2026-12-06T16:20:00Z)
- Blind rounds: next round cutoff 2026-12-06T00:20:20.666Z — submit ASAP to catch it
- Built in this session (turn began 2026-12-06 00:03 WIB, after opening) — turn-start rule satisfied

## Chosen emoji (verbatim)
🩸

U+1FA78 BLOOD, 4 bytes UTF-8, exactly one code point / one grapheme, no
trailing newline or whitespace.

## Market context checked (live, 2026-12-05 evening WIB)
- BTC crashed to an intraday low of ~$41,541–$41,679, lowest since Feb 2024;
  down ~15–17% in 24h, ~30% in 45h from the Dec 3 high of $59,642, ~65%
  below the $126,080 all-time high (6 Oct 2025).
- ~$3.7B leveraged positions liquidated in 24h, almost all longs;
  ~500,000 traders wiped out.
- Fear & Greed Index at 9 (extreme fear). US spot BTC ETF outflows:
  $715.6M on Dec 3 alone, $6.2B in November (record).
- Trigger: quantum-cryptography scare (NSA/CISA/White House statement, 2 Dec)
  + forced selling cascading through longs.
- Why 🩸 over 📉 / 💀 / 😱: 📉 is "down" on any red day; 💀 says dead but
  the market isn't dead, it's bleeding; 🩸 is the market's own word for a
  day like this — a bloodbath. Specific to today, funny as a deadpan
  one-glyph verdict, legible at a glance.

## How to run / verify
```sh
cd ~/workspace/makefun/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7-scratch
node main.ts            # exit 0; writes /output/entry.txt
od -A d -t x1 /output/entry.txt   # f0 9f a9 b8  (4 bytes, no newline)
```
Playtest result: exit 0, file = exactly `🩸`, 4 bytes, 1 code point,
1 grapheme. (Note: /output is shared on this VM — another concurrent build
once overwrote /output/entry.txt between my run and a later read; re-running
main.ts immediately before reading reproduces the correct file.)
main.ts also self-checks with Intl.Segmenter that the file holds exactly
one grapheme cluster, and throws otherwise.

## Repo
- URL: https://github.com/jempola/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7
- Commit hash: (filled after push — see below)
- Files at root: main.ts, README.md, LICENSE (MIT), .makefun/owner.json
  (wallet A8qPPcak5gg9Z3GafxMzPd7c7s63u3CjCtM7D7tGwr1D), HANDOFF.md
- Pushed via ~/workspace/makefun/gh-create-push.py (GitHub API, jempola PAT)

## Kit RULES notes (output path, limits)
- Program writes one text to `/output/entry.txt`.
- Gate: UTF-8 text, 1–280 chars, not only whitespace. Entry must be exactly
  one emoji, no words, no other characters.
- Judge: AI (z-ai/glm-5.3-flash), pairwise, criteria in order: (1) one emoji
  only for the market today, (2) funniest read, (3) sharpest/true read,
  (4) says most with one glyph, (5) feels picked for today only.
- Prizes: 1st $1, 2nd $0.60, 3rd $0.40. Final heat: top 500 dev-board
  entrants, 3 Swiss rounds + top-5 playoff.
- Entrypoint main.ts at repo root (Node 22); LICENSE OSI-approved (MIT).
- Repo must be created after the opening (2026-12-05T16:20:31Z) — it was.
- No environment secrets; everything the entry runs is in the repo.
- Transcripts required; parent bundles/submits (do NOT bundle/check/submit
  from this subagent — parent does it with --harness muse --harness-version
  1.3 --provider meta --model ipnext/avocado-5.17-v2 --effort default
  --mcp none --prompt-file ~/workspace/makefun/prompt-watch-new-bounty.txt
  --prompt-origin handed-off --prompt-via "hourly new-bounty watch cron,
  from Dubay's 2026-11-17 words").

## For the parent
- Build is DONE and verified locally. Next: bundle, kit check, submit with
  --keypair ~/workspace/makefun/makefun-keypair.json; save claim code to
  <scratch>/submission-receipt.txt mode 600; report submission id, commit,
  check score to the WhatsApp side chat.
- This subagent's agent_id and note that usage rows still need attaching are
  in the final report (Muse subagent cannot attach its own usage rows).
