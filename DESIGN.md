# TravelingSalesmanBench site: design rules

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

What the page is now: `index.html`, `site.css`, `site.js`, `data.js`. The rounds are at `board.html`.

## Pivot: the site is built on the work sandbox (owner)

Everything above this line describes the green and black signal look. The owner has replaced it.

- The primary thing on the site is the work sandbox: the replay of a model working a simulated office day (the Tenure viewer). It is meant as a core way for people to understand a model doing tasks.
- The creative direction comes from that viewer. Its own rules are in `experiments/embodied-eval/viewer/DESIGN.md` in the main checkout: a grey bevel office PC, dark monitor case, teal desktop, navy title bars, Tahoma, a canary sticky note in Gochi Hand, a small face box.
- The site still needs style and substance of its own.
- The walking man stays as the logo. He switches to the new look: `assets/man-pixel.svg`, the real silhouette reduced to a 19 by 22 one-bit pixel icon.
- Dropped with the old look: the green field, the black sheets, Jost capitals, the photocopy disc as hero.

What carries over as rules: minimal, plain charts, no themed props. A desktop part is allowed only when it shows something real from the run.

Facts the site can now use:
- Two recorded shifts exist, sonnet 77.6 and haiku 36 out of 112, load 2, seed 0. Each has a reward ledger with a time, points and a reason per entry.
- The sticky note for sonnet is written by hand from the trace, not by the model. Anything that calls it the model's own list is wrong until recordings hold one.
- `tenure/` here is a copy of the viewer taken on 2026-12-05. The source is still being changed in the main checkout.

## Round 5 (open)

Five ways to put the site around the machine, each with the real viewer running: 5a the site lives inside the machine, 5b the annotated machine, 5c two desks, 5d the machine and the day chart, 5e sticky notes. No pick yet.
