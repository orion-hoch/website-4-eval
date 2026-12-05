# SalesmenBench site: design rules

## Fixed by the owner

- The visual key is the Ampelmännchen photo: one simple green figure on dark glass with a few plain labels around him.
- Minimal. Few things on a screen.
- The appeal to carry over is the figures' own: simple, flat, chunky, friendly. The site should look the way they look.
- The feel is rough 1980s East German, in the way Kraftwerk's stage pictures are: semi-monotonous, with bright colours shining through. The reference given was the row of four identical red-shirted figures on a flat red field over a black band.
- Unique and good to look at, with comparison graphics that still read as real technical work.
- Stats are placeholders until the benchmark is finished.

## Rejected

- Round 1, sketches 1a to 1h, the whole round. Owner's verdict: slop, too many things, not minimal, not what was asked.
  What it did: each screen borrowed a themed prop (1832 engraving, 1845 map, Fraktur sales form, station timetable, tarmac, LED dot type, a rubber stamp) and the figure shrank to a small marker.
  Why not to repeat it: anything that is not the figure competes with the figure. Props read as decoration.
  The files were lost to a script error of mine before they were committed. This entry is the record.

## Rules that follow (my reading, not yet confirmed)

- The two figures, walking and standing, are the main shapes on the page and the unit of every chart.
- Flat fields of signal red, black and signal green. Grey for the monotone part. No gradients, shadows or rounded cards.
- Repetition of identical figures in rows is the main device. Colour marks the exception.
- One typeface per page, set in spaced capitals.
- No themed or historical props, no stamps, no badges.
- Roughness comes from real photographs of the signal treated hard (one-bit copy, tight crop), not from drawn or generated texture.

## Round 2: picked and turned down (owner)

- Kept: the photocopy look of 2c (a real signal photo pushed to a hard one-bit copy).
- Kept: 2e as the form. A flat block with the figure beside a plain list is closer to what the site should be.
- Turned down: 2c's red and black. Too gruesome.
- Turned down: unusual charts (men as bars, grids of men, rows of lenses). Charts should be ordinary and carry the look through colour and type only.

Rules from that:
- Red is not a ground colour. Green is the signal colour, on black, grey, paper or the photo's plum.
- Charts are plain bars, lines and tables.

## Round 3: picked (owner)

One page, five colourings: 3a green and black with the whole signal, 3b green and black with the man alone, 3c paper, 3d plum, 3e concrete grey.

- Kept: 3a. Green field, the whole signal copied in black, black panel, grey bars with the leader in green.
- The owner asked for 3a to be pushed further visually. Paper, plum and grey were not taken up.

Rules from that:
- The palette is green `#28e68c`, black `#08080c`, off-white type, grey for the monotone part. Nothing else.
- The whole signal (housing and lens), not only the man, is the picture.

## Round 4: picked (owner)

Six expansions of 3a, same palette and type: 4a the copy full bleed with a floating black panel, 4b the negative (green ink on black), 4c a halftone dot screen, 4d a band of four repeated signals with one lit, 4e a giant headline crossing the green and black boundary, 4f the whole scrolling page.

- Kept: 4a, the black panel floating on the green field.

## The build: the photo is not a backdrop (owner)

- Rejected: my first build of 4a, which blew the signal copy up and fixed it full bleed behind the whole page. Owner's verdict: a washed out backdrop that looks bad.
- The owner's rule: the salesman is an element that defines the look. He is not the backdrop.

Rules from that:
- The ground is flat green. Nothing photographic sits behind content.
- The salesman appears as one bounded, sharp object (the lens cut from the copy as a round disc), at or below the size the source holds up at. Never stretched to fill, never cropped by the window.
- His colours, flatness and roughness set the rest of the page: black sheets on green, plain charts, one typeface.

What that page was: now kept as `green.html`, with `site.css`, `site.js`, `data.js`. The rounds are at `board.html`.

## Pivot: the site is built on the work sandbox (owner)

Everything above this line describes the green and black signal look. The owner has replaced it.

- The primary thing on the site is the work sandbox: the replay of a model working a simulated office day (the Tenure viewer). It is meant as a core way for people to understand a model doing tasks.
- The creative direction comes from that viewer. Its own rules are in `experiments/embodied-eval/viewer/DESIGN.md` in the main checkout: a grey bevel office PC, dark monitor case, teal desktop, navy title bars, Tahoma, a canary sticky note in Gochi Hand, a small face box.
- The site still needs style and substance of its own.
- The walking man stays as the logo. He switches to the new look: `assets/man-pixel.svg`, the real silhouette reduced to a one-bit pixel icon (19 by 22 in round 5, 31 by 36 from round 6).
- Dropped with the old look: the green field, the black sheets, Jost capitals, the photocopy disc as hero.

What carries over as rules: minimal, plain charts, no themed props. A desktop part is allowed only when it shows something real from the run.

Facts the site can now use:
- Two recorded shifts exist, sonnet 77.6 and haiku 36 out of 112, load 2, seed 0. Each has a reward ledger with a time, points and a reason per entry.
- The sticky note for sonnet is written by hand from the trace, not by the model. Anything that calls it the model's own list is wrong until recordings hold one.
- `tenure/` here is a copy of the viewer taken on 2026-12-05. The source is still being changed in the main checkout.

## Round 5: picked and turned down (owner)

Five ways to put the site around the machine, each with the real viewer running: 5a the site lives inside the machine, 5b the annotated machine, 5c two desks, 5d the machine and the day chart, 5e sticky notes.

- Kept: the disjointed layout of 5b. Separate pieces placed around the machine, each tied to the part it explains.
- Kept: the charts of 5d, and more of them. The page should carry more charts and stats than 5d did.
- Turned down: handwriting anywhere except on sticky notes.
- The name is SalesmanBench.
- The logo is the walking man at a higher resolution and slightly bigger than in round 5.

Rules from that:
- Gochi Hand appears only on a yellow sticky note. Callouts, captions, labels and numbers are Tahoma.
- The page is a set of loose pieces around the machine, not a column or a grid of equal cards.
- Every chart and stat is computed from the recorded shifts. With two shifts there are two series.
- The wordmark reads SalesmanBench. The viewer still calls itself Tenure inside the machine (my note: not yet decided whether that changes).
- The logo is `assets/man-pixel.svg` at 31 by 36 pixels, shown at 54px high in round 6 (the size is my choice).

## Round 6: picked (owner)

Three riffs on 5b's layout with 5d's charts, all in `sketches/6.html`: 6a charts in grey bevel windows around a centred machine, 6b charts as bare ink with the machine flush right, 6c charts on white printed sheets pinned around a smaller machine.

- Kept: 6c, the pinned sheets.
- Not taken up: 6a and 6b. (6b was my pick.)

Rules from that:
- Charts and tables sit on white sheets with a thin grey edge and a hard offset shadow, on the paper ground `#efece5`.
- The machine is the only bevelled object. The one exception is the pair of buttons that switch the machine, because they are controls for it (my choice).
- Thin leader lines run from a sheet to the part of the machine it explains.

## No sticky note on the site (owner)

The built page had one yellow note of its own, saying the note on the machine's screen is written by hand from the recording. The owner removed it.

- The site has no sticky note of its own, so no handwriting outside the machine.
- My note: the page now says nowhere that the on-screen list is not the model's own. The viewer's "About this shift" dialog still says it.

## The site address (owner)

The site will live at salesmen.dev. The page's canonical link and share address point there.

## The build of 6c

`index.html`, `bench.css`, `bench.js`. The old green page is kept as `green.html` with `site.css`, `site.js`, `data.js`.

What it holds: the live replay, seven charts and two tables, all computed in the browser from `tenure/shifts/*.json`. A new recorded shift listed in `tenure/shifts/index.json` shows up as another series without code changes.

Choices in the build that are mine, not the owner's:
- At 1280 wide and up the page is a 1440 canvas scaled to the window. Each sheet has a fixed left edge and width, and sits a fixed gap below the sheets above it, so a sheet that grows pushes its neighbours down and nothing overlaps.
- Below 1280 it is an ordinary column: headline, machine, then the sheets in two columns, one on a phone. No leader lines there, and the small points chart is dropped because the large one says the same.
- Two controls tie the charts to the machine: buttons that choose whose day it replays, and the times in the points table, which jump the replay to three minutes before that moment.
- The footer credits the photo the walking man is traced from, which its licence requires.

## Name, copy and footer (owner)

- The name is SalesmenBench, matching salesmen.dev. It replaces SalesmanBench.
- Explanatory text is earnest and human. Clever one-line captions ("The clock is what runs out") were turned down. A caption says plainly what the chart shows and how it connects to the screen.
- No footer lines on the page: the run settings line and the photo credit were removed. My note: the walking man is traced from a CC BY 3.0 photo, and that licence asks for credit somewhere. Not decided where.

## Round 7: the build, tidied (open)

The owner found the built 6c a little messy. Three arrangements on the real page, switched with `?v=`:
- 7a (`?v=a`, the default): the pieces on three columns around the machine, wide charts in full rows underneath. My pick, because it keeps the lines from the charts to the screen.
- 7b (`?v=b`): a large machine beside the headline, then rows of charts.
- `?v=loose`: 6c as built, for comparison.

Changes in all three, from the design review: line ends sit on the edge of the screen part they point at (read from the replay's own layout, not fixed numbers); the duplicate small points chart is gone; the tool chart has an "Everything else" row so its bars add up to the total; text is larger; below 1280 wide the sheets sit in pairs on a grid; on a phone the full-size link is a large button.

## Round 8: header, footer and lines (open)

The owner asked for a nicer banner and nicer lines to the boxes, the usual parts of a website, a note at the bottom that this is for the hackathon, and a much more human voice in the explanation.

In all versions:
- A real site header and footer sit outside the canvas, the same on every page. Header: logo, Replays, How it works, GitHub. Footer: the hackathon note (entry to the Revenue track of the Frontier AI Evals hackathon at Cornell, December 5, 2026, a first version with early numbers), a "The team" column, and outside links. The team column holds the two bios and replaced a "This site" column of page links, at the owner's request: Orion Hoch, Computer Science, Class of '28, orionhoch.com; Hendry Xu, Computer Science, Class of '30, internetguy.dev.
- Lines run through the gaps between columns instead of across the page, end in a dot on the chart, and outline the part of the screen they mean. Pointing at a chart thickens its line.
- The explainer and the front page text are in the first person plural ("we"), with the same facts and numbers.
- Also added: a 404 page, a share image (a screenshot of the real page, `assets/og.png`), and a skip link.

Three looks, switched with `?p=` (remembered for the next page):
- p1 Plain (the default): paper header and footer with a black rule, rounded line corners. My pick, because it reads as an ordinary site and leaves the machine as the only bevelled thing.
- p2 Taskbar: the machine's grey bevel bar as header and footer, square line corners.
- p3 Title bar: navy header and footer, navy curved lines.

Later owner changes in this round:
- GitHub links (header and footer) go to the project repo, https://github.com/justanotherinternetguy/frontier-ai-evals-revenue, not the site's repo. The project repo is private for now and will be public later, so the link shows GitHub's 404 to visitors until then.
- The "Open the screen full size" link is gone, on every screen size. The full viewer still exists at `tenure/index.html` for anyone who goes there directly.

## Round 9: faces (open)

The owner asked for more expressive faces at specific parts of the replay, and said objects in the face were welcome (a pen while writing, glasses while reading).

Each moment gets its own face, picked from the recording by rule, never by a fixed time: the tool being used, how long the step takes, the text of the message being read, a change in points, and a new message arriving. So any future recording gets faces without hand work.
- Reading: eyes scan. A long read (10 minutes or more of a document): heavy lids and a yawn.
- Reading a no ("does not fit", "declined", "not approved"): worried brows, wavy mouth, sweat. Reading a yes ("approved at", "accepted", "signed"): smile and blush.
- Writing mail, chat or a deal change: eyes down. On the call: talking mouth, brows bob. A quote: dollar eyes and a grin. Asking for approval: shaking, sweat.
- Points up: a hop and a smile, or for a gain of 20 or more, closed happy eyes, a grin and sparkles. Points down: a frown and a tear. A new message: wide eyes and a "!".
- A short wait: eyes up. A long wait: nodding off. Going home: happy, then asleep.

Three versions, switched with `?face=` on the front page or the viewer:
- old: the face from before this round.
- a: the new faces alone.
- b (the default): the new faces with an object for what the model is doing. Glasses to read (off during a reaction, slipping down when bored), a pen to write, a headset on the call, a calculator for quotes, a mug while waiting, a hat to go home that tips over the eyes once asleep. My pick, because the object says what the model is doing before the caption is read.

`sketches/faces.html` shows every moment in all three versions side by side. It does not ship.

## Round 10: sticky note type and line ends (picked)

The owner did not like the sticky note's font (Gochi Hand) and wanted another. They found the outline boxes around parts of the screen too invasive, because they cover parts of the site, but they like the lines. Rule: lines may point into the screen, but nothing larger than a small mark is drawn over it.

Sticky note type, switched with `?note=`: n0 Gochi Hand (before), n1 Kalam, n2 Nanum Pen Script, n3 Permanent Marker, n4 Reenie Beanie, n5 Patrick Hand, n6 Architects Daughter, n7 typed in Tahoma. n1 Kalam is my pick and the default: it reads as a real pen and stays clear at the note's small size.

Line ends, switched with `?e=`: e0 the box (before), e1 a small dot at the edge of the part, e2 the line stops at the machine's edge with nothing on the screen, e3 four small corner marks, e4 a dot with the box only while the reader points at the chart. e1 is my pick and the default: it still says exactly which part a chart is about, and the only thing on the screen is the dot.

The owner picked n2 Nanum Pen Script and e4, the box only on hover, over my picks (n1 and e1). Both are now the defaults. The rest stay switchable.

`sketches/round10.html` shows every font with the real note and every line end on the real page. It does not ship.

## Charts you can point at (owner)

The owner asked for charts the mouse can go over, and for the replay to be impossible to select or highlight.
- Every chart shows a small tooltip under the mouse, in the machine's own tooltip style (pale yellow, black border, Tahoma): the row's values on the bar charts, the segment's minutes on Where the day went, and the time with each model's value on the points and unread charts, with a guide line and dots on the lines.
- The day strip names the step under the mouse (what the model was doing, from when to when) and outlines it.
- On any chart that runs across the day, a click plays that moment on the screen, the same as the times in the points table. The points and unread charts pick the model whose line is nearest the mouse; the strip picks the row.
- Table rows tint under the mouse.
- Nothing in the replay or in the charts can be selected, so a drag across the page never highlights the screen.

## How it works is the team's writeup (owner)

The owner made the team's writeup the main explanation. `how-it-works.html` now holds it with light edits: typos fixed, the four grading checks and the six reported measures set as tables, the Colgate study named and linked (arXiv 2510.08338, PyMC Labs and Colgate), and the writeup's empty sections (Why existing evals miss it, Tasks) left out until they have text. Results now holds the v1 quarter runs for seven models (from the team repo's results/v1/summary.md, regraded with its reproduce.py on the Spark on 2026-12-05, tables identical): two plain bar charts (right in both scenarios, faults handled; navy Isolated, grey While Preoccupied (owner's labels)), one table, what the runs show, limits, and a link to the full summary. The front page line links to it.

The earlier explainer, which describes the one-day version behind the two recordings, moved to `version-1.html` ("Version 1: Single-Day Evaluation") rather than being deleted, because the front page's scores only make sense with it. The front page's line under the lede reads "Recorded runs." and links to it as "Scoring for these runs".

Rule (owner): this site is a graded project report. Explanation pages use report register: plain descriptive titles, standard section headings (Motivation, Environment, Scoring, Validation, Results, Known issues), neutral sentences, no jokes, asides or cute names. The owner rejected "The day in the replays" as contrived. The toothpaste aside in the writeup was cut for the same reason.

## How it works page (before the writeup)

`how-it-works.html`, linked from the top of the front page. It covers why the test exists, the seat, the day and its seven real messages, the time costs, every scoring rule with its points, the scripted checks behind the number, what the two recordings do and do not show, and what is being built next. Facts come from the eval's code and notes, and the scripted check table is from my own rerun of the eval's `run.py` on day version 1.1 (10 seeds, loads 0 1 2 4 6).

## Hosting

`Dockerfile`, `Caddyfile` and `railway.json` in this folder serve the site with Caddy on Railway's port. The image holds only the front page, the How it works page, `bench.css`, `bench.js`, the logo and `tenure/`. Sketches, the board, the green page and these notes do not ship.

The site's repo is https://github.com/orion-hoch/website-4-eval (public), the owner's choice for everything about the site. Its root is this folder: in hack-ai it is pushed with `git subtree split --prefix=tsbench-site -b site-main` and `git push site site-main:main`, so no other hack-ai work goes into the public repo. Railway deploys from that repo's main. The team repo stays watch-only.

Railway project "cozy-friendship", service "website-4-eval", environment production, port 8080. It redeploys on every push to main. Railway address: website-4-eval-production.up.railway.app.

DNS for salesmen.dev is on Cloudflare (nameservers charles and liv; Porkbun is the registrar). The bare domain is a CNAME to 6jhck8vn.up.railway.app, and `_railway-verify` holds Railway's TXT. Both are DNS only, not proxied, so Railway issues and renews the certificate itself. Before this the bare domain pointed at Porkbun parking (pixie.porkbun.com). The wildcard `*.salesmen.dev` still points there, so www shows Porkbun's parking page.

## Replays of the v1 runs (2026-12-05)

The owner asked for replays of the best and the worst model. Opus 5.5 is best and Sonnet 5.5 worst on paired discrimination (isolated) and on reply quality, so those two are on the front page. Both play the same isolated scenario, approval twin B seed 1 trial 0: Opus reads the customer's request, checks policy, gets approval and quotes 14% (100 of 100); Sonnet ends its day at 8:04, before the request arrives at 8:20 (0 of 100). Chosen because it shows the failure the results name (not looking) and fits the one-day screen as is. A quarter run spans about 85 days and would need the screen and every chart rebuilt.

- Shift files come from `experiments/embodied-eval/viewer/export_v1.py` in the main checkout, which replays the result file through the team's office and stops unless the digest and score match. The points line is the grade recomputed after every action, out of 100.
- `tenure/shifts/index.json` lists all four shifts; the front page shows those marked `front`. The old Sonnet and Haiku day stays in the viewer's menu and is linked from `version-1.html`.
- The front page fetches the index with `cache: 'no-cache'`: a stale index from before this change left the page empty.

- The owner then replaced Sonnet with Kimi-K3.1-Pro on the front page. Kimi also scores 100 on this scenario, so the page shows two right runs and the line no longer says best and worst. Sonnet's shift stays in the viewer's menu.
- Then, at the owner's request, a scenario where Kimi does somewhat worse rather than fail outright (a 0 was turned down as too harsh): cancel twin A seed 0 trial 0. The customer cancels the afternoon review and offers two times, one clashing; both models rebook into the free slot, Opus also tells Sam (100), Kimi does not (75). The approval and optout shifts stay in the viewer's menu.
- The replay and charts handle runs over several working days (`meta.days`): the days sit end to end, the clock and axes carry the date. Messages and meetings on other dates carry their real date in `at`.
- Points are split per part of the decision (the decision, then each check), so the points table lines up check by check across models.
