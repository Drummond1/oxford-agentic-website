# Search Console baseline — 24 August 2026

First real Google data the loop has ever had. Read via Drummond's logged-in Search
Console on 24 Aug 2026; property `sc-domain:oxfordagentic.com`; range 22 Jul – 22 Aug
2026 (the site's whole life — the domain was registered 22 Jul).

**Totals: 44 clicks · 437 impressions · 10.1% CTR · average position 28.3.**

## Every query with 5+ impressions

| query | clicks | impressions | position |
|---|---|---|---|
| what time of year do executive ai cohorts usually begin? | 0 | 37 | 76.2 |
| oxford agentic ai course | 4 | 27 | 4.3 |
| agentic ai for finance | 0 | 22 | 81.9 |
| agentic slang | 0 | 13 | 75.2 |
| agentic terms | 0 | 12 | 86.2 |
| agentic ai oxfordshire | 0 | 10 | 43.9 |
| agentic dictionary | 0 | 8 | 64.5 |
| agentic ai companies oxfordshire | 0 | 6 | 69.2 |
| agentic ai oxford | 0 | 6 | 4.0 |
| agentic ai services oxfordshire | 0 | 5 | 54.0 |

Tail (1–4 impressions each, all 0 clicks): agentic ai keywords (74.2), best agentic ai
providers oxfordshire (28.3), introduktion til ibm agentic ai bootcamp (65.3), how long
after an executive ai program do graduates usually see a title change? (74.7), agentic ai
for finance and accounting (89.7), agentic ai providers oxfordshire (30.5), how to
pronounce agentic ai (60.0), mem.ai second brain (74.0), agentic ai consultants
oxfordshire (76.0), oxford generative and agentic ai programme (8.0), agentic ai for
finance operations (72.0), agentic ai glossary (83.0). 22 queries total.

## What this overturns

**1. There is no impressions-vs-CTR gap.** The loop's stated job #1 for 31 cycles.
It was never blocked on missing data — the premise was wrong. Every high-impression
query sits at position 44–90, where zero clicks is the expected outcome, not a
symptom. The problem is ranking, not click-through.

This caught a real mistake mid-cycle: the plan was to rewrite the finance guide's title
and description to fix its "CTR gap". `agentic ai for finance` is at **position 81.9**.
No title rewrite moves a click from page eight. Pulling the position column before
acting is what stopped it.

**2. Perplexity rankings are not Google rankings, and the loop reported them as if
they were.** The GEO block below records #1s on Perplexity. Google says average
position 28.3 and 44 clicks in a month, with exactly two queries in the top ten
(`oxford agentic ai course` 4.3, `agentic ai oxford` 4.0). Both readings are true of
their own engine. Do not let one stand in for the other again.

**3. The one real CTR gap is too small to act on.** `agentic ai oxford`: position 4.0,
six impressions, zero clicks. Ranks well, converts nothing. Six impressions is not
evidence. Watch it; do not redesign anything around it.

## What the data says to write

**The executive-cohort cluster is the winnable target**, and it converges from three
directions:
- 37 impressions on `what time of year do executive ai cohorts usually begin?` at
  position 76. You do not accumulate 37 impressions from page eight unless the query
  has real volume, and nothing on the site answers it.
- Same family: `how long after an executive ai program do graduates usually see a title
  change?`. Both are long conversational questions — AI-assistant-shaped.
- `oxford generative and agentic ai programme` ranks **position 8** — Saïd's own
  programme name.
- The vault's persona file: **four of sixteen Cohort 1 attendees came from the Oxford
  Saïd AI executive-education cohort**, documented there as the single biggest
  acquisition channel.

Measured demand, the best-converting audience, and an existing adjacent guide
(`after-the-ai-executive-programme`). Drummond chose the **timing and sequencing**
angle on 24 Aug.

## What to deliberately not chase

**The glossary pulls junk.** `agentic slang` (13), `agentic terms` (12), `agentic
dictionary` (8), `agentic ai keywords` (4), `how to pronounce agentic ai` (2) — 39
impressions, zero clicks, no commercial intent. About 9% of all impressions are people
wanting a definition, not a bootcamp. The instinct to answer them with more definitional
content is a trap.

**The Oxfordshire cluster is a business signal, not an SEO one.** `agentic ai
companies / services / providers / consultants oxfordshire` — 28 impressions combined,
zero clicks. The intent is *someone build this for me*, not *teach me*. That is inbound
demand for a service Oxford Agentic does not sell. Standing instruction is no location
pages, and the intent is wrong for the product regardless. **Drummond asked on 24 Aug
for this to be tracked every cycle** — report volume and intent so he can see whether real
service demand is building. Do not build pages for it.


## Index coverage — read 24 August 2026, 20:30

**23 indexed · 16 not indexed.** Sitemap submitted 23 Jul, last read 23 Aug, status
Success, 35 pages discovered. Discovery is working fine.

| reason | pages | source |
|---|---|---|
| Discovered – currently not indexed | 11 | Google systems |
| Page with redirect | 3 | Website |
| Redirect error | 1 | Website |
| Crawled – currently not indexed | 1 | Google systems |

### The 11 Google has never fetched (last crawled: N/A)

`/bootcamps/` · `/bootcamps/oxford-agentic-bootcamp/` ·
`/bootcamps/second-brain-bootcamp/` · `/guides/agentic-ai-for-consultants/` ·
`/guides/ai-bootcamp-vs-course-vs-exec-education/` ·
`/guides/scout-drafter-reviewer-pattern/` ·
`/guides/what-hands-on-ai-training-actually-means/` · `/team/drummond-gilbert/` ·
`/team/emine-gokce-phillips/` · `/team/jonathan-waddingham/` · (one more on page 2)

**All three programme pages are in that list.** Those carry the Course schema and are
the commercial hubs. Google has never looked at them.

### The hypothesis this killed

The obvious read was under-linking, and the obvious fix was more internal links. It is
wrong. Inbound internal links in the built site:

| page | inbound links | crawled? |
|---|---|---|
| /bootcamps/oxford-agentic-bootcamp/ | **257** | never |
| /team/ | 141 | indexed |
| /bootcamps/second-brain-bootcamp/ | **107** | never |
| /bootcamps/ | 3 | never |

A page with 257 internal links pointing at it has not been crawled once. Internal
linking is not the constraint, and cycle 88's cluster work will not fix this. Checking
before acting is what stopped a wasted cycle - the second time in three days that
pulling one more column killed the plan.

**Diagnosis: crawl budget on a domain registered 22 July with zero external links.**
Not a technical fault. Not fixable on-page.

### The "Redirect error" is stale, not live

One page: `https://oxfordagentic.com/guides` (no trailing slash), last crawled 23 Jul -
two days after the domain went live. Re-tested 24 Aug: that URL and six other
non-trailing-slash paths all 301 correctly to the slashed version and resolve 200. It
is residue from initial DNS/Pages propagation. **Not clicked "Validate fix"** - that
acts on Drummond's property and emails him, and a failed validation would be noise.
His call.

### What actually moves this

1. **Request indexing** on the three `/bootcamps/` pages via URL Inspection. Standard
   remedy for discovered-not-crawled, about two minutes. Not done here - it is a write
   action on his Search Console.
2. **One external link.** `Organization.sameAs` is empty. Crawl budget on a new domain
   is bought with external links and time, and nothing else on this list substitutes.


---

## Update — 25 August 2026, 15:30

**45 clicks · 458 impressions · 9.8% CTR · average position 27.8** (22 Jul – 23 Aug).
Up from 44 / 437 / 28.3 the previous day. One extra day of data, so treat every delta
below as noise until it repeats.

| query | clicks | impressions | position | vs 24 Aug |
|---|---|---|---|---|
| what time of year do executive ai cohorts usually begin? | 0 | 38 | 76.3 | +1 impression |
| oxford agentic ai course | 4 | 28 | 4.2 | stable |
| agentic ai for finance | 0 | 22 | 81.9 | unchanged |
| agentic slang | 0 | 13 | 75.2 | unchanged |
| agentic ai oxfordshire | 0 | 12 | **37.9** | **+2 impr, +6 positions** |
| agentic terms | 0 | 12 | 86.2 | unchanged |
| agentic ai oxford | 0 | 6 | 4.0 | unchanged |

**Indexing requested (Drummond's authorisation, 25 Aug).** All three programme pages are
now in Google's priority crawl queue: `/bootcamps/`,
`/bootcamps/oxford-agentic-bootcamp/`, `/bootcamps/second-brain-bootcamp/`.
The third failed first time with "We had a problem submitting your indexing request" -
a rate limit, reached because the console's search box kept refusing focus and two
duplicate requests went to the agentic page. It succeeded on retry 75 minutes later.
**Lesson for next time: submit one URL, confirm, then navigate cleanly before the next.**
Google states resubmitting does not change queue position, so duplicates are pure waste
against a small daily quota.
Guides were **not** submitted - Drummond chose the three programme pages specifically
over the option that included them.

**Oxfordshire services cluster (standing report).** ~30 impressions across the six
variants, still zero clicks. `agentic ai oxfordshire` is the one that moved: position
43.9 to 37.9. Intent is unchanged and still wrong for the product - *build it for me*,
not *teach me*. No pages built. Worth another look if it reaches page one, because a
query at position 10 with service intent is a different conversation from one at 38.


---

## Links report — read 25 August 2026, 16:35

**External links: Total 0.** Measured by Google, not inferred. Every off-page conclusion
in this file now rests on a direct measurement rather than an argument.

**Internal links: total 69.** Top linked, from Google's crawled subset only:
`/` (14), `/about/` (14), `/events/oxford-agentic-bootcamp-cohort-2/` (14), `/guides/`
(11), `/events/` (10), `/team/` (6). No programme page appears, which is consistent with
them being linked mostly from pages Google has not crawled.

### Correcting cycle 91

Cycle 91 said `/bootcamps/oxford-agentic-bootcamp/` has "257 inbound internal links".
That number was **href occurrences across all built HTML**, not linking pages. The
correct figure is **44 distinct linking pages** (258 occurrences, because nav, footer,
cards and prose all link it from the same page). The conclusion is unchanged and now
better supported - 44 pages is abundant, and External links = 0 confirms the diagnosis
outright - but the evidence was quoted in a way that overstated it.

### What that recount actually found

`/bootcamps/` had **3 inbound linking pages**: `/about/` and the two programme pages.
Cause: `getNav` pointed the "Bootcamps" item at `programmes[0]`, the first programme
page, in both header and footer, so the index was never linked from either. It sits in
the sitemap carrying CollectionPage schema and Google had discovered it without crawling
it.

Fixed by pointing the **footer** item at the index, which the nav docblock already
describes as "the full site map - so nothing becomes unreachable". **3 to 38 linking
pages.** The header still goes straight to the flagship programme: that is the booking
path, and where "Bootcamps" lands in the header is a funnel decision rather than a
cleanup.

Left alone deliberately: `programmes[0]` decides the header destination by sort order,
so adding a programme could silently move it. Worth knowing, not worth changing unasked.


---

## Events rich-result report — read 25 August 2026, 17:40

**4 invalid Event items, 1 critical issue: missing `startDate`.** 2 valid.
Invalid items cannot generate rich results at all.

Traced to the **Second Brain event page**: its agenda rows read "Morning", "Midday",
"Afternoon" and "Close", because that day is genuinely not scheduled to the minute.
`agendaInstant()` cannot parse those, so `eventSchema` emitted four `Event` nodes with no
`startDate`. Exactly four, matching Google's count.

The original code did this on purpose - the comment read "Rows without a parseable time
are still listed, just without a timestamp, nothing is invented". The principle is right
and is kept. The implementation was wrong: `startDate` is **required** on schema.org
Event, so a row without one is not an untimed event, it is an invalid one, and Google
rejects the entire item rather than the missing field.

Fixed by emitting sub-events only for rows with a parseable clock time. The four rows
still render in the visible agenda; they simply stop making a machine-readable claim that
cannot be completed. Verified after: zero Event nodes missing `startDate` site-wide, all
four rows still on the page, Cohort 2 keeps all 12 of its timed sub-events.

**Deliberately not fixed:** the report warns "Missing field 'price'" and
"'priceCurrency' (in 'offers')" on the 2 valid items. Price is not published on the site
by design (PRD §18) - it lives on Luma. That is a decision, not a defect. Do not "fix" it
in a later cycle.

The remaining appearance warnings (address in location, endDate, offers, image,
eventStatus, performer, organizer, 4 items each) were all on the same four invalid
sub-events and go with them.


---

## Sweep complete — 25 August 2026, 18:45

Every Search Console report is now checked. Recording the empty ones so no later cycle
spends a cycle rediscovering that they are empty.

| report | result | re-check when |
|---|---|---|
| Performance | 45 clicks, 458 impr, avg position 27.8 | daily-ish |
| Index coverage | 23 indexed, 16 not; 11 discovered-not-crawled | after the crawl requests land |
| Links | **External: 0.** Internal: 69 | after any external link exists |
| Events | 4 invalid, fixed cycle 95 | after the fix is recrawled |
| Breadcrumbs | **0 invalid, 6 valid, no issues** | only if breadcrumb code changes |
| Core web vitals | **Not enough usage data (both device types)** | needs real traffic; do not re-check for months |
| Sitemaps | submitted, read 23 Aug, Success, 35 pages | if the sitemap changes shape |

Core Web Vitals needs CrUX data, which needs real traffic; 45 clicks a month will not
produce it. Synthetic performance is already enforced by the Lighthouse budgets in the
build, so nothing is unmonitored.

## Booking funnel verified working — 25 August 2026

Cohort 2 has taken no bookings in five days, and the loop had been reading that as
demand. Checked the technical explanation before continuing to assume that:

- Live event page: **TTFB 198ms, 222ms total, 57KB.** Fast.
- Booking iframe present: `luma.com/embed/event/evt-kcWdRFwqcgBbNcn/simple`, **200,
  77KB**, rendering "Get Ticket", "£450" and a waitlist option.
- **The embed is not consent-gated.** Declining cookies does not block booking, which was
  worth confirming given the banner ships on every page.

So the funnel works. Flat sales are a demand and promotion question, not a broken button.
Chrome's automation timed out repeatedly on this page during the check; the curl timings
above show that was the extension or the third-party iframe, not the site. **Do not
record the site as slow.**


---

## IndexNow verified working — 25 August 2026

The brief says "keep IndexNow pinging on deploys", and the pipeline had not been checked
since it was repaired weeks ago. Checked end to end rather than trusting the job's green
tick, which is misleading here: the job runs `continue-on-error`, so it reports success
even if the endpoint rejects the submission.

- **Guide publish (`1293274`): `indexnow: submitted 2 URL(s), status 200`.** Accepted.
- **Ledger-only push (`b97c3ee`): "no page URLs affected by this push; nothing to
  submit".** Correct - those commits touch no pages.

Note for anyone reading run logs: every commit triggers **two** workflow runs with the
same title - `CI` (build, validate and audit) and `Deploy to GitHub Pages`. Only the
deploy run has the `indexnow` job. Looking at the CI run and finding no IndexNow output
means nothing.

**Nothing to fix. Do not re-verify unless the deploy workflow changes.**


---

## Update — 26 August 2026, 14:00 (data through 24 Aug)

**50 clicks · 483 impressions · 10.4% CTR · average position 27.1.** First genuine
movement since the baseline: +5 clicks, +25 impressions, CTR up 0.6pp, position improved
0.7 in a single day. 24 queries, up from 22.

| query | clicks | impr | position | vs 23 Aug |
|---|---|---|---|---|
| oxford agentic ai course | **5** | 32 | **4.0** | +1 click, +4 impr, position 4.2 to 4.0 |
| agentic second brain | **1** | 1 | 16.0 | **new, and it converted** |
| what time of year do executive ai cohorts usually begin? | 0 | 39 | 76.8 | +1 impr, position slightly worse |
| agentic ai for finance | 0 | 22 | 81.9 | unchanged |
| agentic ai oxfordshire | 0 | 12 | 37.9 | unchanged |

**`agentic second brain` is the interesting one** - the first query the Second Brain
programme has registered on, at position 16, and it took the click. One impression is not
evidence, so nothing is being built for it. Watch whether it repeats.

**Still no actionable impressions-vs-CTR gap.** `oxford agentic ai course` converts at
15.6% from position 4, which is normal for that position. Everything else sits at 37-90
where zero clicks is the expected outcome, not a symptom. The diagnosis from cycle 91
holds: this is a ranking and crawl-budget problem, not a click-through one.

The timing guide went live on 25 Aug, so it cannot show in data through 24 Aug. Do not
read the position drift on that query as a verdict on it - too early by at least a week.

**Oxfordshire services cluster (standing report):** unchanged. `agentic ai oxfordshire`
12 impressions at 37.9, `agentic ai companies oxfordshire` 6 at 69.2, remainder in the
tail. Zero clicks throughout. Intent unchanged.


---

## Update — 27 August 2026, 15:30 (data through 25 Aug)

**51 clicks · 507 impressions · 10.1% CTR · average position 26.6.** Position has now
improved three readings running: 28.3 → 27.8 → 27.1 → 26.6.

| query | clicks | impr | position | vs 24 Aug |
|---|---|---|---|---|
| oxford agentic ai course | 5 | 32 | 4.0 | unchanged |
| **oxford generative and agentic ai programme** | 0 | **12** | **9.8** | **1 impr → 12** |
| what time of year do executive ai cohorts usually begin? | 0 | 42 | 78.0 | +3 impr, position slightly worse |
| agentic ai oxfordshire | 0 | 13 | **35.7** | improving again, 37.9 → 35.7 |
| agentic ai for finance | 0 | 22 | 81.9 | unchanged |

### The competitor-brand query is the development

`oxford generative and agentic ai programme` is **Saïd's own programme name**, and this
site went from 1 impression to 12 on it in two days, holding position ~10. People
comparing Saïd's programme are now seeing Oxford Agentic at the page-one boundary with
real volume. That is the strategic point the off-page file made in the abstract, now
showing up in the data.

**It is not a CTR gap, and it should not be treated as one.** At position 9.8, expected
CTR is roughly 2-3%, so 12 impressions predicts about **0.3 clicks**. Zero is what the
arithmetic expects. "Good position plus zero clicks" is a tempting pattern to act on and
the numbers do not support it. Revisit only if impressions reach a level where expected
clicks exceed one and the actual figure is still zero.

### Do not misread the timing guide yet

`what time of year do executive ai cohorts usually begin?` gained 3 impressions and lost
1.2 positions. The guide published on **25 Aug**, so this data covers its first partial
day and Google had not crawled it. This is not a verdict. Give it to roughly 5 September.

**Oxfordshire cluster (standing report):** `agentic ai oxfordshire` continues climbing -
43.9 → 37.9 → 35.7 across three readings, now 13 impressions, still zero clicks. Intent
unchanged. The earlier note stands: if it reaches page one, service-intent traffic
becomes a commercial question for Drummond rather than an SEO one.


---

## Update — 28 August 2026, 08:35 (data through 26 Aug)

**52 clicks · 536 impressions · 9.7% CTR · average position 26.6.** 27 queries, up from 24.

| query | clicks | impr | position | vs 25 Aug |
|---|---|---|---|---|
| oxford agentic ai course | **6** | 35 | **3.9** | +1 click, +3 impr, 4.0 → 3.9 |
| what time of year do executive ai cohorts usually begin? | 0 | 43 | **77.3** | +1 impr, **first position gain** |
| oxford generative and agentic ai programme | 0 | **15** | 9.9 | +3 impr, holding ~10 |
| **how long after an executive ai program do graduates usually see a title change?** | 0 | **7** | **59.9** | **3 → 7 impr, 74.7 → 59.9** |
| agentic ai oxfordshire | 0 | 13 | 35.7 | unchanged |

### The executive cluster is moving

Both exec-family queries improved position on the same reading, and the outcomes one
gained 15 places. That is consistent with the timing guide (25 Aug) being crawled and the
cycle-88 cluster links taking hold - but **two days is not proof**, and the earlier note
stands: no verdict before about 5 September. Recording the direction, not a conclusion.

### Still no actionable CTR gap

`oxford agentic ai course` converts at 17% from position 3.9, which is healthy.
`oxford generative and agentic ai programme` now has 15 impressions at position 9.9;
expected clicks ≈ 0.4, so zero remains what the arithmetic predicts. The trigger set on
27 Aug has not been met.

### The outcomes query is growing, and still cannot be written about

`how long after an executive ai program do graduates usually see a title change?` is the
angle Drummond declined on 25 Aug in favour of timing. It is now the fastest-improving
query on the site. **This does not change the decision.** Answering it means stating how
long after a programme people get promoted, and there is no data for that. Inventing a
number would be the easy wrong answer, and the query growing does not make it available.


---

## Update — 30 August 2026 (data through 27 Aug)

**53 clicks · 576 impressions · 9.2% CTR · average position 25.4.** Position improving on
five consecutive readings: 28.3 → 27.8 → 27.1 → 26.6 → 25.4.

| query | clicks | impr | position | vs 26 Aug |
|---|---|---|---|---|
| oxford agentic ai course | 6 | 35 | 3.9 | unchanged |
| what time of year do executive ai cohorts usually begin? | 0 | 43 | 77.3 | **flat** |
| agentic ai for finance | 0 | 22 | 81.9 | unchanged |
| oxford generative and agentic ai programme | 0 | **21** | 10.2 | +6 impr |
| how long after an executive ai program do graduates usually see a title change? | 0 | **9** | **55.6** | +2 impr, 59.9 → 55.6 |

### An honest note on the timing guide

The executive cluster is improving, but **not on the query the guide targets**. The
timing query is flat at 77.3 across two readings. The one climbing steadily is the
**outcomes** query - 74.7 → 59.9 → 55.6 - which is the angle Drummond declined and which
still cannot be written about honestly.

It would be easy to present "the executive cluster is moving" as evidence the guide is
working. It is not evidence of that. The cluster links from cycle 88 and general domain
age are at least as plausible. Verdict on the guide still waits until about 5 September.

### CTR trigger still not met

`oxford generative and agentic ai programme` now has 21 impressions at position 10.2.
Expected clicks ≈ 0.5, so zero remains consistent with the arithmetic. The trigger set on
27 Aug - expected clicks above one, actual still zero - has not fired.


---

## Update — 30 August 2026, 15:50 (data through 28 Aug)

**54 clicks · 595 impressions · 9.1% CTR · average position 24.9.** Position improving on
**six consecutive readings**: 28.3 → 27.8 → 27.1 → 26.6 → 25.4 → 24.9. 28 queries.

| query | clicks | impr | position | note |
|---|---|---|---|---|
| oxford agentic ai course | 6 | 37 | **3.8** | +2 impr |
| **oxford agentic ai** | **1** | **6** | **1.0** | **new - brand name at position 1** |
| what time of year do executive ai cohorts usually begin? | 0 | 43 | 77.3 | flat, third reading |
| oxford generative and agentic ai programme | 0 | **26** | 10.5 | +5 impr |
| how long after an executive ai program do graduates usually see a title change? | 0 | 9 | 55.6 | unchanged |

**The brand name now ranks first.** `oxford agentic ai` at position 1.0. Worth having and
worth keeping in proportion: **six impressions**. A brand query ranking first is table
stakes for a real business, not a marketing achievement - it means someone searching the
exact name finds the site, which it should.

**Still no actionable CTR gap.** `oxford generative and agentic ai programme` is now at 26
impressions, position 10.5; expected clicks ≈ 0.6, so zero is consistent. The trigger
(expected clicks above one, actual zero) has still not fired, though it is getting closer.
`oxford agentic ai` converts at 16.7% from position 1, which is lowish for that position,
but six impressions is not a sample.

**The timing query is now flat across three readings** at 77.3. The guide targeting it
went live 25 Aug. Verdict still waits until about 5 September, but flat-across-three is
worth noticing rather than explaining away.


---

## Update — 31 August 2026 (data through 29 Aug)

**55 clicks · 624 impressions · 8.8% CTR · average position 25.1.**

**Position regressed for the first time in six readings** (24.9 → 25.1). The cause is
visible rather than mysterious: `agentic ai oxfordshire` went 13 → 20 impressions at a
*worse* position (35.7 → 42.6), and more impressions at a low position drags the
site-wide average down. Impressions and clicks both still rose. This is a composition
effect, not a decline.

| query | clicks | impr | position | vs 28 Aug |
|---|---|---|---|---|
| oxford agentic ai course | 6 | 39 | **3.7** | +2 impr, still improving |
| oxford agentic ai | 1 | 6 | 1.0 | unchanged |
| what time of year do executive ai cohorts usually begin? | 0 | **43** | **77.3** | **identical, fourth reading** |
| oxford generative and agentic ai programme | 0 | 27 | 10.4 | +1 impr |
| agentic ai oxfordshire | 0 | **20** | **42.6** | +7 impr, position 35.7 → 42.6 |

### The timing guide is not reaching its query

`what time of year do executive ai cohorts usually begin?` has now returned **43
impressions at position 77.3 across four consecutive readings** - identical on both
numbers - while site-wide impressions grew 536 → 624. It contributed **zero** new
impressions over four days.

The verdict date set on 27 Aug was ~5 September and that has not arrived. But four
readings with identical impressions *and* identical position is not the signature of a
page slowly gaining ground; it looks like Google is not re-evaluating the site for that
query at all. Do not quietly extend the deadline when it passes. On 5 Sept, if the
numbers are still 43/77.3, record the guide as **not having reached its target query**
and say so plainly rather than waiting for a better week.

### Oxfordshire cluster (standing report)

`agentic ai oxfordshire` is now the **third-largest query by impressions** at 20, having
grown 10 → 12 → 13 → 20. Position moved the wrong way (35.7 → 42.6), which is what
happens when a query starts surfacing on broader searches. Still zero clicks across all
of it, and the intent is unchanged: *build it for me*, not *teach me*. No pages built.

---

## Reading 2026-09-02 (data through 30 August)

Google's pipeline had stalled: six identical pulls between 31 Aug and 1 Sept all ended
at 29 August. It shipped 30 Aug overnight, so this is the first new day in four.

**All time (22 Jul – 30 Aug): 55 clicks, 639 impressions, average position 25.3.**
Previous reading, through 29 Aug: 55 clicks, 624 impressions, position 25.1.
So +15 impressions, **no new clicks**, and position drifts 25.1 → 25.3.

Two days running now with impressions growing and clicks flat at 55. One day is noise.
Watch whether the third day breaks it; if clicks stay at 55 through 4 Sept while
impressions keep climbing, that is a real pattern and not a rounding artefact.

### The timing guide's target query, fifth consecutive reading

`what time of year do executive ai cohorts usually begin?` — **43 impressions, 0 clicks.**

Identical to the four readings before it. It has now been **43 for five straight
readings** while the site around it grew 536 → 624 → 639 impressions. The query is not
merely converting badly; it has **stopped accruing impressions altogether** while
everything else moves.

**Position not re-read this time.** The metric toggle did not add the column and the
screenshot call failed on a zero-width window, so the last measured position stands at
77.3 and is not confirmed as of today. Do not restate 77.3 as a current figure.

**The 5 Sept verdict stands as written and is not being delivered early.** The
pre-commitment was a date, and moving it forward because the evidence looks conclusive
is the same error as moving it back because it looks inconvenient. On 5 Sept, read the
query one more time, confirm the position, and record the outcome.

---

## 2026-09-06 — THE VERDICT ON `when-ai-executive-cohorts-run`, ONE DAY LATE

**The deadline was 5 September and the loop missed it.** It spent the 5th on health
checks and did not deliver. Recording that plainly, because the whole point of the
pre-commitment was to stop the deadline drifting, and a silent one-day slip is the
smaller version of exactly the failure it was written to prevent. It is delivered now,
not extended.

### The call

**The guide has not reached its target query.** Twelve days after publication:

- `what time of year do executive ai cohorts usually begin?` — **45 impressions,
  0 clicks**, over the guide's entire life.
- **Zero clicks across six consecutive readings.** 43, 43, 43, 43, 43, now 45.
- Meanwhile the site around it improved sharply: clicks 44 → 55 → **65**, impressions
  437 → 639 → **845**, average position 28.3 → 25.3 → **20.6** (data through 4 Sept).

So this is not a site-wide problem the guide is caught up in. The site is climbing and
this query is not. **Verdict: it did not work.** Do not re-open it, do not wait for a
better week, and do not count this query as a live prospect in any future plan.

### One honest gap in the measurement

**Position was not re-measured.** The commitment was phrased as "still 43/77.3", and only
the impressions half was confirmed. The Average position column would not surface through
text extraction on two separate attempts across two sessions, and the row-click filter did
not apply. The last measured position, 77.3, is from late August and is **not confirmed as
current**.

That gap does not change the verdict. At zero clicks from 45 impressions over twelve days
the guide has not reached the query, whether it sits at 77 or at 60. But the criterion as
written was half-tested, and the next pre-commitment should be phrased against a number the
loop can reliably read: impressions and clicks, not position.

### What was genuinely learned

The refresh on 31 Aug (adding Saïd's verified dates) did not rescue it either, which is
worth knowing: **a content refresh does not fix a query the page was never going to win.**
The earlier concern that the refresh might contaminate the reading turned out to be moot.

### The flat-clicks watch, resolved

On 2 Sept the loop flagged clicks stuck at 55 across two readings while impressions grew,
and set a check: if still 55 on 4 Sept with impressions climbing, treat it as a pattern.
**It is not a pattern.** Clicks are 65. Calling it noise at the time was right, and the
check is now closed.

---

## 2026-09-11 — Access restored; reading through 8 September

Search Console refused `oxfordagentic.com` from 9 to 11 Sept ("you don't have access to
this property") while other properties on the same account loaded. Restored on 11 Sept.
The DNS `google-site-verification` record was present throughout, so the cause is not
known.

**All time (22 Jul – 8 Sept): 68 clicks, 942 impressions, CTR 7.2%, average position
19.3.** Previous reading (through 4 Sept): 65 / 845 / 20.6. Position keeps improving.

Top queries: `oxford agentic ai course` 7 clicks / 62 impressions; `oxford agentic ai`
2 / 13; `agentic ai oxford` 1 / 9. The timing guide's query is still 0 / 45, which is
consistent with the 6 Sept verdict. `oxford generative and agentic ai programme` is 0 / 37:
that is Saïd's programme name, so zero clicks is the expected outcome, not a gap.

Index coverage: 29 indexed, 13 not indexed. Events enhancement: 2 valid, 4 invalid, and
the invalid four are stale (see STATE.md).

Cohort 3's page (`/events/oxford-agentic-bootcamp-cohort-3/`) went live on 11 Sept.
Requesting indexing through the URL-inspection box failed under automation, so it was not
retried. It is in the sitemap, linked from four pages, and IndexNow pinged on deploy.

---

## 2026-09-13 — Reading through 10 Sept, and position is finally readable

**All time (22 Jul – 10 Sept): 73 clicks, 1,009 impressions, CTR 7.2%, average position
18.7.** Previous (through 8 Sept): 68 / 942 / 19.3.

### The method that unblocks position (record this)

`get_page_text` never returns the Position column. **`read_page` (the accessibility tree)
does**, once the "Average position" metric card is clicked on. Each table row appears as a
generic node holding the query and its numbers. Verify from the raw rows rather than a
`find` paraphrase. This removes the blocker escalated on 6 Sept, so the CSV export is now
a convenience rather than a necessity.

### Every query, with position (all time, through 10 Sept)

| Query | Clicks / Impr. | Position |
|---|---|---|
| oxford agentic ai course | 7 / 63 | 3.5 |
| oxford agentic ai | 2 / 13 | 1.2 |
| agentic ai oxford | 1 / 10 | 3.4 |
| agentic second brain | 1 / 1 | 16.0 |
| what time of year do executive ai cohorts usually begin? | 0 / 45 | 76.2 |
| oxford generative and agentic ai programme | 0 / 39 | 10.0 |
| agentic ai oxfordshire | 0 / 25 | 35.7 |
| agentic ai for finance | 0 / 22 | 81.9 |
| best agentic ai providers oxfordshire | 0 / 13 | 21.0 |
| agentic slang | 0 / 13 | 75.2 |
| agentic terms | 0 / 12 | 86.2 |

Lower-volume rows (impressions not captured in the tree read): agentic ai consultants
oxfordshire 34.1; how long after an executive ai program... 53.3; agentic dictionary 64.5;
agentic ai companies oxfordshire 69.6; why does the scout playbook include a human review
step? **1.0**; agentic ai providers oxfordshire 36.0; agentic ai services oxfordshire 54.0;
drummond gilbert **9.5**; oxford boot camp **11.0**; agentic ai boot camp 59.0; agentic ai
glossary 83.0; mem.ai second brain 74.0; plus two Danish IBM bootcamp queries.

### Reading

- **There is still no impressions-vs-CTR gap to fix.** Every zero-click query with volume
  is either below page 2 or intent-mismatched. The only page-1 zero-click query is
  `oxford generative and agentic ai programme` at 10.0, which is **Saïd's programme name**.
  Rewriting a title to catch it would be trading on their brand, so it is left alone.
- **The timing guide's query has moved from 77.3 to 76.2.** That is consistent with the
  6 Sept verdict: the query is not reached.
- **A local services cluster has formed:** `agentic ai [providers|consultants|services|
  companies] oxfordshire`, positions 21-70. The intent is hiring a provider, not training,
  and the obvious capture is location pages, which are banned. **Flagged, not built.**
- `drummond gilbert` at 9.5 is low for his own name. That is an entity and off-page signal
  (LinkedIn, other profiles), not something the site can fix on-page.

---

## 2026-09-14 and 15 — Readings through 12 and 13 Sept

**All time through 12 Sept (read 14 Sept 12:40): 74 clicks, 1.06k impressions, CTR 6.9%,
position 19. Through 13 Sept (read 15 Sept 18:40): 75 / 1.09k / 6.9% / 18.9.** Query
positions re-read from the accessibility tree both times; the only movement is `oxford
agentic ai course` (3.5 to 3.4) and `agentic ai oxford` (3.4 to 3.3).

### Pages (through 13 Sept: clicks / impressions / CTR / position)

| Page | Through 13 Sept |
|---|---|
| `/` | 49 / 555 / 8.8% / 5.6 |
| `/events/oxford-agentic-bootcamp-cohort-2/` | 4 / 145 / 2.8% / 6.7 |
| `/bootcamps/second-brain-bootcamp/` | 4 / 51 / 7.8% / 5.7 |
| `/team/` | 3 / 98 / 3.1% / 17.7 |
| `/guides/` | 2 / 113 / 1.8% / 17.1 |
| `/bootcamps/oxford-agentic-bootcamp/` | 2 / 101 / 2% / 10.6 |
| `/events/` | 2 / 100 / 2% / 11.5 |
| `/guides/after-the-ai-executive-programme/` | 2 / 67 / 3% / 63.2 |
| `/bootcamps/` | 2 / 46 / 4.3% / 7.3 |
| `/events/oxford-second-brain-bootcamp-cohort-1/` | 2 / 45 / 4.4% / 11.3 |

### Where the low-CTR impressions come from (page filter, read 14 Sept)

- `/guides/` (8 queries): best agentic ai providers oxfordshire 11 impr at 19.5; oxford agentic
  ai 7 at 9.7; then the providers/companies/consultants oxfordshire cluster and two brand rows.
- `/team/` (12 queries): the consultants/companies/services/providers oxfordshire cluster (8, 4,
  4, 3, 2 impr), plus drummond gilbert 2 at 9.5 and consultants hertfordshire 2 at 64.5.
- `/bootcamps/oxford-agentic-bootcamp/` (6 queries): two Danish IBM bootcamp queries (4 and 2
  impr), brand queries, and agentic ai boot camp 1 at 59.

### Reading

- **No step-4 change is justified.** The low-CTR impressions are the local services cluster
  (not targeted, Drummond 13 Sept), brand searches where the homepage takes the click, or an
  unrelated IBM course.
- **The services cluster is spreading:** new rows for `agentic ai consultants hertfordshire`
  (64.5), `agentic ai providers hertfordshire` (54.0) and `agentic ai buckinghamshire` (67.0).
- The `/events/` title changed on 13 Sept; the effect is not yet in the data.

---

## 2026-09-23 — Reading through 21 September

**All time (22 Jul - 21 Sept): 89 clicks, 1.3k impressions, CTR 6.9%, average position 17.1.**
Previous (through 13 Sept): 75 / 1.09k / 6.9% / 18.9. Eight more days of data; position
improved about two places.

### Pages (clicks / impressions / CTR / position)

| Page | Now | Through 13 Sept |
|---|---|---|
| `/` | 58 / 682 / 8.5% / 5.5 | 49 / 555 / 8.8% / 5.6 |
| `/events/oxford-agentic-bootcamp-cohort-2/` | 5 / 166 / 3% / 6.4 | 4 / 145 / 2.8% / 6.7 |
| `/team/` | 4 / 131 / 3.1% / 15.2 | 3 / 98 / 3.1% / 17.7 |
| `/bootcamps/second-brain-bootcamp/` | 4 / 63 / 6.3% / 7.6 | 4 / 51 / 7.8% / 5.7 |
| `/guides/` | 3 / 137 / 2.2% / 15.1 | 2 / 113 / 1.8% / 17.1 |
| `/bootcamps/oxford-agentic-bootcamp/` | 2 / 137 / 1.5% / 9.9 | 2 / 101 / 2% / 10.6 |
| `/events/` | 2 / 121 / 1.7% / 10.6 | 2 / 100 / 2% / 11.5 |

### The page-one programme page, and why it was still left alone

`/bootcamps/oxford-agentic-bootcamp/` is now on page one (9.9) with the site's weakest CTR
(1.5%). Filtering to that page returns **7 queries totalling 14 impressions** - two Danish
IBM bootcamp queries, `oxford agentic ai course` at 2.5, `agentic bootcamp` at 2.0,
`agentic ai oxford` at 4.0, and two long-tail rows. The other ~123 impressions are queries
Google anonymises. **A CTR gap that is 90% invisible cannot be diagnosed, only guessed at**,
and the visible rows are brand queries the homepage already wins. Watch it; do not rewrite
the title on a hunch.

### Other movement

- `why does the scout playbook include a human review step?` drifted 1.0 to 3.2.
- `oxford generative and agentic ai programme` sits at 9.6. Still Saïd's programme name,
  still left alone on principle.
- New rows: `ai bootcamp 1 dag` (48.0), `second brain talent` (73.0). The Oxfordshire and
  Hertfordshire services cluster continues, unchanged in intent.

---

## 2026-10-07 — Reading through 4 October

**All time (22 Jul - 4 Oct): 112 clicks, 1.68k impressions, CTR 6.7%, average position 15.1.**
Previous (through 23 Sept): 95 / 1.37k / 6.9% / 16.x. Position keeps improving; clicks are
growing roughly in line with impressions.

### Pages (clicks / impressions / CTR / position)

| Page | Now | Through 21 Sept |
|---|---|---|
| `/` | 70 / 899 / 7.8% / 5.6 | 58 / 682 / 8.5% / 5.5 |
| `/bootcamps/second-brain-bootcamp/` | 8 / 94 / 8.5% / 6.2 | 4 / 63 / 6.3% / 7.6 |
| `/bootcamps/oxford-agentic-bootcamp/` | 6 / 181 / 3.3% / 9.2 | 2 / 137 / 1.5% / 9.9 |
| `/team/` | 6 / 180 / 3.3% / 14.2 | 4 / 131 / 3.1% / 15.2 |
| `/events/oxford-agentic-bootcamp-cohort-2/` | 5 / 187 / 2.7% / 6.9 | 5 / 166 / 3% / 6.4 |
| `/guides/` | 3 / 163 / 1.8% / 14.8 | 3 / 137 / 2.2% / 15.1 |
| `/events/` | 2 / 152 / 1.3% / 10.0 | 2 / 121 / 1.7% / 10.6 |
| `/bootcamps/` | 2 / 117 / 1.7% / 6.7 | 2 / 63 / 3.2% / 7.1 |

### The hub pages, and why their titles were left alone again

`/bootcamps/` is page one (6.7) on 117 impressions with 1.7% CTR, and its title is the generic
"Bootcamps - Oxford Agentic". That is the same shape as the events hub before its 13 Sept
title change - which is exactly the reason not to repeat it: **`/events/` CTR went 2% to 1.3%
after that rewrite**, while impressions grew. Both hubs surface on brand and navigational
queries where the homepage takes the click; their low CTR looks structural, not fixable by
wording. Only 21 of `/bootcamps/`'s 117 impressions carry a visible query, and two of the
three are Saïd's programme name and a query the homepage already wins at 3.4.

### Movement worth noting

- **The Agentic Bootcamp programme page more than doubled its CTR** (1.5% to 3.3%) while
  holding position 9.2. Nothing was done to that page; the likeliest cause is Cohort 3 moving
  to a date further out, so the page sells an available day rather than a sold-out one.
- Second Brain's programme page is the best-converting page after the homepage (8.5%).

---

## 2026-10-11 — Reading through 6 October

**All time: 116 clicks, 1.73k impressions, CTR 6.7%, average position 14.9.** Two days more
than the 7 Oct reading (112 / 1.68k / 6.7% / 15.1). Everything drifted the right way.

| Page | Now | Through 4 Oct |
|---|---|---|
| `/` | 71 / 934 / 7.6% / 5.6 | 70 / 899 / 7.8% / 5.6 |
| `/bootcamps/second-brain-bootcamp/` | 9 / 100 / 9% / 6.1 | 8 / 94 / 8.5% / 6.2 |
| `/team/` | 6 / 184 / 3.3% / 14.1 | 6 / 180 / 3.3% / 14.2 |
| `/bootcamps/oxford-agentic-bootcamp/` | 6 / 182 / 3.3% / 9.2 | 6 / 181 / 3.3% / 9.2 |
| `/events/oxford-agentic-bootcamp-cohort-2/` | 5 / 189 / 2.6% / 6.9 | 5 / 187 / 2.7% / 6.9 |
| `/bootcamps/` | 3 / 123 / 2.4% / 6.8 | 2 / 117 / 1.7% / 6.7 |
| `/events/` | 2 / 156 / 1.3% / 9.9 | 2 / 152 / 1.3% / 10.0 |

**No step-4 change.** No page shows a gap that is both valuable and fixable: the low-CTR
impressions remain the excluded Oxfordshire cluster, brand queries the homepage already wins,
and queries Google anonymises. `/bootcamps/` CTR rose from 1.7% to 2.4% on its own, which is
another reason not to have rewritten its title on 7 Oct.

**Worth watching:** the Cohort 2 page still draws 189 impressions at position 6.9 for a day
that ran in September. It now reads as a record and points at Cohort 3, which is the right
shape for that traffic.

---

## 2026-10-11 (12:47) — Reading through 9 October

**125 clicks, 1.82k impressions, CTR 6.9%, average position 14.6**, up from 116 / 1.73k /
6.7% / 14.9 through 6 Oct.

| Page | Now | Through 6 Oct |
|---|---|---|
| `/` | 76 / 990 / 7.7% / 5.6 | 71 / 934 / 7.6% / 5.6 |
| `/bootcamps/second-brain-bootcamp/` | 9 / 109 / 8.3% / 6.1 | 9 / 100 / 9% / 6.1 |
| `/events/oxford-second-brain-bootcamp-cohort-1/` | **6 / 89 / 6.7% / 7.8** | 3 / 77 / 3.9% / 8.3 |
| `/team/` | 6 / 193 / 3.1% / 14.0 | 6 / 184 / 3.3% / 14.1 |
| `/bootcamps/oxford-agentic-bootcamp/` | 6 / 189 / 3.2% / 9.5 | 6 / 182 / 3.3% / 9.2 |
| `/about/` | 2 / 92 / 2.2% / 11.3 | not in top 10 |

**No step-4 change.** Same three explanations as every recent cycle: the Oxfordshire cluster
(now spreading to Salford, Bedfordshire and Buckinghamshire) is excluded by decision, brand
queries are won by the homepage, and the rest is anonymised.

### Two things worth noticing

- **The Second Brain event page doubled its clicks and its CTR** (3 to 6 clicks, 3.9% to
  6.7%) ten days out from the day. That is the booking window opening, not an SEO change.
- **Cowork and Codex queries have started appearing**: `codex or cowork` 5.0,
  `claude cowork vs codex` 10.0, `codex cowork` 18.0, `claude code vs cowork` 93.0. The tools
  guide is beginning to rank for its own subject, which is the guide that now carries the
  Coding Bootcamp link.

## Update — 12 October 2026, 00:50 BST

Search Console returned, but with **no new data**. Totals still through 9 October:
**125 clicks · 1.82k impressions · 6.9% CTR · average position 14.6** — identical to the
11 Oct 12:47 reading, and the top pages unchanged (`/` 76/990/7.7%/5.6 ·
`/bootcamps/second-brain-bootcamp/` 9/109/8.3%/6.1 · `/team/` 6/193/3.1%/14.0 ·
`/bootcamps/oxford-agentic-bootcamp/` 6/189/3.2%/9.5 · the Second Brain event page
6/89/6.7%/7.8 · `/events/` 2/162/1.2%/9.7 · `/about/` 2/92/2.2%/11.3).

Nothing new to diagnose, so no CTR work was possible this cycle. Google's reporting lag is
two to three days; a reading taken twice inside twelve hours will usually show this.

## Update — 12 October 2026, 06:50 BST

Search Console returned. Totals unchanged for the third reading running - still through
9 October: **125 clicks · 1,823 impressions · 6.9% CTR · average position 14.6**
("last update 4.5 hours ago"). No new day of data since the 11 Oct 12:47 cycle.

**The one finding worth having: `/events/oxford-agentic-bootcamp-cohort-2/` is explained.**

That page carries **192 impressions, 5 clicks, 2.6% CTR, average position 6.9** - the
second-highest impression count on the site after the homepage, at a better position than
the Oxford Agentic Bootcamp programme page, and barely a third of its CTR. It looked like
the clearest CTR gap on the site. Filtering queries to that page settles it. Raw rows:

| query | clicks | impressions | CTR | position |
|---|---|---|---|---|
| oxford agentic ai course | 0 | 12 | 0% | 7.9 |
| agentic ai oxford | 0 | 1 | 0% | 4.0 |
| ibm agentic ai bootcamp 2 dage | 0 | 1 | 0% | 76.0 |
| agentic ai oxfordshire | 0 | 1 | 0% | 90.0 |

Four named queries, **15 of 192 impressions (7.8%)**, and **none of the 5 clicks**. So:

- **177 impressions (92%) are Google-anonymised.** Every click the page earned came from a
  query we cannot see. There is no title or description that can be written against an
  invisible query mix.
- Of the 15 visible, 13 are brand or near-brand (`oxford agentic ai course`,
  `agentic ai oxford`) - queries the homepage also ranks for and wins.
- One is `agentic ai oxfordshire`, position 90, which is the **excluded Oxfordshire cluster**
  we have a standing decision not to target.
- One is a Danish query about IBM's bootcamp at position 76. Noise.

**No change made to that page, and this is the reason.** All three of the recurring causes
the loop has logged since August are present at once, and this is the first time the
anonymised share has been measured for a single page: 92%. Treat a sub-3% CTR on a
high-impression event page as explained unless the named queries move above roughly a
quarter of impressions. Do not rewrite that title.

## Update — 12 October 2026, 12:50 BST

Search Console returned. **Fourth consecutive reading with no new data** - still through
9 October, every page figure identical to the 06:47 reading ("last update 4 hours ago").
Google's lag is now three days.

**`/bootcamps/` is explained too, and the standing rule on its title is vindicated.**

With the Cohort 2 page closed this morning, `/bootcamps/` was the last page that looked
like a CTR gap: **139 impressions, 3 clicks, 2.2% CTR, average position 6.6**. Raw rows,
filtered to that page:

| query | clicks | impressions | CTR | position |
|---|---|---|---|---|
| oxford generative and agentic ai programme | 0 | 13 | 0% | 9.2 |
| oxford agentic ai course | 0 | 9 | 0% | 10.2 |
| oxford agentic ai | 0 | 2 | 0% | 8.0 |
| oxford boot camp | 0 | 1 | 0% | 11.0 |

Four named queries, **25 of 139 impressions (18%)**, and **none of the 3 clicks**. So 114
impressions (82%) are Google-anonymised. Of the 25 visible:

- 11 are brand or near-brand (`oxford agentic ai course`, `oxford agentic ai`) - the
  homepage ranks for those and wins them.
- 13 are `oxford generative and agentic ai programme`, which is somebody looking for the
  **University's own programme**. We appear at 9.2 and they click the institutional result,
  as they should. Not our buyer, and not a title we could win by rewriting.
- One is `oxford boot camp`, a single ambiguous impression at position 11.

**No change made.** This is the second page in a day where a sub-3% CTR turns out to be
80-90% invisible, and it is direct support for the standing rule not to rewrite the
`/bootcamps/` title: there is no visible query there worth writing for. Both of the site's
apparent CTR gaps are now closed with raw rows rather than judgement.

## Update — 12 October 2026, 18:50 BST

**New data at last** - one more day has landed after four readings stuck on 9 October.
**126 clicks · ~1,840 impressions · position broadly flat.** The movement is small:
homepage 990 → 1,005 impressions (7.7% → 7.6%, position 5.6 → 5.8), `/team/` 193 → 200,
`/bootcamps/second-brain-bootcamp/` 109 → 110 and 9 → 10 clicks, the Second Brain event
page 89 → 90, `/guides/` 173 → 174, `/about/` 92 → 93. Nothing else moved.

**`/bootcamps/oxford-agentic-bootcamp/` - the flagship programme page - is explained the
same way as the other two.** 189 impressions, 6 clicks, 3.2% CTR, average position 9.5.
Raw rows, filtered to that page:

| query | clicks | impressions | CTR | position |
|---|---|---|---|---|
| ibm agentic ai bootcamp 1 dag | 0 | 6 | 0% | 42.3 |
| ibm agentic ai bootcamp 2 dage | 0 | 4 | 0% | 76.5 |
| agentic ai bootcamp | 0 | 3 | 0% | 32.7 |
| oxford agentic ai course | 0 | 2 | 0% | 2.5 |
| agentic bootcamp | 0 | 1 | 0% | 2.0 |
| agentic ai oxford | 0 | 1 | 0% | 4.0 |
| ai bootcamp 1 dag | 0 | 1 | 0% | 48.0 |
| agentic ai boot camp | 0 | 1 | 0% | 59.0 |

Eight named queries, **19 of 189 impressions (10%)**, and **none of the 6 clicks**. So 170
impressions (90%) are Google-anonymised, and all six clicks came from queries we cannot see.

**A fourth recurring cause, new this cycle: a Danish IBM cluster.** Eleven of the nineteen
visible impressions are `ibm agentic ai bootcamp 1 dag`, `ibm agentic ai bootcamp 2 dage`
and `ai bootcamp 1 dag` - Danish for "day" and "days". These are people in Denmark looking
for IBM's bootcamp, and we surface at positions 42 to 76. It is noise, it will never
convert, and it drags the page's average position down. The same cluster appeared on the
Cohort 2 page this morning. **Do not read "agentic ai bootcamp" impressions as demand
without checking for it first.**

**No change made.** That is three pages in one day - Cohort 2 (92% anonymised), `/bootcamps/`
(82%), and now the flagship programme page (90%). The conclusion is systemic rather than
per-page: **at this traffic volume Google anonymises 80-90% of the query mix, so page-level
CTR diagnosis is not available to this site yet.** Every apparent CTR gap on the site has now
been opened and closed with raw rows. A future cycle should not re-open one unless the named
share rises above roughly a quarter of impressions, or total impressions grow enough to pull
more queries above the anonymisation threshold.

## Update — 13 October 2026, 00:50 BST

Search Console returned, **no new data** - identical to the 18:47 reading yesterday
(126 clicks, 1.85k impressions, same page figures, "last update 7.5 hours ago"). Still
through 10 October.

Nothing to act on under rule 4, and nothing left to diagnose. Every page on the site with
meaningful impressions has now been opened and closed:

| page | impressions | CTR | position | verdict |
|---|---|---|---|---|
| `/` | 1,005 | 7.6% | 5.8 | healthy |
| `/bootcamps/second-brain-bootcamp/` | 110 | 9.1% | 6.1 | healthy, best on site |
| `/team/` | 200 | 3.0% | 14.5 | position 14.5 explains it; page 2 |
| `/bootcamps/oxford-agentic-bootcamp/` | 189 | 3.2% | 9.5 | **closed** - 90% anonymised |
| `/events/oxford-second-brain-bootcamp-cohort-1/` | 90 | 6.7% | 7.7 | healthy |
| `/events/oxford-agentic-bootcamp-cohort-2/` | 192 | 2.6% | 6.9 | **closed** - 92% anonymised |
| `/guides/` | 174 | 1.7% | 14.5 | hub, position 14.5 |
| `/bootcamps/` | 139 | 2.2% | 6.6 | **closed** - 82% anonymised |
| `/events/` | 162 | 1.2% | 9.7 | hub, title already burnt once |

The standing instruction holds: do not re-open one of these unless the named query share
rises above roughly a quarter of impressions, or total impressions grow enough to pull more
queries above Google's anonymisation threshold.

## Update — 13 October 2026, 06:50 BST

Search Console returned, **no new data**. Identical to the 00:47 reading - 126 clicks,
1.85k impressions, every page figure unchanged, still through 10 October. Nothing to act
on under rule 4, and the page-by-page verdict table from the 00:47 entry still stands.

## Update — 13 October 2026, 12:50 BST

Search Console returned, **no new data** - fifth reading on the same window. 126 clicks,
1.85k impressions, every page figure identical, still through 10 October. Google's lag is
holding at three days. Nothing to act on under rule 4.

## Update — 13 October 2026, 18:50 BST

Search Console returned with **new data** - one more day. **129 clicks · 1.88k
impressions**, through 11 October. Movement is small and in the right direction:
`/` 1,005 → 1,013 impressions (77 clicks), `/bootcamps/second-brain-bootcamp/` 110 → 116
and 10 → 11 clicks (CTR 9.1% → 9.5%, position 6.1 → 5.9, still the best page on the site
eight days out from its event), `/bootcamps/oxford-agentic-bootcamp/` 189 → 192 and 6 → 7
clicks (3.2% → 3.6%), `/team/` 200 → 202, Cohort 2 192 → 194.

No rule-4 action. Every page with meaningful impressions was opened and closed on 12-13
October, and nothing in these increments suggests the named query share has moved.

## Update — 15 October 2026, 01:30 BST

New data, two more days. **134 clicks · 1.91k impressions**, through roughly 13 October.
`/` 1,013 → 1,032 (79 clicks), `/guides/` 174 → 181, `/events/` 162 → 168, Cohort 3's event
page 31 → 38. The Second Brain programme page holds at 117 impressions and 9.4%, six days
out from its event.

**`/team/` is diagnosed, and it settles the Oxfordshire question.**

It is the second-biggest page on the site and the fastest mover this week: 202 → **212
impressions, 6 → 9 clicks, 3.0% → 4.2% CTR, position 14.5 → 13.9**. It is also the only page
with real volume the loop had never examined. Raw rows, filtered to that page - 15 named
queries, **75 of 212 impressions visible (35%)**, by far the highest visible share of any
page examined:

| query | clicks | impressions | CTR | position |
|---|---|---|---|---|
| drummond gilbert | 1 | 23 | 4.3% | 7.4 |
| agentic ai companies oxfordshire | 0 | 11 | 0% | 24.0 |
| agentic ai services oxfordshire | 0 | 10 | 0% | 30.2 |
| agentic ai consultants oxfordshire | 0 | 10 | 0% | 39.0 |
| agentic ai oxfordshire | 0 | 5 | 0% | 49.2 |
| best agentic ai providers oxfordshire | 0 | 4 | 0% | 55.5 |
| agentic ai providers oxfordshire | 0 | 2 | 0% | 20.0 |
| agentic ai consultants hertfordshire | 0 | 2 | 0% | 64.5 |
| agentic ai buckinghamshire | 0 | 2 | 0% | 71.0 |
| agentic ai providers hertfordshire | 0 | 1 | 0% | 54.0 |
| agentic ai providers buckinghamshire | 0 | 1 | 0% | 58.0 |
| agentic ai consultants salford | 0 | 1 | 0% | 59.0 |
| oxford agentic ai course | 0 | 1 | 0% | 3.0 |
| agentic ai oxford | 0 | 1 | 0% | 4.0 |
| oxford agentic ai | 0 | 1 | 0% | 6.0 |

**The county-provider cluster is 50 of the 75 visible impressions - two thirds - at positions
20 to 71, with zero clicks between them.** It is not only Oxfordshire: Hertfordshire,
Buckinghamshire and Salford appear too, which is the signature of a query template rather
than local demand. Of the rest, 23 impressions are `drummond gilbert`, a branded personal
search, and three are brand queries.

**No change made, and this is now settled rather than assumed.** The standing decision not
to target the Oxfordshire providers / consultants / services cluster has a measurable cost
of **zero clicks**. The cluster is also not winnable on our terms: a Perplexity probe of
`agentic ai consultants Oxfordshire` returns town-by-town page farms -
`bestaiconsultant.co.uk` with a dedicated page for each of ten Oxfordshire towns,
`how-do-ai.com` with 45 towns across six counties, `voliom.com/uk/county/oxfordshire/`, and a
Bell Integration page that lists three dozen counties in one block of boilerplate. Competing
means building location pages, which is a standing no.

One thing worth not acting on: `drummond gilbert` resolves to `/team/` rather than to the
individual profile page, at position 7.4. That is **consistent with the 9 Oct preference that
the site read as a team rather than one person**, so it is working as intended. Do not chase
it.

## Update — 15 October 2026, 06:50 BST

Search Console returned, **no new data** - identical to the 01:30 reading six hours earlier
(134 clicks, 1.91k impressions, every page figure unchanged, same "last update" timestamp).
Still through roughly 13 October.

No rule-4 action. Every page with meaningful impressions is now opened and closed, `/team/`
included as of last night, and nothing in this reading reopens any of them.

## Update - 15 October 2026, 08:05 BST

**Unavailable from this cloud checkout.** One attempt: no Google credentials in the
environment and no OAuth session, so the Search Analytics API answers HTTP 401, and no
Search Console export newer than the 13 October reading exists in `seo-data/`. Nothing
estimated. The 06:50 reading above stands as the latest data.

## Update — 15 October 2026, 12:50 BST

Search Console returned, **no new data** - third reading today on the same window. 134
clicks, 1.91k impressions, every page figure identical, still through roughly 13 October.
No rule-4 action.

## Update - 15 October 2026, 14:15 BST

**Unavailable from this cloud checkout.** One attempt: no Google credentials in the
environment, `gcloud` reports no credentialed accounts, and the Search Analytics API answers
HTTP 401. No Search Console export newer than the 13 October reading exists in `seo-data/`.
Nothing estimated. The 12:50 reading above stands as the latest data.

## Update - 15 October 2026, 20:08 BST

**Unavailable from this cloud checkout.** One attempt: no Google credentials in the
environment, `gcloud` reports no credentialed accounts, and the Search Analytics API answers
HTTP 401. No Search Console export newer than the 13 October reading exists in `seo-data/`.
Nothing estimated. The 12:50 reading above stands as the latest data.

## Update - 16 October 2026, 01:59 BST

**Unavailable from this cloud checkout.** One attempt: no Google credentials in the
environment, `gcloud` reports no credentialed accounts, and the Search Analytics API answers
HTTP 401. No Search Console export newer than the 13 October reading exists in `seo-data/`.
Nothing estimated. The 12:50 reading on 15 October stands as the latest data, still through
roughly 13 October.

## Update - 17 October 2026, 08:05 BST

**Unavailable from this cloud checkout.** One attempt, as the rules ask: `gcloud` reports
"No credentialed accounts", there is no Google credential anywhere in the environment, and
`seo-data/` contains no CSV or TSV export at all, so nothing newer than the 13 October
reading exists. Nothing estimated. The 12:50 reading on 15 October stands as the latest
data, still through roughly 13 October.

## Update - 23 October 2026, 01:05 BST

**Unavailable from this cloud checkout.** One attempt, as the rules ask: `gcloud` reports
"No credentialed accounts", there is no Google credential anywhere in the environment, and
`seo-data/` holds no CSV or TSV export at all, so nothing newer than the 13 October reading
exists. Nothing estimated. The 12:50 reading on 15 October stands as the latest data, still
through roughly 13 October.

Worth recording against that reading, because this cycle acted on the page it describes:
`/events/` sat at **168 impressions, 1.2% CTR, position 9.7**, and the 13 October verdict
table closed it as "hub, title already burnt once". **This cycle did not re-open it on CTR**,
which that standing instruction fences off until the named query share or the impression
volume moves. It changed the page's **meta description**, which is a different field from the
title, on GEO evidence gathered the same night: the page is titled "AI bootcamp dates in
Oxford" and its description named no date, while the sixteenth consecutive probe watched an
engine answer our own date question off a third party's July listing.

## Update - 30 October 2026, 01:00 GMT

**Unavailable from this cloud checkout.** One attempt, as the rules ask: `gcloud` reports
"No credentialed accounts", there is no Google credential anywhere in the environment, and
`seo-data/` holds no CSV or TSV export at all, so nothing newer than the 13 October reading
exists. Nothing estimated. The 12:50 reading on 15 October stands as the latest data, still
through roughly 13 October.

Worth recording against that reading, because this cycle acted on the page it describes:
`/guides/` sat at **181 impressions, 1.7% CTR, position 14.5** - the third-biggest page on the
site and the lowest CTR of any page with volume - and the 13 October verdict table closed it as
*"hub, position 14.5"*. That is an explanation by position, **not a fence on the snippet** the
way `/events/` ("title already burnt once") and `/bootcamps/oxford-agentic-bootcamp/` ("90%
anonymised") are fenced. This cycle changed the page's **meta description** and left its title
and `h1` alone, on the evidence that a third of the index is about second brains or shipping
software and the snippet named neither.

## Update — 30 October 2026, 05:10 GMT

First reading in a fortnight, and the site has grown. **151 clicks · 2.37k impressions ·
6.4% CTR · average position 13.1**, through roughly 28 October. Against the 15 October
reading (134 / 1.91k): **+17 clicks and +460 impressions**.

Movers worth naming. **`/events/` 168 → 212 impressions, 2 → 6 clicks, CTR 1.2% → 2.8%,
position 9.4 → 8.3** - the page whose title change in September made things worse has
recovered and passed its old level, after the content loop put the cohort dates on it. That
is the first page on this site to recover from a CTR fall, and it did so on a **content**
change rather than a title rewrite. Cohort 3's event page 38 → 68 impressions at position
3.6. The homepage 1,032 → 1,253. `/team/` 212 → 267.

**Two more pages opened and closed.**

`/about/` - 120 impressions, 1 click, **0.8% CTR**, position 11.7. Seven named queries,
19 impressions visible (16%), **zero clicks among them**: 13 are brand (`oxford agentic ai`,
`oxford agentic ai course`, `oxford agentic`, `agentic ai oxford`) which the homepage wins,
and 6 are the county-provider cluster at positions 46 to 96. Excluded cluster plus brand.
No change.

`/guides/` - 229 impressions, 2 clicks, **0.9% CTR**, position 13.1, the lowest CTR on the
site. Nine named queries, 61 impressions visible (27%), zero clicks. **Two thirds of what is
visible is the county-provider cluster** - `agentic ai providers oxfordshire` alone is 17
impressions at position 18.4. The rest is brand. **No change made, and deliberately so: the
content loop rewrote this hub's description at 01:11 today**, so the data above predates
that change and a clean read needs about a week. Two changes at once would make attribution
impossible.

**The county-provider cluster, quantified site-wide for the first time.**

A regex query filter across the whole property, `oxfordshire|hertfordshire|buckinghamshire|
berkshire|salford|wiltshire|gloucestershire`:

| | impressions | clicks | CTR | position |
|---|---|---|---|---|
| County-provider cluster | **177** | **0** | **0%** | **33.9** |
| Whole site | 2,370 | 151 | 6.4% | 13.1 |

So the cluster is **7.5% of all impressions and none of the clicks**, sitting roughly twenty
places below the site average. Backing it out of the headline figures - arithmetic on
Google's rounded aggregates, so approximate - the site reads about **6.9% CTR at position
11.4** rather than 6.4% at 13.1.

Two caveats. The regex covers the counties seen so far, so 177 is a floor. And this cluster
is unusually *visible*: 11 named queries account for all 177 impressions, where most of the
site's query mix is 80-90% anonymised.

**This is now the fourth page where the cluster is the explanation** - `/team/`, `/about/`,
`/bootcamps/` and `/guides/`. It is not page-level noise; it is a standing feature of the
property that depresses both headline numbers. Whether it stays noise or becomes a target
is the consultancy decision, and it is Drummond's.

## Update - 30 October 2026, 08:00 GMT

**Unavailable from this cloud checkout, and for once that is not the whole story.** One
attempt, as the rules ask: `gcloud` reports "No credentialed accounts", there is no Google
credential anywhere in the environment, and `seo-data/` holds no CSV or TSV export at all.
Nothing estimated.

**The 05:10 reading three hours earlier is the freshest data this repo has ever carried into a
cloud cycle** - 151 clicks, 2.37k impressions, through roughly 28 October - and it was read
and used rather than re-derived. Nothing in it reopens a page: `/events/` has recovered,
`/about/` and `/guides/` were opened and closed in that reading, `/guides/` is deliberately
fenced for about a week while the 01:11 description change gets a clean read, and the
county-provider cluster accounts for 7.5% of impressions and none of the clicks. So this cycle
worked rule 5 rather than rule 4, and the change it shipped is structured data on a page the
reading does not mention.

## Update - 30 October 2026, 14:00 GMT

**Unavailable from this cloud checkout.** One attempt, as the rules ask: `gcloud` reports "No
credentialed accounts", there is no Google credential anywhere in the environment, and
`seo-data/` holds no CSV or TSV export at all. Nothing estimated.

**The 05:10 reading this morning stands as the freshest data** - 151 clicks, 2.37k impressions,
6.4% CTR, average position 13.1, through roughly 28 October - and it was read rather than
re-derived. Nothing in it reopens a page: `/events/` has recovered to 212 impressions at
position 8.3, `/about/` and `/guides/` were opened and closed in that reading, `/guides/` stays
fenced for about a week while the 01:11 description change gets a clean read, and the
county-provider cluster is still 7.5% of impressions and none of the clicks. So this cycle
worked rule 5, and the file it changed - `llms.txt` - is not a page Search Console measures at
all, so no page in that reading is touched or re-opened by it.

## Update - 30 October 2026, 20:00 GMT

**Unavailable from this cloud checkout.** One attempt, as the rules ask: `gcloud` reports "No
credentialed accounts", there is no Google credential anywhere in the environment, and
`seo-data/` holds no CSV, TSV or spreadsheet export at all (checked across the whole repo, not
just `seo-data/`). Nothing estimated.

**The 05:10 reading this morning still stands as the freshest data** - 151 clicks, 2.37k
impressions, 6.4% CTR, average position 13.1, through roughly 28 October - and it was read
in full rather than taken from the two later cycles' summaries of it. Agreeing with them:
`/events/` has recovered to 212 impressions at position 8.3, `/about/` and `/guides/` were
opened and closed in that reading, `/guides/` stays fenced for about a week while the 01:11
description change gets a clean read, and the county-provider cluster is still 7.5% of
impressions and none of the clicks. So this cycle worked rule 5.

**One thing in that reading did point at this cycle's change, though it is not a CTR gap.**
`/team/` is the site's **second-highest page by impressions** (267, up from 212 a fortnight
earlier) and the 15 October diagnosis has `drummond gilbert` resolving to `/team/` at position
7.4. The seven `/team/<person>/` profiles under it were found this cycle to be serving meta
descriptions cut mid-word. That is a snippet-quality defect on a cluster with real impressions,
not an impressions-versus-position gap, so it was taken under rule 5 and not dressed up as
rule 4. No page named in the 05:10 reading is re-opened by it.


## Update - 31 October 2026, 02:00 GMT

**Unavailable from this cloud checkout.** One attempt, as the rules ask. A `gcloud` credential
check was refused by this session's own permission policy before it ran, so the usual "No
credentialed accounts" line could not even be produced; separately, a whole-repo search for a
CSV, TSV or spreadsheet export found none, in `seo-data/` or anywhere else. Either way there is
no route to the property from here and nothing was estimated.

**The 30 October 05:10 reading still stands as the freshest data** - 151 clicks, 2.37k
impressions, 6.4% CTR, average position 13.1, through roughly 28 October - and it was read in
full rather than taken from the three later cycles' summaries of it. Nothing in it reopens a
page: `/events/` has recovered to 212 impressions at position 8.3, `/about/` and `/guides/` were
opened and closed in that reading, `/guides/` stays fenced while the 29 Oct description change
gets a clean read, and the county-provider cluster is still 7.5% of impressions and none of the
clicks. So this cycle worked rule 5.

**The pages it changed are not in that reading, deliberately.** `/bootcamps/oxford-agentic-
bootcamp/` and `/bootcamps/agentic-coding-bootcamp/` are not named in the 05:10 figures, and
`/team/` - the cluster the 30 Oct 20:00 cycle changed - was left alone so that change gets a
clean read too. The 30 Oct 20:00 cycle recorded a further candidate on those seven team pages
(the name and brand repeated between the prefix and the bio); it was **not taken**, both because
reversing its own stated preference needs evidence this cycle does not have, and because a second
change to the same seven pages a few hours later would make the first one unreadable.

## Update - 1 November 2026, 02:00 GMT

**Unavailable from this cloud checkout.** One attempt, as the rules ask: `gcloud auth list`
reports "No credentialed accounts", there is no Google credential anywhere in the environment,
and a whole-repo search for a CSV, TSV or spreadsheet export found none, in `seo-data/` or
anywhere else. Nothing estimated.

**The 30 October 05:10 reading still stands as the freshest data** - 151 clicks, 2.37k
impressions, 6.4% CTR, average position 13.1, through roughly 28 October - and it was read in
full rather than taken from the four later cycles' summaries of it. Nothing in it reopens a page:
`/events/` has recovered to 212 impressions at position 8.3, `/about/` and `/guides/` were opened
and closed in that reading, `/guides/` stays fenced while the 29 Oct description change gets a
clean read, and the county-provider cluster is still 7.5% of impressions and none of the clicks.
So this cycle worked rule 5.

**The page it changed is not in that reading, and the change adds no page and moves no copy.**
`/guides/what-is-an-agentic-bootcamp/` is not named in the 05:10 figures; it gains a `FAQPage`
node derived from two question headings it already prints, and its visible text is identical to
the character apart from the "Updated" date. `/team/` and `/guides/` were both left alone so the
30 Oct and 29 Oct changes to them still get a clean read.

## Update - 1 November 2026, 08:00 GMT

**Unavailable from this cloud checkout.** One attempt, as the rules ask: `gcloud auth list`
reports "No credentialed accounts", there is no Google credential anywhere in the environment,
and a whole-repo search for a CSV, TSV or spreadsheet export found none, in `seo-data/` or
anywhere else. Nothing estimated.

**The 30 October 05:10 reading still stands as the freshest data** - 151 clicks, 2.37k
impressions, 6.4% CTR, average position 13.1, through roughly 28 October - and it was read in
full rather than taken from the five later cycles' summaries of it. Nothing in it reopens a page:
`/events/` has recovered to 212 impressions at position 8.3, `/about/` and `/guides/` were opened
and closed in that reading, `/guides/` stays fenced while the 29 Oct description change gets a
clean read, and the county-provider cluster is still 7.5% of impressions and none of the clicks.
So this cycle worked rule 5.

**This cycle changes no page's visible text and no page's metadata, so it cannot disturb any
read in progress.** The fix is in `src/lib/faq.ts`, and its whole effect is three spaces removed
from inside the JSON-LD of two guides. `<main>` is byte-identical on both, no `updatedDate` was
bumped, and neither sitemap moved - so `/team/` (30 Oct), `/guides/` (29 Oct) and the two
programme pages (31 Oct) all keep their clean reads.

## Update - 1 November 2026, 14:00 GMT

**Unavailable from this cloud checkout.** One attempt, as the rules ask: `gcloud auth list`
reports "No credentialed accounts", and a whole-repo search for a CSV, TSV or spreadsheet export
found none, in `seo-data/` or anywhere else. Nothing estimated, nothing inferred.

**The 30 October 05:10 reading still stands as the freshest data** - 151 clicks, 2.37k
impressions, 6.4% CTR, average position 13.1, through roughly 28 October. This cycle worked
rule 5 (no fresh data, highest-value unblocked improvement) and chose a GEO one.

**The page it changed is not named in that reading, and the change adds no page and moves no
copy.** `/guides/agentic-ai-for-finance-teams/` gains a `FAQPage` node derived from the three
question headings it already prints; its visible text is identical to the character apart from
the "Updated" date in the byline. `/team/` (30 Oct), `/guides/` (29 Oct) and the two programme
pages (31 Oct) were all left alone, so their changes keep clean reads. `/events/`, which had
recovered to 212 impressions at position 8.3, is untouched.

## Update - 2 November 2026, 02:00 GMT

**Unavailable from this cloud checkout.** One attempt, as the rules ask: `gcloud auth list`
reports "No credentialed accounts", and a whole-repo search for a CSV, TSV or spreadsheet export
found none, in `seo-data/` or anywhere else. Nothing estimated, nothing inferred.

**The 30 October 05:10 reading still stands as the freshest data** - 151 clicks, 2.37k
impressions, 6.4% CTR, average position 13.1, through roughly 28 October. This cycle worked
rule 5 (no fresh data, highest-value unblocked improvement) and chose a GEO one.

**The page it changed is not named in that reading, and the change moves no copy.**
`/guides/scout-drafter-reviewer-pattern/` gains a `FAQPage` node derived from the three question
`h3`s it already prints; `<main>` is identical character for character apart from the "Updated"
date in the byline. `/team/` (30 Oct), `/guides/` (29 Oct) and the two programme pages (31 Oct)
keep clean reads - `/guides/` moves only in the eyebrow date on one of its twenty-six cards.
`/events/`, which had recovered to 212 impressions at position 8.3, is untouched.

## Update - 5 November 2026, 02:00 GMT

**Unavailable from this cloud checkout, and for the first time the reason has a fix in flight.**
One attempt, as the rules ask. The daily exporter Drummond asked for shipped yesterday
(`scripts/fetch-search-console.mjs`, `.github/workflows/search-console-export.yml`), and
`seo-data/search-console-latest.md` is **not in the tree**, which is the documented
pre-setup state rather than a failure: dispatch run 2 of the export workflow succeeded at
20:56 on 4 November and wrote nothing, because the `GSC_SERVICE_ACCOUNT_KEY` secret does not
exist yet. Checked here as well: `gcloud auth list` reports "No credentialed accounts",
`GSC_SERVICE_ACCOUNT_KEY` is not in the environment, and a whole-repo search found no CSV, TSV
or XLSX export in `seo-data/` or anywhere else. Nothing estimated, nothing inferred.

**So the freshest data is still the 30 October 05:10 reading** - 151 clicks, 2.37k impressions,
6.4% CTR, average position 13.1, through roughly 28 October - and this cycle worked rule 5.

**This cycle changed no page.** `dist` is a clean build of `3796407` with no source edit, so every
read in progress keeps its clean window: `/team/` (30 Oct), `/guides/` (29 Oct), the two programme
pages (31 Oct) and the five guides carrying `faqFromHeadings`, four of which opted in between 1
and 4 November, are all untouched, and `/events/`, recovered to 212 impressions at position 8.3, is untouched. The three
files this cycle commits are records, not pages, and `indexnow-ping --dry-run` over them submits
nothing.

**The three steps that unblock rule 4 are still Drummond's, and they are the highest-value item
on this list.** `STATE.md` task 4 has them: create the service account, add it as a user on the
`sc-domain:oxfordagentic.com` property, put its key in the `GSC_SERVICE_ACCOUNT_KEY` repository
secret. Fifteen consecutive cycles have now recorded this reading as unavailable.

## Update - 6 December 2026, 20:00 GMT - THIS LOG STOPPED BEING THE WHOLE RECORD ON 4 DECEMBER, AND THIS SECTION EXISTS TO MAKE IT ONE AGAIN

**Fresh Search Console data arrived on 4 December 2026 and was written to a file of its own:
`seo-data/2026-12-04-search-console.md`.** Nothing was appended here, so for two days the
entry above this one has read as current - *"the freshest data is still the 30 October 05:10
reading"* and *"fifteen consecutive cycles have now recorded this reading as unavailable"* -
and both sentences are now false. The loop's own standing instruction names **this file** as
the one that holds every reading so far, so a cycle that followed it landed on a log whose
last word was "unavailable" while a complete fresh reading sat two files away.

**The headline figures, so this log is complete.** The per-page table, the complete per-query
table for the rule-4 page and the zero-click table are in that file and are not reproduced
here.

- **28 days, 5 Nov - 2 Dec 2026: 49 clicks, 876 impressions, 5.6% CTR, average position 9.**
- **3 months, 3 Sep - 2 Dec 2026: 159 clicks, 2,690 impressions, 5.9% CTR, average position 8.9.**
- Read through Drummond's logged-in Search Console in a browser-attached session at 16:30,
  not a cloud cycle and not the export. Property `sc-domain:oxfordagentic.com`, search type Web.
- **The first fresh reading since 9 September 2026**, and it fired rule 4 twice before the day
  was out: the 16:30 session worked `/guides/agentic-ai-for-finance-teams/` (55 impressions,
  0 clicks, position 8.5, and 100% of its named demand one worth-it question) and the 20:00
  cycle worked `/guides/scout-drafter-reviewer-pattern/` (the site's largest zero-click query
  at 93 impressions, position 6.8). **Both are spent.** `/events/` carries a standing "leave
  it" at position 13.2, `/bootcamps/` was declined on the precedent that rewriting a hub title
  made CTR worse, and the two largest remaining zero-click queries are barred by backlog 173
  or sit outside the ranking constraint by standing decision.

**The export is still not the source, and task 4 is still the blocker.**
`GSC_SERVICE_ACCOUNT_KEY` remains unset: `search-console-export.yml` ran green again at
14:37 UTC today and wrote nothing, and `seo-data/search-console-latest.md` is still absent
from the tree, which is the documented pre-setup state rather than a failure. A headless
cloud cycle still cannot take a reading of its own.

**The rule this adds, and it is about where a reading goes rather than what one says.** A
reading recorded only in a dated file of its own is invisible to a reader who was told this
file holds them all. So: **a dated file per browser-attached reading is right, and a pointer
here is not optional.** Append the date, the headline totals, which pages rule 4 then worked,
and the filename - and leave the detail where it was written. Recorded as backlog 179.
