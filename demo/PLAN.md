# Demo video and slides

Goal (owner): a hackathon demo video with a slide deck, in the site's design, showing why SalesmenBench is needed, that it is useful, and that it is easy to use.

## What gets made

- `deck.html`: the slides, 1920x1080, arrow keys to move, in the site's look (paper, Tahoma, white sheets with the grey shadow, navy, the bevelled machine, the sticky note, the yellow tooltip). Also printed to `deck.pdf` for submission.
- `script.md`: the narration, one block per scene, with timings. Written in report register (owner rule in DESIGN.md).
- `clips/`: screen recordings of the live site: the replay with faces, pointing at charts and clicking to jump, the How it works page.
- `voice/`: a draft narration read by Kokoro on the Spark, so the cut has timing. Marked as a stand-in: the owner or Hendry can record over it from `script.md`.
- `demo.mp4`: slides and clips cut together with the voice, 1920x1080, about two and a half minutes.

## What the judges look for

From frontieraievals.com, "How is it judged?": each team submits a GitHub repo, a write-up and a short video (no length given). Judges look for five things: better than what exists, expert-quality tasks, a grader you can trust, results that separate models, built the way good evals are. The track's starting point is Revenue Bench (Rox and Snorkel AI). Every scene below answers one of the five.

## Scenes

1. Title. Simulating Work Sessions to Improve AI Benchmarks. Team, track, event.
2. The problem. Benchmarks grade one clean task; a job is a stream of requests under a clock, with rules and people. Evidence from the pilot runs.
3. The office, live. The replay on salesmen.dev: mail arriving, the clock, the faces.
4. Paired scenarios. One decision, two twins that differ in one fact. The board meeting example.
5. Grading. Four yes/no checks in code, the 0 / 0.5 / 1 rule, no model judge.
6. What we report. The six metrics.
7. Evidence. Scripted agents on the one-day version; pilot results from the quarter, labelled as pilot.
8. Easy to use. The command that runs a model, regrading from tapes without a key, the viewer and the site.
9. Close. salesmen.dev, the repo, the team.

## How it is built

- Deck and script on the Mac. Facts only from the site, the writeup and the team repo (read, never pushed to), each traced to its file or commit.
- Recording and rendering on the Spark: Playwright in the `mcr.microsoft.com/playwright:v1.49.0-noble` image screenshots each slide and records the site clips; ffmpeg cuts; Kokoro reads the script.
- Nothing here ships on the site (Dockerfile copies named files only).

## Open

- Whose voice is final: the Kokoro stand-in, or a recording by the team.
- Length limit for the hackathon submission: not found yet; aiming at about 2:30.
