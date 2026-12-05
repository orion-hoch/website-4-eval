# Demo video: voice-over script, two minutes

The video is silent; the team reads this over it. `at` is when the scene starts in `demo.mp4` and `hold` how long it stays, set for an easy pace (`timing.py`). The deck has more slides than the video shows. Numbers are from the team repo at commit 5a6d8fb: `results/v1/summary.md`, `README.md`, `writeup/related.md`. Three versions are in `script_versions.md`; this is the plain version; A, B and C are alternatives. The earlier 2:00 and 5:17 versions are in git history.

## 1 title (slide 1)
at: 0:00
hold: 10
say: This is SalesmenBench, our entry for the Revenue track. It tests AI agents doing a sales job in a simulated office.

## 2 frontier (slide 2)
at: 0:10
hold: 14
say: These are the existing business benchmarks. They grade single tasks or single conversations. None of them runs a sales job over time, where customers cancel, miss meetings or stop replying.

## 3 problems (slide 3)
at: 0:24
hold: 11
say: Grading one task once has two problems. It can't tell a real decision from a habit, and simulated customers are easier than real ones.

## 4 office (clip office)
at: 0:35
hold: 10
say: This is our environment. The agent has email, chat, a CRM and a calendar, and the day runs on a clock.

## 5 pair (slide 6)
at: 0:45
hold: 16
say: Every decision is run in two versions that differ by one fact. Here, Sonnet sent the same quote in both and never read the reply. It was right in one version and wrong in the other.

## 6 score (slide 7)
at: 1:01
hold: 9
say: Scoring is done by code, based on the final state of the office. A wrong decision scores zero.

## 7 measures (slide 8)
at: 1:10
hold: 9
say: Our main measure is how often a model is right in both versions. A habit can't pass it.

## 8 results (slide 12)
at: 1:19
hold: 11
say: We ran seven models, 216 runs each. Most score near the top, and Sonnet scores lowest. The differences are not yet statistically significant.

## 9 site (clip charts)
at: 1:30
hold: 10
say: Every run can be replayed on our site, and the results can be reproduced with one command.

## 10 close (slide 16)
at: 1:40
hold: 4
say: That's SalesmenBench. Thanks for watching.
