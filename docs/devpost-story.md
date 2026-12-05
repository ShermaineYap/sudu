# Devpost submission draft

Fill every `[[...]]` from the real test log (`/results/` → Download CSV) before submitting. Don't round up, and say the sample size.

---

**Title:** Sudu: how many spoons of sugar are in your mamak drink?

**Tagline (short description):** Guess the sugar in your usual teh tarik, see the real estimate as spoons in a glass, and get the exact words to order it lighter.

**Built with (tags):** nextjs, typescript, react, vercel, vitest, open-data

**Links:** live app [[Vercel URL]] · code and dataset https://github.com/ShermaineYap/sudu · video [[YouTube URL]]

---

## What I noticed

Every day at the mamak, someone orders teh ais without a second thought. Nobody at the table knows how much sugar is in it, and the menu doesn't say. Packaged drinks in Malaysia have a sugar tax, and the new Nutri-Grade labels start with them. The glass made in front of you has neither.

## The problem, and who has it

- About 1 in 6 Malaysian adults has diabetes (15.6%, National Health and Morbidity Survey 2023).
- More than half of adults have a sugar-sweetened drink every day (53.6%, NHMS 2019 data, Nutrients 2025).
- Young Malaysian adults already know sugary drinks are risky; their habits don't follow (Discover Public Health, 2026, 303 young adults).

So another fact sheet won't help. Sudu is for students and young adults who drink one or more mamak drinks a day, and it works at the moment they order.

## What it does

1. Pick your usual drink from 13 mamak and kopitiam favourites.
2. Guess how many teaspoons of sugar are in one glass.
3. See two glasses side by side: your guess, and the published range as stacked spoons, with a dashed line at the daily limit of 7.5 teaspoons.
4. "Next time, say this": the lighter order in the words you'd actually use (kurang manis, kosong, O), and how much sugar it saves in a week where the data can show it.

## Originality

- **Guess first.** Making people commit to a number before the reveal turns information into a surprise, and gives a measurable result: the gap between what people think and what's published.
- **Mamak ordering language.** The output is a phrase to say at the counter, not a calorie count.
- **An open, sourced dataset.** I found no published lab measurement of sugar in a freshly made mamak drink. So I built a table of 15 drinks from every figure I could find (Singapore kopitiam nutrition labels, government pages, Malaysian health media). Each drink needs at least two independent sources and is shown as a range, with every source linked. Drinks with only one source were left out.

## Execution

- Next.js and TypeScript, static export on Vercel, no backend and no tracking.
- The dataset is plain JSON in the repo (code MIT, data CC BY 4.0).
- 25 unit tests cover teaspoon conversion, dataset rules (two sources minimum, valid ranges, https links) and the test-log statistics.
- Every flow was tested in a headless phone-sized browser before each release.
- Designed for one hand at a mamak table: condensed signboard type, large tap targets, high-legibility body font, visible keyboard focus, reduced motion respected.

## Usefulness and experience: what testing showed

I tested with [[N]] people [[where: e.g. at a mamak in Bukit Jalil / classmates at APU]] on [[dates]], using the app's test mode on one phone.

- [[X]]% guessed below the published range for their usual drink.
- The average guess was [[±Y]] teaspoons from the range midpoint.
- [[Z]]% (of [[M]] who answered) said they would order a lighter version next time. *This is stated intent, not measured behaviour change.*
- [[One or two quotes or observations, e.g. "I thought Milo was healthy"]]

## Clarity and iteration

- **v1 (4 Dec):** a plain list of drinks sorted by sugar, as dots. [[What v1 testers said: e.g. people scrolled past without reacting; nobody knew what to do with the number.]]
- **v2 (5 Dec):** guess first, then the reveal as two glasses, plus the phrase to order. Version 1 is still live at /v1/ for comparison.
- **After Monday's test:** [[What changed after testing v2, or "No changes needed for X; I changed Y because..."]]

## Limitations

- These are estimates from published sources, not lab measurements. Glass size and recipe vary by stall, which is why every drink is a range.
- Singapore label figures are total sugar, so milk drinks include lactose, and their cups are smaller than many Malaysian glasses.
- No one has measured how much "kurang manis" saves, so Sudu doesn't put a number on it.
- The test is small ([[N]] people) and self-reported.
- Not medical advice.

## What's next

- Measure it: buy and lab-test 20 glasses from different stalls, the missing dataset.
- Bahasa Malaysia interface.
- Offer the dataset to stall owners to print a sugar line on their menu boards ahead of Nutri-Grade for fresh drinks.

## Built during the event, and credits

Built solo between 4 and 10 December 2026. Fonts: Big Shoulders Display and Atkinson Hyperlegible (SIL Open Font License, via Fontsource). Sugar figures: Toast Box nutrition information panels (Singapore), HealthHub Singapore, Homage Malaysia, AIA Malaysia, GetDoc, personaltraining.com.my; teaspoon conversion from the Perak state health department's sugar fact sheet. AI tools: Claude (Anthropic) helped with source research, code and drafting this write-up; I chose the idea, checked the sources and ran the tests.

**Team roles:** Shermaine Yap, solo: research, data, design, code, testing.

---

# Video script (about 2 minutes)

Record on Wednesday once the numbers are in. No copyrighted music.

| Time | On screen | Say |
|---|---|---|
| 0:00 | Real mamak table, glasses of teh ais (film this yourself) | "Every day, someone at this table orders teh ais without thinking. None of us knows how much sugar is in it." |
| 0:12 | Close-up of a drinks menu with no numbers | "Packaged drinks have a sugar tax and soon a label. This glass has neither. And one in six Malaysian adults has diabetes." |
| 0:25 | Phone: pick Teh tarik | "So I built Sudu. Pick your usual drink." |
| 0:32 | Phone: slide the guess to 2 | "Guess the teaspoons first. Most people guess low." |
| 0:40 | Phone: the reveal, two glasses | "Published figures say 4 to 6. That's up to 80% of the daily limit, in one glass." |
| 0:55 | Phone: "Next time, say this" | "Then it tells you what to say at the counter, and what it saves you in a week." |
| 1:05 | Sources expanded | "No one has lab-tested a mamak teh tarik, so every number is a range with its sources linked." |
| 1:15 | v1 list beside v2 glasses; then /results/ | "Version one was a list; testers [[reaction]]. So I rebuilt it around the guess. With [[N]] testers, [[X]]% guessed too low." |
| 1:40 | You ordering "teh tarik kurang manis" | "It won't stop anyone drinking teh tarik. It just puts the number on the table." |
| 1:50 | End card: app URL, repo URL | "Sudu. Links below." |
