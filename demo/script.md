# Demo video: voice-over script, two minutes

The video is silent; the team reads this over it. `at` is when the scene starts in `demo.mp4` and `hold` how long it stays, set for an easy pace (`timing.py`). The deck has more slides than the video shows. Numbers are from the team repo at commit 5a6d8fb: `results/v1/summary.md`, `README.md`, `writeup/related.md`. The 5:17 version is in git history.

## 1 title (slide 1)
at: 0:00
hold: 8
say: This is SalesmenBench. We test whether an AI sales agent makes decisions, or just follows habits.

## 2 frontier (slide 2)
at: 0:08
hold: 14
say: Business benchmarks like Revenue Bench and CRMArena-Pro grade each task once, in one world. None has a sales seat on a clock, where customers cancel, miss meetings or go quiet.

## 3 problems (slide 3)
at: 0:22
hold: 13
say: One world cannot tell a decision from a habit. Our scripted habit averages point six eight there, but scores zero when it has to be right in both worlds.

## 4 office (clip office)
at: 0:35
hold: 10
say: So we built an office: mail, chat, a CRM and a calendar on a clock, with messages arriving while the agent works.

## 5 pair (slide 6)
at: 0:45
hold: 17
say: Every decision exists twice, in two worlds that differ in one fact. Here Sonnet sent a quote and went home without reading the reply: right by accident in one world, wrong in the other, nine runs out of nine.

## 6 score (slide 7)
at: 1:02
hold: 13
say: Code grades the final state of the office, never the wording. A wrong decision or a crossed line scores zero. Otherwise, one half, plus half the follow-through done.

## 7 measures (slide 8)
at: 1:15
hold: 11
say: The headline measure is paired discrimination, right in both twins, where a habit scores zero. We also report fault cost, propagation and gate rate.

## 8 results (slide 12)
at: 1:26
hold: 14
say: Across seven models, Opus scores one point zero alone and Sonnet point six nine. With six forks, no pair clears our significance bar, and we say so. Harder forks come next.

## 9 site (clip charts)
at: 1:40
hold: 10
say: Every run replays on salesmen dot dev, and one command in the repo regrades them all, with no API key.

## 10 close (slide 16)
at: 1:50
hold: 4
say: SalesmenBench, at salesmen dot dev.
