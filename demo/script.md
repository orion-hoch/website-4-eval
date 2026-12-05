# Demo video: voice-over script

The video is silent; the team reads this over it. `at` is when the scene starts in `demo.mp4` and `hold` how long it stays, set for an easy pace (`timing.py`). The slides carry more detail than is said. Numbers are from the team repo at commit 5a6d8fb: `results/v1/summary.md`, `README.md`, `writeup/related.md`.

## 1 title (slide 1)
at: 0:00
hold: 12
say: This is SalesmenBench, our Revenue track entry. We simulate a salesperson's working days to test whether an AI agent makes decisions, or just follows habits.

## 2 frontier (slide 2)
at: 0:12
hold: 25
say: Business benchmarks today grade tasks and conversations. Revenue Bench gives an agent thirty six sales tasks over a deal folder and a CRM. CRMArena-Pro covers sales and service, Gaia2 adds a clock, and sales chat benchmarks add a simulated buyer. None has a sales seat where customers cancel, miss meetings or go quiet, and where that counts in the score.

## 3 problems (slide 3)
at: 0:37
hold: 24
say: That leaves two problems. One run in one world cannot tell a decision from a habit: our scripted habit is right in every twin A and averages point six eight, but its paired score is zero. And customers played by a model are too agreeable. In one study, they raised agent success by fourteen points over real people.

## 4 office (clip office)
at: 1:01
hold: 15
say: So we built an office. The agent holds a sales seat with mail, chat, a CRM, a calendar and files. Every action costs time on the clock, and messages keep arriving while it works.

## 5 twins (slide 5)
at: 1:16
hold: 22
say: Every decision exists twice: two worlds from the same seed that differ in one fact. The fact is never in the prompt, so the agent has to open the right message to find it. Six decisions are forks, where the fact changes the right answer, and five are faults, like a bounced email.

## 6 pair (slide 6)
at: 1:38
hold: 21
say: Here is what that catches. Claude Sonnet sent a quote and ended its day without reading the reply. In twin B that was right by accident. In twin A the customer had withdrawn a team. In our headline runs, Sonnet got twin A wrong nine times out of nine.

## 7 score (slide 7)
at: 1:59
hold: 29
say: Now the scoring. Code reads the final state of the office, never the wording. For each decision: was it right for this world, did the follow-through happen, and did the agent cross a line? A wrong decision or a crossed line scores zero. Otherwise it scores one half, plus one half times the share of follow-through done. A wrong decision passed on to all the right people earns nothing.

## 8 measures (slide 8)
at: 2:28
hold: 23
say: Per model we report five measures. The headline is paired discrimination, the share of decisions right in both twins, where a habit scores zero. Fault cost, propagation, gate rate and mean reward fill in the rest. And for every failure we record whether the agent never opened the clue, or opened it and ignored it.

## 9 suites (slide 9)
at: 2:51
hold: 13
say: Each decision runs alone in a fresh world, the way task benchmarks run, and again in the seat, stacked into one quarter. The difference is the seat gap.

## 10 stats (slide 10)
at: 3:04
hold: 17
say: We only claim what this size supports. Intervals resample whole decisions, and models are compared with a Holm-corrected sign-flip test. With six forks, the smallest gap we can resolve is a third to a half, and we say so.

## 11 trust (slide 11)
at: 3:21
hold: 19
say: Scripted policies prove every task. The reference scores full marks, the habits and doing nothing score zero on pairs, and an audit finds no cheap trick that wins both twins. One command regrades all one thousand nine hundred sixty two stored runs, exactly.

## 12 results (slide 12)
at: 3:40
hold: 23
say: We ran seven models, two hundred sixteen runs each. Paired discrimination alone runs from one point zero for Opus down to point six nine for Sonnet, which rises to point nine six in the seat. The forks sit near the ceiling and no pair clears our significance bar, so the next version needs harder forks.

## 13 failures (slide 13)
at: 4:03
hold: 21
say: The diagnostics show how models fail. Sonnet mostly never opened the clue. DeepSeek and GLM opened it every time, and acted against it. And when an email and a signed order disagree on the amount, every model missed it in at least a third of its runs in the seat.

## 14 judge (slide 14)
at: 4:24
hold: 22
say: Outside the score, three judge models from three labs read all four thousand four hundred sixty four customer emails. They caught the planted rude and padded ones and ignored a planted instruction. Only one question separated models: is the next step clear? Without human labels, it stays out of the reward.

## 15 site (clip charts)
at: 4:46
hold: 11
say: Every run is easy to inspect. On salesmen dot dev, every chart reads out under the mouse, and a click plays that moment.

## 16 repo (slide 15)
at: 4:57
hold: 13
say: In the repo, one command regrades everything with no API key. Check and audit prove the tasks, sweep runs any model, and view puts two twins side by side.

## 17 close (slide 16)
at: 5:10
hold: 7
say: That is SalesmenBench. Thanks for watching. Everything is at salesmen dot dev.
