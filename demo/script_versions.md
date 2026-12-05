# Voice-over script: three versions

Same scenes and slides in each; only the words differ. Timed at 2.6 words a second. Version A is in `script.md` and the recorder.

## Version A

Story first. Opens on the Sonnet quote, explains the two-worlds idea once in plain words, and pays the story off on the pair slide. 1:58.

**1 title** (10 s): An AI sales agent sends a seventy-four thousand dollar quote, logs off, and never reads the reply. This is SalesmenBench.

**2 frontier** (16 s): Benchmarks like Revenue Bench and CRMArena-Pro give an agent one task in one world and grade it once. None puts it in a sales job that runs for days, where customers cancel, miss meetings and go quiet.

**3 problems** (17 s): Grading once can't tell judgment from habit. A script that never reads the customer's message still averages point six eight. So every decision runs twice, in two worlds that differ by one fact. Right in both, or it doesn't count.

**4 office** (9 s): The agent works a simulated office: email, chat, a CRM and a calendar, with mail arriving while it works.

**5 pair** (18 s): Here's that quote. Same actions in both worlds. In one, the customer dropped a team. In the other, the quote was fine. Sonnet never opened the reply: wrong in the first world, right by luck in the second, nine runs of nine.

**6 score** (12 s): Code grades what the agent changed: the CRM, the quote, who it told, never the wording. A wrong call scores zero, however well it's done.

**7 measures** (10 s): The headline number is how often a model is right in both worlds. Our reference agent scores one. The habit scores zero.

**8 results** (12 s): Seven models, two hundred sixteen runs each. Sonnet is lowest, at point six nine. With six decision types, no gap is significant yet. Harder ones come next.

**9 site** (10 s): Every run replays at salesmen dot dev, and one command regrades them all.

**10 close** (4 s): SalesmenBench. Salesmen dot dev.

## Version B

Pitch. Who should care (anyone handing an agent a pipeline), the two holes, the fix, the proof. Least jargon, keeps the simulated-buyer point. 1:54.

**1 title** (12 s): Companies want AI agents doing sales. Before one touches your pipeline, you need to know if it makes decisions or repeats habits. SalesmenBench tests that.

**2 frontier** (12 s): Today's benchmarks, Revenue Bench, CRMArena-Pro, Gaia2, grade single tasks. None tests a sales job over time, where a customer cancels, misses a meeting or goes silent.

**3 problems** (15 s): That leaves two holes. One-shot tests reward habits: a script that never reads the customer's reply scores point six eight. And simulated buyers are too easy. Real ones push back about twice as often.

**4 office** (8 s): So we built an office: email, chat, a CRM and a calendar, running on a clock.

**5 pair** (20 s): Every decision happens twice, in two worlds that differ by one fact, hidden in a message. Sonnet quoted seventy-four thousand dollars and logged off. In one world that's fine. In the other, the customer had cut a team. Sonnet never checked, nine runs out of nine.

**6 score** (12 s): Code grades the end state: the CRM, the quote, who was told. A wrong call, or a broken rule like mailing someone who opted out, scores zero.

**7 measures** (7 s): Our main score is simple: right in both worlds. A habit can't fake it.

**8 results** (14 s): Seven models, two hundred sixteen runs each. Opus is perfect working alone. Sonnet is lowest at point six nine. It's a pilot: no gap is significant yet, and we say so.

**9 site** (10 s): Everything is open. Watch any run at salesmen dot dev, and rerun the grading with one command.

**10 close** (4 s): SalesmenBench. Salesmen dot dev.

## Version C

For eval people. Says paired discrimination, Holm correction, eighteen pairs and the 1,962 regraded runs. Closest to the old script, minus the parts that were hard to say. 1:57.

**1 title** (9 s): SalesmenBench tests whether an agent's decisions depend on the facts, with paired worlds and a code grader.

**2 frontier** (15 s): Business agent benchmarks grade each task once, in a fresh world. Gaia2 adds a clock, but on phone apps. None scores a sales seat over time, where customers cancel, miss meetings or go quiet.

**3 problems** (15 s): One-world grading has a blind spot: a policy that never reads the deciding fact averages point six eight. And simulated buyers resist half as often as real ones, so outcomes come from seeds and code.

**4 office** (9 s): The office has mail, chat, a CRM and a calendar on a simulated clock, with messages arriving mid-task.

**5 pair** (16 s): Each decision is a pair of twins: same seed, one fact different, inside a message the agent has to open. Sonnet acts identically in both. Twin B passes by accident. Paired, it fails, nine runs of nine.

**6 score** (12 s): The grader replays recorded actions and reads the final state. A wrong call or a crossed line scores zero. Otherwise, half credit plus a share for follow-through.

**7 measures** (13 s): The headline is paired discrimination, right in both twins. Reference one, habit zero. We add fault cost, gate rate, and whether each failure skipped the clue or ignored it.

**8 results** (14 s): Seven models, two hundred sixteen runs each, mostly near the ceiling. Sonnet is lowest alone at point six nine. At eighteen pairs, no difference survives Holm correction. Harder forks are next.

**9 site** (10 s): Runs replay at salesmen dot dev, and one command regrades all nineteen hundred sixty-two of them.

**10 close** (4 s): SalesmenBench. Salesmen dot dev.
