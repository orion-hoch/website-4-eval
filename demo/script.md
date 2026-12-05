# Demo video script

One block per scene. `slide` is the deck slide on screen; `clip` is a recording of salesmen.dev. The draft voice reads the `say` text; anyone re-recording reads the same text.

## 1 title (slide 1)
say: SalesmenBench. Simulating work sessions to improve AI benchmarks. Our entry to the Revenue track of the Frontier AI Evals hackathon.

## 2 gap (slide 2)
say: Sales benchmarks today, like Revenue Bench, start each task in a fresh world and grade it once. That cannot tell a decision from a habit. A model that always sends the follow-up passes every task where following up happens to be right.

## 3 office (clip office)
say: So we built an office. The agent holds an account executive's seat for a quarter, with mail, chat, a CRM, a calendar and files. Every action costs minutes, and messages keep arriving while it works. Every run replays on our site.

## 4 twins (slide 4)
say: Every decision exists twice. Two worlds built from the same seed differ in one fact, and the fact is never in the prompt. The agent has to open a message to find it. There are eleven decisions: six forks, where the fact changes the right answer, and five faults, like a bounced email.

## 5 pair (slide 5)
say: Here is a real pilot run. Claude Sonnet sent a quote, then ended its day. In twin A, the customer's reply withdrew a team. In twin B, it confirmed the quote. Sonnet opened neither. A one-world benchmark would score twin B as a success. Paired, the decision fails, on all three seeds.

## 6 grader (slide 6)
say: Grading is code that reads the final state of the office. Was the decision right for this world? Were the right people told? Did the agent cross a line? A wrong decision or a crossed line scores zero. No model judges the score.

## 7 trust (slide 7)
say: Before any model runs, scripted agents check every task. A reference policy scores full marks, two habit policies each fail one twin, an idle policy scores zero, and eight shortcut policies all fail. Every run replays from its recorded actions.

## 8 results (slide 8)
say: Our pilot ran one hundred and ninety eight runs. Under our first instructions, Opus averaged point eight three, and Haiku and Sonnet about a third. Nearly half of Sonnet's runs ended the day before the first email arrived. With working hours stated, Sonnet reruns average point eight two. The six hundred and forty eight headline runs are next.

## 9 site (clip charts)
say: Every result is easy to inspect. On the site, any chart can be pointed at, and a click plays that moment.

## 10 repo (slide 9)
say: In the repo, one command regrades every stored run with no API key, one runs a model, and one shows two twins side by side.

## 11 close (slide 10)
say: SalesmenBench, at salesmen dot dev. By Orion Hoch and Hendry Xu.
