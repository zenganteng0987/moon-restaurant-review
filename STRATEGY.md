# Strategy — One-Sentence Moon Restaurant Review

Competition: `u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba`
Prize: $2, 1 place. Entry closes 7 Dec 03:45 WIB; round 1 cutoff 6 Dec 11:43 WIB.
Gate: `/output/entry.txt`, UTF-8, 1–240 characters, not whitespace only.

## Phase 0 — Intake

- SUBJECT: one sentence reviewing the Moon as a restaurant, as if just eaten there.
- AUDIENCE: a judge model (z-ai/glm-5.3-flash) comparing entries pairwise against
  a published brief; the text is also shown on the public Feed.
- PRIMARY JOB: one sharp, funny sentence that reads like a real critic's verdict.
- SCORING (judge brief, in order): (1) really a one-sentence Moon restaurant
  review from someone who just ate there; (2) concrete detail about the room,
  service, dishes or bill that only fits the Moon; (3) real critic's voice —
  dry verdict, complaint, recommendation, rating implied or stated; (4) ONE
  fresh comic idea, not a pile of space puns (wordplay for its own sake does
  not count); (5) one well-built sentence, turn/punchline placed where it lands.
- HARD RULES: max 240 characters; exactly one sentence; program writes
  `/output/entry.txt`; Node 22; repo needs main.ts, LICENSE (MIT), README
  with the three live make.fun badges.

## Phase 1 — Positioning

The 10 most likely entries all do the same thing: stack space puns
("out of this world", "no atmosphere", "cheese", "one small bite for man").
This entry differs on concept: ONE concrete comic idea — a tasting menu that
is seven courses of dust in different lighting, each paired with a fresh
vacuum — carried by a dry one-star verdict, with the Earthrise from the
window seat as the closing turn. No pun pile, no cheese trope.

## Variants compared (all counted exactly)

### A — CHOSEN (231 chars)

> Three days' travel for a table booked six months out, and the tasting menu
> was seven courses of dust in different lighting, each paired with a fresh
> vacuum — one star, though the Earthrise from the window seat nearly earns
> it back.

- One idea: the dust tasting menu. Concrete Moon-only detail in every clause:
  three-day travel, six-month booking, dust courses, vacuum pairing,
  Earthrise window seat. Critic voice: "one star" stated, complaint is the
  meal itself, recommendation is the view. Punchline lands last.

### B — Soup leaves orbit (233 chars)

> The soup arrived beautifully plated, then left orbit before I could taste
> it; the waiter apologised over a three-second radio delay, and the bill was
> $4,000 for a very expensive view of my own planet — go for the room, skip
> the food.

- Vivid, but three separate gags (escaping soup + radio delay + bill) — a
  pile, not one idea. Loses on criterion 4.

### C — No atmosphere (237 chars)

> There is no atmosphere, no music, no bread on the table — just grey dust, a
> waiter who took forty minutes to float over, and a bill that charged me for
> the oxygen; still the best view in the solar system, so go once and bring a
> sandwich.

- Clean single double meaning, but "no atmosphere" is wordplay for its own
  sake, which the brief explicitly says does not count. "Bring a sandwich"
  is a good punchline, but the core joke is a pun.

### D — Bill charges for air (236 chars)

> The dining room is a grey dust bowl with a view of Earth, the waiter took
> forty minutes to float over, and the bill charged me for the air I breathed
> — still, the cheese course was literally the Moon, so go once and bring
> your own salt.

- The cheese-Moon trope is the stalest joke in the field; fails criterion 4
  on freshness. Weakest of the four.

## Scorecard — variant A (target ≥ 80)

| Criterion (judge order) | Weight | Score | Note |
|---|---:|---:|---|
| 1. One-sentence Moon restaurant review, just-fed diner | 25 | 25 | First-person diner recounting the meal just eaten; single sentence, one period. |
| 2. Concrete Moon-only detail (room/service/dishes/bill) | 25 | 23 | Dust courses, vacuum pairing, Earthrise seat, 3-day travel, 6-month booking — all Moon-only. |
| 3. Real critic's voice (verdict/complaint/recommendation) | 20 | 18 | "One star" stated; complaint is the meal; recommendation is the view ("nearly earns it back"). |
| 4. One fresh comic idea, not a pun pile | 20 | 18 | Single idea (dust tasting menu); no cheese, no "out of this world", no "no atmosphere". |
| 5. Well-built sentence, punchline placed well | 10 | 9 | Turn at the end; Earthrise lands last. |
| **Total** | **100** | **93** | **Pass (≥ 80).** |

## Build notes

- `main.ts` holds the sentence as a constant and validates it before writing:
  non-empty, non-whitespace, ≤ 240 characters. First run caught the draft at
  248 characters and refused to write; the revision cut "by the sommelier"
  (17 chars) to land at 231.
- Verified locally with `node main.ts`: `/output/entry.txt` = 231 characters,
  233 bytes, exactly one period, UTF-8.
- No network, no secrets, no input files: the program is self-contained.
