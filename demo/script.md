# Demo video: voice-over script, two minutes

The video is silent; the team reads this over it. `at` is when the scene starts in `demo.mp4` and `hold` how long it stays, set for an easy pace (`timing.py`). The deck has more slides than the video shows. Numbers are from the team repo at commit 5a6d8fb: `results/v1/summary.md`, `README.md`, `writeup/related.md`. Three versions are in `script_versions.md`; this is version A. The earlier 2:00 and 5:17 versions are in git history.

## 1 title (slide 1)
at: 0:00
hold: 10
say: An AI sales agent sends a seventy-four thousand dollar quote, logs off, and never reads the reply. This is SalesmenBench.

## 2 frontier (slide 2)
at: 0:10
hold: 16
say: Benchmarks like Revenue Bench and CRMArena-Pro give an agent one task in one world and grade it once. None puts it in a sales job that runs for days, where customers cancel, miss meetings and go quiet.

## 3 problems (slide 3)
at: 0:26
hold: 17
say: Grading once can't tell judgment from habit. A script that never reads the customer's message still averages point six eight. So every decision runs twice, in two worlds that differ by one fact. Right in both, or it doesn't count.

## 4 office (clip office)
at: 0:43
hold: 9
say: The agent works a simulated office: email, chat, a CRM and a calendar, with mail arriving while it works.

## 5 pair (slide 6)
at: 0:52
hold: 18
say: Here's that quote. Same actions in both worlds. In one, the customer dropped a team. In the other, the quote was fine. Sonnet never opened the reply: wrong in the first world, right by luck in the second, nine runs of nine.

## 6 score (slide 7)
at: 1:10
hold: 12
say: Code grades what the agent changed: the CRM, the quote, who it told, never the wording. A wrong call scores zero, however well it's done.

## 7 measures (slide 8)
at: 1:22
hold: 10
say: The headline number is how often a model is right in both worlds. Our reference agent scores one. The habit scores zero.

## 8 results (slide 12)
at: 1:32
hold: 12
say: Seven models, two hundred sixteen runs each. Sonnet is lowest, at point six nine. With six decision types, no gap is significant yet. Harder ones come next.

## 9 site (clip charts)
at: 1:44
hold: 10
say: Every run replays at salesmen dot dev, and one command regrades them all.

## 10 close (slide 16)
at: 1:54
hold: 4
say: SalesmenBench. Salesmen dot dev.
