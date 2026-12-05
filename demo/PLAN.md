# Demo video and slides

Goal (owner): a hackathon demo video with a slide deck, in the site's design, showing why SalesmenBench is needed, that it is useful, and that it is easy to use.

## What gets made

- `deck.html`: the slides, 1920x1080, arrow keys to move, in the site's look (paper, Tahoma, white sheets with the grey shadow, navy, the bevelled machine, the sticky note, the yellow tooltip). Also printed to `deck.pdf` for submission.
- `script.md`: the voice-over the team reads, one block per scene, with the slide or clip, its start time and its hold. `timing.py` sets each hold from the words at 156 per minute plus 1.5 seconds.
- `clips/`: screen recordings of the live site: the replay playing, and pointing at a chart then clicking to play that moment.
- `demo.mp4`: slides and clips cut together, 1920x1080 at 30 fps, 1:54, with a silent audio track.

## The team voices it (owner)

No generated voice: the owner turned down the Kokoro narration of the first cut and the team records the voice-over from `script.md`. The silent cut's holds follow that script. The narrated first cut is in git history.

## Scoring and the field get the most time (owner)

After the team repo's headline runs (commit 5a6d8fb), the owner asked for more on the scoring and on where business benchmarks stand. Scoring now has five slides (reward per decision, the five measures, alone and seat, the statistics, the exploratory judge pass) and the field has two (the benchmarks today, the two problems). That made the video 5:17, against the two minutes in the repo's own `writeup/video.md`; the slides carry more than is said, so scenes can be dropped from `script.md` to shorten it. The owner then asked for two minutes: the video is now 10 scenes, 1:54, and the deck keeps all 16 slides.

## Recording the voice-over (owner)

The owner asked for a page that shows each line, the slide and the time to speak, records the take and builds the video without hand editing. `record/server.py` (port 8795, the `voiceover` launch entry) serves `record/index.html`. Each take is trimmed of silence at both ends and leveled to -16 LUFS. The build lays each take 0.3 s into its scene; a take longer than the scene stretches the scene, up to 10 s, from fade-free segments in `record/seg/` (cut with `SEG=rec EXTRA=10 NOFADE=1 cut.py`). Output is `demo_voiced.mp4`. Scenes with no take stay silent. I chose to build on the Mac with ffmpeg (about 14 s) so the team does not need the Spark.

## What the judges look for

From frontieraievals.com, "How is it judged?": each team submits a GitHub repo, a write-up and a short video (no length given). Judges look for five things: better than what exists, expert-quality tasks, a grader you can trust, results that separate models, built the way good evals are. The track's starting point is Revenue Bench (Rox and Snorkel AI). Every scene answers one of the five.

## Scenes

1. Title. Simulating Work Sessions to Improve AI Benchmarks. Team, track, event.
2. The gap. A benchmark that runs a task once, in one world, cannot tell a decision from a habit. Revenue Bench beside SalesmenBench.
3. The office, live. The replay on salesmen.dev, captioned.
4. Paired scenarios. One decision, two twins that differ in one fact. The board meeting example.
5. A real pilot pair. Sonnet on "retract": same actions in both worlds, wrong in A, right by accident in B.
6. Grading. Checks in code, the 0 / 0.5 / 1 rule, no model judge.
7. Trust. Scripted policies on every task; runs regrade from their tapes.
8. Results. The pilot, labelled as pilot; the headline runs are next.
9. The site. Pointing at a chart, clicking to play that moment, captioned.
10. The repo. Regrade, run a model, view two twins.
11. Close. salesmen.dev, the repo, the team.

## How it is built

- Deck and scene list on the Mac. Facts only from the site, the writeup and the team repo (read, never pushed to).
- On the Spark, in the `demo-render` image (Playwright 1.49 with the Mac's Tahoma and Verdana): `capture.mjs` screenshots each slide, records the site clips through a CDP screencast at 1920x1080, and prints the deck PDF. `cut.py` holds each slide, cuts the clips to length, draws the captions and joins the scenes with ffmpeg.
- Nothing here ships on the site (Dockerfile copies named files only).

## Open

- Length limit for the submission: none given; the cut is 2:10.
