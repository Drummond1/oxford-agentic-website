# Guide pipeline - the queue a cycle publishes from

Drummond asked on 7 December 2026 for a new guide roughly every other day, for SEO and
GEO. This file is how that happens without the site filling up with thin pages.

## Why this file exists

`seo-data/geo-citations.md` holds **936 probe rows** (recounted 8 December 2026, 20:00
cycle, by direct count, after that cycle's four rows were appended; 14:00 read 932, 08:00 read 923 and was
five short, 02:00 read 918, and so was the 7 December chain before it).
On **903 of them oxfordagentic.com is not cited at all** - Udemy, Eventbrite, NobleProg, City Lit, lifelong-learning.ox.ac.uk and a
long tail of blogs are. **On 33 it is cited, 31 of those organically, and several at #1.** (33, not 28: the
08:00 cycle found that `YES` in capitals was invisible to a `Yes` match and fixed the *numbered* arm of the
counting expression, but the unnumbered arm still read `(No|Yes)` and hid five more wins - all of them
branded booking queries, four with `oxfordagentic.com/` as the first result. Both arms are fixed in that
file's header as of the 14:00 cycle.) So
more good pages is still a reasonable answer to the first number, which is why this file stands.

> **Corrected 7 December 2026 (13:00 cycle). This paragraph said "probed 355 buyer questions, on
> 354 not cited at all" and both figures were wrong.** They came from the dedupe command in
> `geo-citations.md`, which matched only one of that file's two table shapes and so indexed 351
> rows of the 907 that existed before this cycle - and, because the numbered shape contains **no**
> cited rows at all, it excluded
> **every single probe the site had ever won**. The command is fixed in that file's header. The
> honest shape of the record is not "close to invisible": the site is absent from broad, national,
> generic buyer questions and is frequently **first** on Oxford-anchored, branded and
> guide-topic ones - `what-second-brain-actually-means`, `what-hands-on-ai-training-actually-means`,
> `questions-to-ask-before-booking-ai-training`, `what-is-an-agentic-bootcamp` and
> `after-the-ai-executive-programme` among them.
>
> **This does not cancel anything.** Drummond asked on 7 December for a guide roughly every other
> day and that is his call, not the loop's; what changed is the evidence underneath it, and he
> should see the corrected number before the cadence is judged. The gate below is unchanged: a
> cycle publishes only from a `READY` row.
>
> Recount with the corrected command when you add a cycle's probes, or this paragraph starts
> arguing from a stale count again.

The supply of questions was never the problem. Every cycle probes four new axes and nearly
every one comes back uncited. **The problem is that those axes were written up and then
discarded.** Nothing carried a declined axis forward, so each cycle started again, and the
two reasons it gave for declining were almost always the same two:

1. *"A Q&A here would restate a sentence already on the page"* - the axis is covered.
2. *"would claim facts nobody has confirmed"* - the axis needs material the site does not
   hold, and rule 7 rightly forbids inventing it.

Reason 1 is a correct decline and should stay. **Reason 2 is not a dead end, it is a
shopping list**, and this file is where it goes. An axis that only needs one thing from
Drummond is a guide waiting for an input, not a guide that cannot be written.

## How a cycle uses this file

- **Publishing** - take the topmost candidate with status `READY`. If none is `READY`,
  publish nothing and say so. Never promote a `NEEDS INPUT` candidate by inventing the
  missing material, and never publish to keep the cadence.
- **Topping up** - every cycle that declines a GEO axis for reason 2 adds it here as
  `NEEDS INPUT`, with the one input it would need. A cycle that declines for reason 1 adds
  nothing; it notes the covering page in `geo-citations.md` as now.
- **After publishing** - set the row to `PUBLISHED <date> <slug>` and leave it. This file
  is also the record of what was tried.

The existing-page column is load-bearing. **Check it before writing**: the nearest page is
named for every row, and if it already answers the question, the row is wrong and should be
closed rather than written.

## The input Drummond owes

Most rows need one small thing only he has - something seen in a cohort, on a call, or in
his own work. Not a paragraph: a fact, a number, or one example with its outcome. The
`bootcamp-context-interviewer` agent exists to collect these in batches; a batch of six
answers is roughly two weeks of guides.

---

## Queue

Status: `NEEDS INPUT` · `READY` · `PUBLISHED`.
Nearest page is the closest thing already live, to be checked before writing.

### Cluster A - what the thing can actually do

The site has guides by function (finance, consultants, public sector) and almost none by
**task**, which is how buyers search and how engines answer. Highest-volume cluster.

| ID | Question buyers ask | Nearest existing page | What only Drummond can supply | Status |
|---|---|---|---|---|
| G-01 | Can AI turn the way I do a task into a written procedure my team can follow? **Sharpened 13 Dec 2026 (14:00): the buyer with the most at stake is not tidying a process, he is losing one - "our processes are all in one long-serving employee's head and he retires in the spring". Same input, higher stakes, and a field the engine itself said has no UK small-business answer.** | none - and the vocabulary is absent too: `tacit` counts 0 across `src/`, and the only `retir` hit in the 32 guides is an unrelated sentence about retiring a candidate task | One SOP a cohort attendee built, and what it replaced. **Added 13 Dec: whether anyone has used a day to capture how one person does a job that is written down nowhere, and how far they got by 17:00** | NEEDS INPUT |
| G-02 | Can AI build my monthly board pack from the spreadsheets we already have? | `agentic-ai-for-finance-teams` (verdict only) | Whether anyone has built this on the day, and how far they got | NEEDS INPUT |
| G-03 | Can AI write client proposals and quotes from my own past proposals and pricing? | `agentic-ai-for-consultants` (adjacent) | One real example, and the pricing caveat he would insist on | NEEDS INPUT |
| G-04 | Can AI turn my meeting notes into the follow-up actions my team actually does? | none | His own stack, and the failure mode he has hit | NEEDS INPUT |
| G-05 | How do I keep my CRM updated automatically after client meetings? | none | Whether this has been built in a cohort, and on which CRM | NEEDS INPUT |
| G-06 | Can an AI agent read my supplier contracts and flag the renewal dates? | none | His line on where this must stop short of advice | NEEDS INPUT |
| G-07 | Using AI to write a tender or bid response from past submissions | none | Whether any attendee works this way; else decline the row | NEEDS INPUT |
| G-08 | Building a workflow that onboards a new starter | none | One example, or his own onboarding workflow | NEEDS INPUT |
| G-38 | I re-type the same information into two different systems every week - can an AI agent stop the double entry? **Added 14 Dec 2026 (14:00).** Probed cold and absent. The field is Zapier, Zoho, ClickUp and Activepieces each writing about its own product, plus Sage, TechRadar and syndicated blog filler - **no practitioner account anywhere in it** - and the searcher names a concrete weekly task, so it converts | none, and the whole vocabulary is missing: re-keying *between* two systems appears in none of the 1,018 probed axes, whose task list runs to inbox, invoices, contracts, CRM, meeting notes and prep, SOPs, proposals, board packs, phone, bookings, tender, onboarding, diary, the weekly report, supplier payment, stock, competitor watching, feedback, expenses, rota, returns, complaints, newsletter, social, CVs, handwritten notes and prospects. `agentic-ai-for-finance-teams` is the nearest and is a verdict about a function, not a task | Whether anyone has built a two-system sync on the day, which two systems, and the honest limit - the engine's own best answer is *"check whether your two systems have a native integration first"*, and a guide that cannot say when building beats buying the connector would be worse than the vendor pages it is meant to beat | NEEDS INPUT |

### Cluster B - the life of a workflow after you build it

The site covers building and almost nothing about **after**. This is where the cohort
experience is genuinely differentiating and where no competitor writes from practice.

| ID | Question buyers ask | Nearest existing page | What only Drummond can supply | Status |
|---|---|---|---|---|
| G-09 | How do I hand a workflow I built over to the rest of my team? | none | One handover that worked and one that did not | NEEDS INPUT |
| G-10 | What do I do when the agent I built stops working? | `why-the-code-an-agent-wrote-is-not-live` (different question) | The three failures he has actually watched happen | NEEDS INPUT |
| G-11 | Will my workflow break when the model is upgraded? | none | What happened to his own workflows across model releases | NEEDS INPUT |
| G-12 | What happens to a workflow when the person who built it leaves? **Second phrasing probed 15 Dec 2026 (20:00) and folded in here rather than opened as its own row: maternity leave or long-term sickness, where the builder comes back.** The engine declared the blank in its own words - *"none of these sources address documenting or handing over AI automations"* - over a field owned outright by the HR estate (Brightmine/XpertHR, Sage, BreatheHR, HR Dept, Acas-adjacent guidance). Distinct from the holiday-cover axis closed on 11 Dec, which was a shift-cover question; this one asks who holds a workflow nobody else can run | none | His view, and anything seen in an alumni follow-up | NEEDS INPUT |
| G-13 | Who maintains an agent workflow, and how much work is it? **Sharpened 13 Dec 2026 (02:00): the question buyers ask is not per-workflow upkeep but the portfolio ceiling - "I now look after five and checking them eats a morning a week; how many can one person carry?"** | `how-to-run-an-ai-pilot-that-survives` (overlaps - check first) | An honest hours-per-month figure he will stand behind, **and the second half added 13 Dec: how many workflows he actually runs, and whether any attendee has hit the point where upkeep overtook the saving. One figure without the other cannot answer the question that is being asked** | NEEDS INPUT |
| G-14 | Can I get two agents to hand work to each other? | `scout-drafter-reviewer-pattern` (overlaps - check first) | Whether the day goes this far, and the honest ceiling | NEEDS INPUT |

| G-40 | Everyone in the business now brings me their AI questions - how do I stop being the AI helpdesk? **Added 14 Dec 2026 (20:00).** Probed cold and absent, and the engine **declared the blank in its own words**: *"The search didn't turn up anything aimed squarely at this problem."* The field is MIT Technology Review, the Small Business Commissioner, Sage, DreamHost, Hostinger, Employment Hero, TechRadar and a Wix-sponsored syndication - trade and listicle, no owner, so it is winnable - and the answer it assembled is this site's own method in other people's words: write the standard answers down, give people a template, train the team | none. Deliberately **not** folded into `G-09`: that row is the handover of one workflow that was built, this is a person who has become the workflow. The lone-adopter axes in the citation log ask whether a day is worth it for the only AI user in a company, never what happens *after* that person succeeds | Whether anyone has come to a day already carrying this - being the person everyone asks - and what they built to get out of it. Without one account the page is an opinion piece on a question where the honest answer (write it down so somebody else can run it) is also what we sell, and would read as it | NEEDS INPUT |

### Cluster C - the stack and the money

| ID | Question buyers ask | Nearest existing page | What only Drummond can supply | Status |
|---|---|---|---|---|
| G-15 | We have too many AI tools and nothing is joined up. What should we do? | none | The pattern he sees in the room | NEEDS INPUT |
| G-16 | Should a small business build its own workflow or buy an off-the-shelf tool? | none | His actual decision rule | NEEDS INPUT |
| G-17 | Do I need a paid Claude or ChatGPT subscription to build a business workflow? | none | What attendees are told to arrive with, and the real cost | NEEDS INPUT |
| G-18 | My team all use ChatGPT their own way and nothing is standardised | none | What he recommends, and whether a cohort has fixed it | NEEDS INPUT |
| G-19 | We paid for AI training and nothing changed six months later | `after-the-ai-executive-programme`, `is-your-ai-workflow-saving-time-or-just-effort` (check both) | What he has seen separate the people who kept going | NEEDS INPUT |
| G-31 | We run on Google Workspace, not Microsoft 365. Can I build an agent on Gmail and Google Sheets without coding? | none - and the measurement is the point: across the 58 indexable pages the site names no business software at all (`Google Workspace`, `Gmail`, `Xero`, `QuickBooks`, `HubSpot`, `Outlook`, `Slack`, `Zapier` and `Excel` all return 0; `Microsoft`, `Copilot` and `n8n` appear only on noindex pages) | Which stacks the day actually builds against, and the honest limit. One sentence, and it is a claim about how the day runs rather than a research task | NEEDS INPUT |

| G-39 | Will AI agents win me more client work, or only save me admin time? **Added 14 Dec 2026 (20:00).** Probed cold and absent. Vendor-and-content-farm field with no institutional owner - usecarly, Sage twice, an agentic-AI consultancy's own pages.dev site, consultancy.uk, and Enterprise DNA taking **six of eighteen slots** - and the engine's own conclusion is the honest one and nobody's headline: admin savings are the best-supported benefit, the one business-development case it found saves time on bids rather than showing more wins, and *"capacity gained doesn't create clients by itself"*. The buyer is the new Consultants day's | `is-your-ai-workflow-saving-time-or-just-effort`, which separates time, effort and quality as three "legitimate returns" that are "not interchangeable" - and never names **revenue** as a fourth that has to be shown separately. `billable`, `win work`, `more clients` and `new business` each count **0** across the 32 guides | Whether any attendee has won or kept client work because of something built on a day - and if none has, Drummond's own line on it, because the publishable answer may well be that this day sells back hours and the hours only become money if there is demand waiting for them. That is a claim about our own product and only he can make it. **Second independent probe, 17 Dec 2026 (08:00), from a different buyer and a different question** - *"I have just gone independent as a consultant - is a one day hands-on AI workshop worth it before I have many clients"* - uncited over a winnable field of commercial training providers and a procurement marketplace, where the engine declared the same blank in its own words: *"The search didn't show outcomes data, so I can't say whether it improves your chances of winning work."* Two cycles three days apart have now hit the identical missing input from opposite ends - the established consultant asking whether agents win work, and the new one asking whether the day does. **This row is the single highest-value `NEEDS INPUT` in the file for the January buyer, and one answer unblocks both.** Not opened as its own row: same input, same verdict | NEEDS INPUT |

### Cluster D - whether it is for someone like me

Fit and confidence objections. The site argues the *floor* well (no day assumes you can code) and the
*ceiling* well (the programme pages answer "is this too basic"). What it cannot yet do is say who has
actually been in the room, which is what turns a restatement of the floor into a guide.

| ID | Question buyers ask | Nearest existing page | What only Drummond can supply | Status |
|---|---|---|---|---|
| G-20 | Am I too old to learn to build AI agents - is a hands-on day worth it in my fifties? | `who-should-take-the-seat` (delegation, not fit); programme pages carry the floor | The career-stage spread across five cohorts, and one example of the least technically confident attendee and what they finished by 17:00 | NEEDS INPUT |

### Cluster E - the team buyer, and the workflow's first fortnight

Two rows added 8 December 2026 (08:00 cycle). Both are axes where the answer engine said in its own words
that no source answers the question, and both were declined only because answering them here would need
material the site does not hold. That is reason 2, which this file exists to catch.

| ID | Question buyers ask | Nearest existing page | What only Drummond can supply | Status |
|---|---|---|---|---|
| G-21 | How do I work out what my team already knows about AI before I book training? | `questions-to-ask-before-booking-ai-training` (asks about the provider, not about your own team); `who-should-take-the-seat` (who goes, not what they know) | What he actually asks a company before a group booking, and the honest spread of levels in one real cohort | NEEDS INPUT |
| G-22 | Should I run a new AI workflow alongside the old manual process, and for how long? | `how-to-run-an-ai-pilot-that-survives` (plan for week two, but never says to run both); `how-to-notice-when-an-ai-workflow-is-wrong` (adjacent) | His own rule for how long he runs both, and what he looks at before dropping the manual one | NEEDS INPUT |
| G-23 | Can I try you before I book - is there a taster session, a free intro, or a call with the facilitator? | `questions-to-ask-before-booking-ai-training` (what to ask a provider, never whether you can talk to this one); the contact route published is `hello@oxfordagentic.com` | Whether a prospective attendee can have a conversation before booking, and which published route it goes through | NEEDS INPUT |
| G-26 | Our team is fully remote and never meets. Does it make sense to send several of us to one in-person day in Oxford? | `in-house-ai-day-or-send-people-to-a-cohort` (in-house against open cohort, never a team that has no office); `who-should-take-the-seat` (which one person goes, not several from a team that never meets) | Whether a distributed team has actually sent two or three people to one of these days, what they did with it together afterwards, and whether he would recommend it over an in-house day for a team with no shared room | NEEDS INPUT |

**G-23 added 8 December 2026 (14:00 cycle), and it carries a hard constraint.** The axis is a real blank -
the engine found no general rule and closed by telling the buyer to confirm taster and reschedule terms with
the provider directly - but **`/office-hours/` is a deliberately unlisted voice page and may not be used as
the answer, linked, or referred to.** If the only honest route is the published email address, the row should
be closed rather than written: "email us and ask" is not a guide.

**G-22 is weaker than it was, measured 9 December 2026 (08:00 cycle) and recorded so the next cycle does not
take it on the old reading.** An unrelated probe - whether an agent you built can work alongside an outsourced
bookkeeper - produced, unprompted, *"ask for a parallel run for a month or two, comparing the agent's output
with the bookkeeper's close"*. That is G-22's question answered with a number, in a field (Sage, Intuit, Xero,
IRIS, ICAEW, AccountingWEB) that does not need a page from us. It does not close the row: the field answered
it inside one vertical, for one task, and the input the row actually wants is still his own rule. **But the
bet this row rests on is narrower than it looked on 8 December**, and a cycle promoting it to `READY` has to
beat "a month or two, run both, compare" rather than a blank. Probe it again before writing, in the buyer's
words, as the 9 December 02:00 lesson requires.

**Read the winnability note before writing G-21, G-22 or G-23.** None of those three fields is winnable as it
stands - G-21 is owned by gov.uk, G-22 by automation vendors, and G-23 by universities, FE colleges and
competitors' own marketing - so a page here is a bet on being the thing an engine quotes
rather than on outranking them. Both are worth writing only if the input is specific enough to be the only
concrete answer in the field; a general one restates what gov.uk and IBM already say.


**G-26 added 10 December 2026 (02:00 cycle), and it is the cleanest reason-2 decline this file has taken in a
week.** The engine's own verdict on the axis was *"nothing I found addresses AI workshops or UK logistics"*,
and the eleven sources it did return are the remote-offsite genre written by the collaboration-software
vendors - Atlassian, Miro, Salesforce, RingCentral, Logitech in three locales. So the field is not the
institutional wall and it is not a vendor wall on *this* subject: it is simply empty. **The reason it is not
`READY` is the usual one and it is worth stating exactly**: the honest answer turns on whether this has
happened, and arguing from first principles that an in-person day suits a distributed team would be this
site's own marketing dressed as analysis, which is what every source in that field already is. One answer
from Drummond moves it.

### Cluster F - the workflow that went wrong because the business changed, not the tool

Two rows added 8 December 2026 (20:00 cycle). **`G-24` was the first `READY` row this file ever carried, and
it was closed on 9 December 2026 (02:00 cycle) without a guide being written.** The row and the reason are kept
below, because the sequence is the useful part: a `READY` verdict is a claim about a field, and a field is worth
re-asking once in a buyer's own words before a cycle spends a guide on it. The insight survived and shipped; the
page did not need to exist.

| ID | Question buyers ask | Nearest existing page | What only Drummond can supply | Status |
|---|---|---|---|---|
| G-24 | We changed how we do the process and the AI agent is now wrong. How do you keep a workflow in step with a process that changes? | `how-to-notice-when-an-ai-workflow-is-wrong` - which **now answers it**, under the heading "What if the process changed and the agent did not?" | Nothing | **PUBLISHED 2026-12-09 as a section on `how-to-notice-when-an-ai-workflow-is-wrong`, not as a guide** |
| G-25 | My business software has no API and no export. Can an agent work with it at all, and could I build that on the day? | `agentic-ai-for-business-leaders-where-to-start`; the nearest worked axes are 902 (legacy systems) and 900/901 (will it connect to Xero or HubSpot) - neither answers the no-API case | Whether a person has actually built against a system with no API on one of these days, and what they got working by 17:00. Without that the honest answer is "probably, through a browser agent", which is what the vendors already say | NEEDS INPUT |

**Why `G-24` is `READY`, written out so the cycle that takes it does not have to re-derive it.** Every
durability axis this log has worked - 542, 884, 903 to 913 - explains a workflow going wrong by something
*outside* the business changing: the model, the tool, the source. **The case where nothing outside changed is
not on this site and is not in the field.** The agent is still doing exactly what it was told; the business
changed its own process; the instruction is now the wrong instruction. Two already-published claims answer it
and have never been joined:

1. **The written standard is the thing that goes out of date, not the agent.**
   `where-the-human-goes-in-an-agentic-workflow`'s "At the standard" section already says the standard is
   yours to write and keep current. A process change is a change to the standard.
2. **The canary cannot catch this one, and the same guide says why without saying it.**
   `how-to-notice-when-an-ai-workflow-is-wrong` recommends keeping "one input whose answer you already know"
   and running it through occasionally. Against a changed process that device gives a false all-clear: the
   agent still produces the old right answer, which is now the wrong one. **That is the sentence the field
   does not have**, and it follows from two things this site already publishes rather than from any new fact.

**The field, measured 8 December 2026 (20:00 cycle):** AWS Well-Architected Agentic AI Lens
`AGENTOPS07-BP03`, three arXiv papers, a granted US patent, TechTarget, Fast Company and one freelance
developer's blog. Every one is written for a platform team - change-classification matrices, governed rule
stores, versioned integration contracts. **Not one is written for a person who runs a business**, which is
the gap. Not winnable on authority; winnable on being the only plain-English answer, which is the bet this
file already describes.

**Re-measured 9 December 2026 (02:00 cycle), in a buyer's phrasing rather than ours, and the `READY` verdict
did not survive it.** The same axis asked as *"the way we do the job changed and our AI agent is still following
the old instructions"* returned 18 sources, and two of the 20:00 claims weaken against them. **"Not one is
written for a person who runs a business"** is no longer safe: `automation.com` carries "The procedure changed.
Did AI get the memo?", titled for this question, and a freelance developer's blog carries "How to maintain AI
workflows during system changes". **"Winnable on being the only plain-English answer"** is weaker still,
because the engine did not declare a blank - it returned a confident six-point method and a name for the
failure mode, *drift*. The rest of the field is platform vendors writing about their own products (AWS,
ServiceNow, Salesforce, Microsoft, Augment, Unblocked) and institutional publishers (CIO, the American Bar
Association), which is exactly the shape the standing winnability rule excludes. Conversion was always the
weaker half: the searcher already has an agent running and wants to fix an instruction.

**What survived, and where it went.** The one sentence the field still does not have is the second half above:
**a known-answer canary gives a false all-clear after a process change, because the agent faithfully reproduces
the old right answer.** It did not need a new page. It needed to be on the page that recommends the canary, and
on 9 December it shipped there as a question heading, with that guide's capsule extended to carry it. The
lesson for this file, in one line: **a `READY` row is a hypothesis about a field, and the cheapest test of it is
one re-ask in the buyer's words immediately before writing.**


### Cluster G - booking objections no page here answers

Two rows added 10 December 2026 (20:00 cycle), from two probes that each came back with the engine declaring
in its own words that it could not find an answer. **Both are different in kind from everything above them.**
Clusters A to F are subject-matter questions - what an agent can do, how a workflow survives, who should come.
These two are people who have already decided they want the day and are working out whether they are allowed
to have it. The site answers neither, and the measurement is flat: across all 69 built pages, `alumni` appears
nowhere, and nothing anywhere says whether being in the room for part of the day works.

Neither can be written from this side. Both turn on how this business actually behaves, which is rule 7's
territory, and both are **one sentence** from Drummond rather than a research task.

| ID | Question buyers ask | Nearest existing page | What only Drummond can supply | Status |
|---|---|---|---|---|
| G-27 | I came to a cohort already. Can I come again with a different task, and is there anything for people who have? | `questions-to-ask-before-booking-ai-training` answers transfers (*"to a future cohort at no charge"*) but that is moving a booking, not making a second one; no page mentions attending twice | Whether a past attendee may book another cohort, whether any has, and whether anything is offered to people who have already come. One sentence covers it | NEEDS INPUT |
| G-28 | I cannot be there for the whole day - can I arrive late or leave early? | The three programme pages answer *"What time does the day start and finish?"*; nothing anywhere answers whether part of it works | Whether partial attendance is workable on a day built around building your own thing, and what he would tell someone who asked. A plain no is as publishable as a yes, and more useful than silence | NEEDS INPUT |

**Why `G-28` is worth a row even though the honest answer may be no.** The day runs 09:00-17:00 and the build
sessions are sequential, so "no, and here is why" is a real answer that would stop a buyer either booking
wrongly or walking away unsure. The engine's advice to the buyer was *"contact the organiser before booking"*,
which is a conversation this business is currently obliged to have one email at a time.

### Booking objections, continued - one row added 11 December 2026 (02:00 cycle)

`G-29` belongs with `G-27` and `G-28` in shape - a buyer objection no page answers, one sentence from Drummond
away from being answered - but it differs from both in where the answer should go, and that is written into
the row rather than left for a later cycle to decide. **This one probably is not a guide.** Its field is
universities and councils publishing their own photography policies, so a guide here would be this company
writing a policy page about itself; the honest home is `/privacy/`, which today runs Cookies, Changing your
mind and Getting in touch and says nothing about images, or an event-page FAQ beside the other practical
answers. The row sits here because this file is where an axis waits for the one fact it needs, whatever
surface eventually carries it.

| ID | Question buyers ask | Nearest existing page | What only Drummond can supply | Status |
|---|---|---|---|---|
| G-29 | Will the day be photographed or filmed, and could I end up in your marketing? | None. `filmed` and `filming` appear on 0 built pages and `photograph` on exactly 1 - `/home-photos/`, the noindex reference copy, in its own meta description. 0 of the 58 indexable pages. `/privacy/` covers cookies and contact only, and the site does publish Cohort 1 photography, consent-gated | Whether cohorts are photographed or filmed, who does it, what the images are used for, and how an attendee opts out. One sentence, or three | NEEDS INPUT |

**Why it is worth a row.** The site already publishes photographs of a cohort, so this is not a hypothetical:
a buyer who asks it is asking about something that has demonstrably happened. The engine's own closing advice
on 11 December was *"check the booking terms, the privacy notice, or the photography section of the
provider's website"* - three places a careful buyer looks here and finds nothing. The loop cannot write it:
rule 7 bars inventing a consent practice, and getting a consent claim wrong is worse than silence.

### Booking objections, continued - one row added 11 December 2026 (08:00 cycle)

`G-30` is the second consent-and-practicalities row in two cycles, after `G-29` last night, and like `G-29` it
is probably not a guide: its field is national disability charities and universities publishing their own
event-access guidance, so a page of ours would be a policy page wearing a guide's clothes. The home for the
answer is an event FAQ or the practical block on the programme page, beside the dietary and access line that
already exists. **The loop is barred from writing any of it**: Drummond's standing decision of 13 September
2026 records that step-free access at either venue is not confirmed, and rule 7 bars guessing it. A plain
"we ask about access needs in advance and here is what the room is actually like" is publishable; an
inferred claim about a listed Oxford college building is not.

| ID | Question buyers ask | Nearest existing page | What only Drummond can supply | Status |
|---|---|---|---|---|
| G-30 | Is the venue step-free, and what should I tell you about access before I book? | None that answers it. `wheelchair`, `step-free`, `accessib`, `mobility` and `hearing loop` appear on **0 of the 69 built pages**; `access needs` appears on exactly one, `/bootcamps/oxford-agentic-bootcamp/`, which says needs are asked in advance without saying what the venue offers | What access each venue actually has - step-free entry to the teaching room, lift, accessible toilet on the floor - confirmed with the college rather than assumed, and who an attendee should write to before booking. One sentence per venue | NEEDS INPUT |

**Why it is worth a row.** The booking question a disabled buyer has to ask is the one this site makes them
send an email to answer, and the engine's own advice was to ask the organiser in writing. Every other fit
objection on this site is answered in public - the least technical person in the room, learning slowly,
being in your fifties - and this one is not answered at all.

### Booking objections, continued - one row added 11 December 2026 (14:00 cycle)

`G-32` is the third practicalities row in three cycles, after `G-30` this morning and `G-29` last night, and
it is the cheapest of the three to answer. Its field is hardware vendors and university laptop-requirement
pages, so a guide of ours would be a kit list nobody searches for on our name; the home for the answer is the
*"What should I bring?"* FAQ that already exists on every day's page. The measurement is what makes it worth a
row: this site asks a buyer to bring a laptop on **22 of 68 built pages**, warns on the Agentic day that a
locked-down work laptop needs sorting out beforehand, and then names **no operating system anywhere** -
`macOS`, `Windows`, `Mac` and `operating system` all return 0. The engine could not fill that in either and
told the buyer to go and read the organiser's prerequisites page.

| ID | Question buyers ask | Nearest existing page | What only Drummond can supply | Status |
|---|---|---|---|---|
| G-32 | Do I need a Mac, or will a Windows laptop do? | The Agentic day answers *"What should I bring?"* with *"A laptop, and one real task from your own work"*, and answers *"Can I install software on my work laptop?"* with the locked-down-device warning; neither names a machine | Which machines actually work on the day, and whether anything is needed beyond a browser and the accounts attendees already bring. One sentence in an existing FAQ answer | NEEDS INPUT |

**Why it is worth a row rather than a shrug.** Every other pre-arrival question on this site is answered in
public - what to bring, what to prepare, what to do if your employer's device is locked down - and the first
one a buyer can actually check against the machine on their desk is the one left blank.

### Booking objections, continued - one row added 12 December 2026 (02:00 cycle)

`G-33` is the fourth practicalities row in five cycles, after `G-32` (Mac or Windows), `G-31` (Google
Workspace rather than Microsoft 365) and `G-30`, and of the family it is the one with the hardest dependency
under it. The other three are fit questions a buyer could live without an answer to; this one is a
precondition for the product. A day whose promise is that you build a working workflow in the room needs the
room to be online, and **`wifi`, `wi-fi` and `internet` all count 0 across 970 worked axes and across every
built page**. The engine could not fill it in from the field either: sixteen UK course listings and only City
Lit commits to anything, with *"Computers and internet access will be provided"*. It closed by telling the
buyer to ask the provider whether they supply the connection and a fallback.

| ID | Question buyers ask | Nearest existing page | What only Drummond can supply | Status |
|---|---|---|---|---|
| G-33 | What happens if the wifi goes down? Do I need my own connection to build something on the day? | The Agentic day's *"What should I bring?"* answers *"A laptop, and one real task from your own work"*, and the locked-down-device answer covers the machine, never the connection | Whether the college supplies wifi to attendees, how they get on it, and what the fallback is if it fails. One sentence in an existing FAQ answer, and it is the same sentence for every venue | NEEDS INPUT |

**Worth a row rather than a shrug, for the same reason as `G-32` and more so.** A buyer who tethers to a phone
by habit can answer this for themselves; a buyer on a corporate laptop that will not join a guest network
cannot, and that is the same person the Agentic day already warns about elsewhere. Three rows of this family
now sit behind single sentences Drummond owns.

### Booking objections, continued - one row added 12 December 2026 (14:00 cycle)

`G-34` is the fifth practicalities row in six cycles and it is the only one of them aimed at the person
holding the budget rather than the person attending. Its field is UK training providers' own booking pages -
freevacy, Global Knowledge, Acuity, CII, NTU, QA, LSBU, Wise Owl, Informa, reed.co.uk - and the engine's
verdict on all of them was that **none says whether unnamed seats are allowed**, with several collecting
names at checkout. So the field is not a wall; it is simply silent, and a buyer who wants to put two seats on
a purchase order before deciding who fills them has to write and ask.

| ID | Question buyers ask | Nearest existing page | What only Drummond can supply | Status |
|---|---|---|---|---|
| G-34 | Can I pay for two or three places now and tell you who is coming later? | `questions-to-ask-before-booking-ai-training` covers transfers and substitution, and the Cohort 5 page publishes *"your place transfers to a future cohort at no charge"*; nothing anywhere covers buying a seat before naming its occupant | Whether Luma will sell an unnamed place, how a name gets attached afterwards, and how late it can be done. One sentence, and it is the same sentence for every cohort | NEEDS INPUT |

**Why this one is worth a row even beside six others of its family.** Every other booking objection queued
here is asked by the person who would sit in the room. This is asked by the one who signs the order, and the
group-booking axes already worked in `geo-citations.md` (send two, send three, pay by invoice, purchase
order) all stop short of it. A budget holder who cannot reserve capacity ahead of naming people books later
or not at all.

### Booking objections, continued - two rows added 18 December 2026 (14:00 cycle)

Both come out of the same cycle's probes and both stop at the same line: they are **commercial undertakings,
not content gaps**, and this loop does not make one on Drummond's behalf. That is the rule already written
into `oxford-agentic-bootcamp-for-consultants-cohort-1.md` for the 20 January transfer terms, and these two
are the same class on a different question. Each needs one sentence from him, and the same sentence would
serve every cohort.

| ID | Question buyers ask | Nearest existing page | What only Drummond can supply | Status |
|---|---|---|---|---|
| G-52 | What if I turn up and the day is not worth it - is there a money-back or satisfaction guarantee? | `questions-to-ask-before-booking-ai-training` question 9 (the diary risk, in full) and the three on-sale event pages' "Who is it not for?"; **nothing anywhere answers the quality risk once you are in the room**, and `guarantee`, `money back` and `not worth it` count 0 across 1,087 probed strings | Whether anything at all happens if someone says the day fell short, or whether the honest answer is simply that it does not and the transfer is the only remedy. **"Nothing, and here is why" is a complete answer** and would let question 9 of the checklist carry it | NEEDS INPUT |
| G-53 | Can I pay in instalments or spread the cost of the day? | the invoice answer on all four programme pages and three event pages (*"email hello@oxfordagentic.com and we will arrange it"*); instalments appear nowhere, and `instalment`, `spread the cost` and `pay monthly` all count 0 | Whether Luma or an invoice can take a payment plan at all, and if not, whether the invoice route is the answer to give. One sentence | NEEDS INPUT |
| G-54 | I have booked - what will you send me before the day, and when? | nothing; `questions-to-ask-before-booking-ai-training` holds the only instance of "joining email" on the site and uses it in the opposite direction, to say the running times should come before you book | What this organiser sends between the booking and the day, and how far ahead - joining instructions, venue details, any pre-work, and who to email if nothing has arrived. The field has no standard (QA publishes two weeks; one Reed listing reserves a venue change up to 14 days out), so the answer is only ours to give. Probed 18 Dec 2026 (20:00), uncited across 19 results | NEEDS INPUT |
| G-55 | Do these days only run in Oxford, and would you run one at our office? | `in-house-ai-day-or-send-people-to-a-cohort` argues the choice in general and names neither | Two sentences: whether the public days are Oxford-only, and whether a private day at a buyer's own site is on offer at all. Nine cohorts have all run in Oxford, which is a fact about the past and not a statement about supply, and the loop may not turn one into the other. The field answers both as routine - NobleProg lists the same course city by city with on-site delivery. Probed 18 Dec 2026 (20:00), uncited across 18 results | NEEDS INPUT |
| G-56 | I want an app built and I cannot write code - should I learn to build it myself with AI, or pay a developer? **Added 19 Dec 2026 (02:00).** Probed cold and absent, and the engine conceded the blank in its own words: it found "nothing that directly compares learning it yourself with hiring a developer". The field is **Eventbrite in seven of seventeen slots** selling its own one-day vibe-coding listings, plus Learning Tree, Stanford UIT, Coursera, Codecademy and three Luma listings - all of them providers selling the learn-it-yourself side and none of them weighing the other. The buyer converts: he is the Coding day's buyer, deciding between a day and a contractor | `what-you-can-build-in-one-day-with-ai` says what a day produces and `why-the-code-an-agent-wrote-is-not-live` says why it is not yet live, but neither answers the comparison, and `vibe cod`, `hire a developer` and `outsourc` count 0, 1 and 2 across the 1,091 probed strings | Where the line actually falls: what a non-developer's build is fit for, what it is not fit for, and the point at which it has to be handed to someone who writes code. Without that the guide is a provider arguing for its own side, which is exactly what the seventeen results already are. One answer, and it is a claim about what the day's output can carry |  NEEDS INPUT |
| G-57 | I already use AI every day - what happens if I finish the task I brought before the end of the day? **Added 19 Dec 2026 (08:00).** Probed cold and absent, and the engine conceded the blank in its own words: *"none of the results addresses what happens to someone who finishes early"*, then told the buyer to *"ask the organizer before the workshop"* - the third time in three days a probe has ended in that instruction, and the two before it each became an on-site answer. The field is Maven, BrainStation, Cornell, Stanford UIT, Curtin and NYU, every one of them describing its own day's shape and none of them saying what a fast builder does with the spare hours. The buyer converts and is the one this line most wants: the person who already uses AI daily and is asking whether the day has a ceiling | the agenda on every Agentic event page runs to a showcase, and the new ceiling answer added this cycle says what the day adds - but neither says what happens *in the room* once your workflow is running; `finish early`, `stretch` and `second task` all count 0 across the 1,100 probed strings and 0 across `src/` | What a fast builder actually does between getting the first workflow running and the showcase - a second task, hardening the first, or facilitator time - and whether that has happened in a cohort. One sentence, and it is a claim about how the room runs, which the loop cannot make | NEEDS INPUT |

| G-58 | We are a small museum or visitor attraction - would a one-day hands-on AI agent day actually suit a team like ours? **Added 19 Dec 2026 (14:00).** Probed cold and absent, and the engine conceded the blank in its own words: *"I found no clear match for a one-day, in-person, hands-on AI agent course aimed at small UK heritage teams"*. The two sector-specific things it did find have both already run - an NE-MO study day in October 2024 and The Audience Agency's 2025 workshops - and the live alternatives are a general CityLit day, a Dutch academy and two consultancies offering bespoke work. So the field has no owner, which is rare. Heritage is also a sector Oxford has more of than almost anywhere | none, and the vocabulary is absent too: `museum` appears on this site only as the Second Brain Bootcamp's **venue**, the Pitt Rivers, and `heritage`, `visitor attraction`, `collection` and `curator` count 0 across `src/`. `museum` and `tourism` both count 0 across the 1,104 probed strings | Whether anyone from a museum, gallery, trust or visitor attraction has taken a seat on any of the six days that have run, and what they built. A venue booking is not an attendee fact, and without one the guide would be this site asserting a sector fit it has never tested | NEEDS INPUT |
| G-59 | We are a small architecture or design practice - would a one-day hands-on AI agent day suit a team like ours? **Added 19 Dec 2026 (20:00).** Probed cold and absent over 18 results, and the engine declared the blank in its own words: *"I didn't find any course aimed specifically at architecture or design practices"*. The field is **providers listing their own general day** - BrainStation in five slots, two Luma pages, two Meetups, CityLit, General Assembly, Jellyfish, Informa, AMA, ATD, an AWS workshop and Eventbrite - with **no institutional publisher and no platform vendor arguing its own product**, so it passes the winnability gate that the same cycle's farm probe fails outright. The buyer converts and is already a published audience: the 20 January day sells to people who run their own practice or a small team | none, and the vocabulary is absent too: `design practice` counts 0 across the 1,104 probed strings and the single `architect` hit in that index is a *technical co-founder*, not a practice. Across `src/` the word appears twice and in neither sense | Whether anyone from an architecture, design, engineering or surveying practice has taken a seat on any of the days that have run, and what they built. Same input as `G-58` and as every other sector row in this file, which is the thing worth saying: **these rows do not need one answer each, they need one list** - which kinds of business have actually been in the room. One answer would unblock a dozen rows and stop this file growing a new one every time a vertical is probed. **Widened 20 Dec 2026 (02:00):** the trade-association and membership-body vertical probed that cycle came back blank over 18 results and needs this identical list, so it was **folded in here rather than filed as `G-60`** - the first time this file has declined to grow for the reason the row itself gives. Its one field-specific finding is worth carrying: **CIM and ATD are themselves membership bodies selling their own AI-agent course to their own members**, so for that buyer the trade body is also the competitor | NEEDS INPUT |
| G-60 | We exhibit at trade shows and come home with a list of leads nobody works - can I build an AI agent that does the follow-up? **Added 20 Dec 2026 (02:00).** Probed cold and absent over 18 results, and **the weakest field this log has recorded**: eleven of eighteen slots are one `dev.to` author's near-identical posts on the same 24-hour-follow-up idea, with `enterprisedna.co` twice on its own agent examples and single slots for tofuhq, blinq.me and a skool.com Make.com thread. No institutional publisher and no major platform vendor on its own product, so it clears the winnability gate more easily than any sector row in this file. The buyer converts as directly as this line gets: one repeated task, a clear trigger, and a list sitting in a drawer - the exact shape `how-to-choose-your-first-agentic-task` tells a reader to bring | none; `agentic-ai-for-consultants` is adjacent on the follow-up half only, and the vocabulary is absent across 1,108 probed strings - `trade show` 0, `exhibition` 0, `lead capture` 0, `business card` 0 | Whether a show- or event-follow-up workflow has ever been built in the room, by whom, and what it actually did by 17:00. **One fence, not an input:** the engine's own answer reached for PECR and the UK GDPR soft opt-in, and rule 7 bars this site from stating marketing-consent law - any guide here answers the *workflow* question and sends the reader elsewhere for the *consent* one | NEEDS INPUT |
| G-61 | Can I use an AI coding agent on software my business already runs, rather than building something new? **Added 20 Dec 2026 (07:58).** Probed cold and absent over 18 results, and **the most winnable field this file holds on the Coding line**: not one institutional publisher and not one platform vendor on its own product. It is other small providers running our format - `eventbrite.co.uk` four times (London, 2.5 to 3.5 hours), `nobleprog.co.uk` three times, `maven.com` and `every.to` twice each, a full day in person in London on `luma.com`, a one-day Clerkenwell workshop for non-engineers, plus O'Reilly, Reed, ONLC and a US university. The engine conceded the specific half is unanswered by **anyone**: *"the listings I found don't say"* whether the exercises use an existing codebase or only new projects, and it advised the buyer to ask each provider. The buyer converts as directly as this line gets - he is choosing a one-day in-person Claude Code course for non-developers, which is what 4 March sells | none, and the page says the opposite: the Coding programme's published promise is *"a website you built"*, authored from Luma and fenced under DRU-13 so nothing beyond it may be claimed. `extend` counts 0 across the 1,117 probed strings and the single `legacy` hit asks whether an agent can **work with** systems a company already runs, never whether a non-developer may **change** them | One sentence from Drummond: may an attendee bring software the business already runs and work on that instead of a new build, and if so with what limits? **This is not the sector-list input `G-58`, `G-59` and `G-60` share** - it is a fact about what the day permits, which only he can settle, and it is the cheapest input in this file. If the answer is no, that is just as useful: it closes the axis and the Coding page can say so, the way its sibling answers *"Who is it not for?"* | NEEDS INPUT |
| G-62 | We have an inspection or audit coming - can an AI agent pull together the evidence against the framework and tell us where the gaps are? **Added 20 Dec 2026 (14:00).** Probed cold and absent over 9 results, and the field splits the two gates in a way no other row in this file does. **Winnable:** no trade publisher and no institutional owner, and **five of the nine slots are arXiv papers** that answer nobody's booking question; the only commercial pages are two platforms selling audit-prep templates (`mycareaudit.co.uk` with Ofsted SCCIF and CQC frameworks, `leadingai.co.uk` with the Ofsted EIF and the CQC single assessment framework), plus one secure-coding blog and a logging standard. **Converts:** the buyer is a practice manager, school business manager or care-provider lead with a dated inspection in front of them, and that is the same person our own `whoFor` names - *"senior NHS, university and public-sector staff"*. Distinct from the certification axis closed on 18 December, which asks whether letting an agent touch company data **breaks** a certificate a business already holds; this asks whether an agent helps **earn** the next one | none, and the vocabulary is absent: `inspection`, `ofsted` and `cqc` all count 0 across the 1,117 probed strings, and `agentic-ai-for-consultants` is adjacent on the evidence-assembly half only. The nearest worked tasks are staff health-and-safety certificates, the insurer's annual paperwork and vetting a supplier, and none of the three is preparing for an inspector | Whether anyone has built an evidence-gathering workflow against an inspection or certification framework on one of these days, which framework, and what they had working by 17:00. **The fence matters as much as the input, and it is the engine's own close:** *"the inspector or certification body still decides what counts"*, and it found no source on how Ofsted, CQC or UK certification bodies treat agent-generated evidence. So a guide here answers the *workflow* question - assemble, map, flag the gaps, human signs off - and must say nothing about what any regime accepts. Without one account in the room, the page is an opinion on a regime this site holds no facts about | NEEDS INPUT |

**Why the second one is worth a row rather than a shrug.** The field answers **yes as a matter of course**:
the probe came back with Reed in four slots offering 0% third-party credit on course purchases, The
Knowledge Academy splitting the question by who is booking, and two more providers with their own plans.
This site publishes exactly one payment route. That is a defensible position and may well be the right one -
but it is currently unstated rather than decided, and a buyer comparing booking pages reads silence as "no".

### Cluster H - the direction nobody in the field writes

One row added 12 December 2026 (14:00 cycle). **`G-35` is not a `READY` guide row and must not be read as
one.** It is recorded here because this file is where an axis waits, and because the thing it is waiting for
is a cycle with its section budget unspent rather than a fact from Drummond.

| ID | Question buyers ask | Nearest existing page | What it needs | Status |
|---|---|---|---|---|
| G-35 | I want to switch this AI workflow off and go back to doing the job by hand. How, and what if nobody remembers how any more? | `where-the-human-goes-in-an-agentic-workflow` (the written standard, and the reversibility sort as its first rule) and `scout-drafter-reviewer-pattern` (the dependency threshold - **not** the parallel run, see the closure note) | Nothing further. Closed, not deferred | **CLOSED 2026-12-13 (20:00) - field filled in, and the row's reading of this site was half wrong** |

**The measurement, 12 December 2026 (14:00 cycle).** The engine declared the blank in its own words -
*"The search didn't turn up a step-by-step guide for shutting down an AI workflow and reverting to manual
work... the general advice below is mine, not sourced"* - and **all eighteen sources run the opposite way**:
ServiceNow (five locales), metacto's migration playbook, verytechnology's roadmap (three), ClickUp, Tallyfy
(three), Wrike, Master of Code, an Azure sample, Manifestly, an Obsidian forum thread. Manual to AI, every
one. Nobody selling automation publishes the reverse, which is why the field is empty rather than walled.

**Why it is probably a section and not a guide.** Conversion is the weak half, as it is for every durability
axis in this log: the searcher already has a workflow and wants to stop using it, not to book a day. The
answer is also short, and it follows from two things this site already publishes - the written standard is
what lets you go back, and the parallel run is how you come back across - rather than from any new fact.
That is exactly the `G-24` shape, which shipped as a heading on the page that owned the device it broke.

**The one instruction the `G-24` closure earned, repeated here because it is the whole lesson of this
file.** A verdict about a field is a hypothesis, and the cheapest test of it is one re-ask in the buyer's own
words immediately before writing. Do that first. If the field has filled in, close the row.

**Closed 13 December 2026 (20:00 cycle), by doing exactly that, and it is the first row this file has closed
on its own instruction rather than on a decline.** The cycle had its section budget free, which is the only
thing the row was waiting for, so it re-asked both halves separately before writing a word. Full readings are
in `seo-data/geo-citations.md` under that date. Two reasons, either of which would be enough.

1. **The field has filled in.** The 12 December verdict was that *"all eighteen sources run the opposite way...
   Nobody selling automation publishes the reverse, which is why the field is empty rather than walled."*
   Four of nine results now run that way: an exit plan written *before* you automate, a case for stoppable
   automation, a governance piece whose subtitle names rollback playbooks, and one on automated processes
   decaying back into manual ones. The engine built a competent six-step answer from them, and **two of its
   six steps are the two things this site was going to say** - work from the written manual steps, and run
   the manual process on a sample before you switch back. On the deskilling half, `accelate.ai` answers the
   question with more operational detail than a section here would have carried. The absence the row was held
   on has gone. The field is still not walled, so this is not a winnability close.
2. **The row's reading of this site's own pages was half wrong, and that is the transferable part.** It was
   held on the premise that *"both halves are already published and have never been joined"*. They are not.
   The written standard and the dependency threshold are published. **The parallel run is not published
   anywhere on this site** - in `scout-drafter-reviewer-pattern`, `parallel`, `alongside`, `by hand` and
   `manual` all count 0, and no section describes running the old way next to the new one. That is `G-22`'s
   subject, which is `NEEDS INPUT` precisely because nothing here says to run both. So the section always
   needed Drummond's input after all: his own rule for how long he runs both. It was never the no-input row
   it was filed as.

**The instruction this closure adds, for every row in this file.** A row held on a reading of this site's own
pages needs that reading re-checked against the pages, not only its field re-asked. Both halves of `G-35`'s
premise were claims, one about the field and one about `src/`, and **both were wrong by the time anyone
acted on them.**

---

### Cluster I - the hire or the workflow

One row added 13 December 2026 (08:00 cycle). **`G-36` is the first row in this file where the buyer is
not choosing between training providers or between tools, but between a workflow and a person on the
payroll.** It is `NEEDS INPUT` for a reason the 02:00 cycle had already found this morning, from the
other direction.

| ID | Question buyers ask | Nearest existing page | What only Drummond can supply | Status |
|---|---|---|---|---|
| G-36 | Should I hire a junior administrator or build an AI workflow instead? | `is-your-ai-workflow-saving-time-or-just-effort` (measures a workflow against the manual job, never against a salary) and `how-to-choose-your-first-agentic-task` (which task, never whether to hire instead) | The same upkeep figure `G-13` asks for. The engine's own closing advice is *"price both options over 12 months, including setup, subscriptions, maintenance and employer on-costs"*, and this site holds no honest number for the maintenance line | NEEDS INPUT |

**Why it is queued and not written.** The gates split, which is unusual here. **Conversion is the
strongest of any row in this file**: the searcher is deciding where real money goes this quarter, and one
of the two options is a day that teaches the other. **Winnability is good too** - the field is not an
institutional wall but sellers on both sides, Employment Hero across six pages, Michael Page, Upwork and
onlinejobs.ph arguing for the hire, one UK automation agency arguing against it with a £41,000
first-year cost the engine itself flagged as a sales pitch. What fails is rule 7. The question is
arithmetic, the arithmetic needs a maintenance figure, and inventing one to beat a field that invented
theirs is the thing this loop does not do.

**It shares its input with `G-13`, and that is the finding.** `G-13` was sharpened at 02:00 today to ask
the portfolio ceiling - how many workflows one person can carry - because a buyer asked it from the
inside. This row asks the same unknown from the outside, before anything is built. **One figure from
Drummond unblocks two rows**, which makes it the highest-value input named anywhere in this file.

---

### Cluster J - the supplier you already pay

One row added 13 December 2026 (14:00 cycle). **`G-37` is `G-36` with the money already leaving the
business every month.** `G-36` asks whether to hire instead of building; this one asks whether to stop
paying an outside supplier who does the work today. It is the third row to stop at the same missing
figure.

| ID | Question buyers ask | Nearest existing page | What only Drummond can supply | Status |
|---|---|---|---|---|
| G-37 | Should we stop paying our marketing agency (or any outsourced retainer) and build the AI workflows in house? | `in-house-ai-day-or-send-people-to-a-cohort` (in-house training against an open cohort, never in-house *work* against a supplier) and `is-your-ai-workflow-saving-time-or-just-effort` (measures a workflow against the manual job, never against an invoice) | The same upkeep figure `G-13` and `G-36` ask for, and the honest ceiling: which parts of a retainer a workflow built in a day can actually take over, and which it cannot | NEEDS INPUT |

**Why it is queued and not written.** Winnability is fine - the field is sellers on both sides, four
pages from one marketing consultant, two from an SEO agency, JDR Group and BM Magazine arguing for
agencies, and an AI agency arguing against them - with no institutional wall anywhere. Conversion is
strong, because the buyer is moving a four- or five-figure annual spend and one of the two options is a
day that teaches the other. What fails is rule 7, and on the same line as `G-36`: the engine's own bottom
line was *"check your actual retainer cost, then ask whether someone internal can own and maintain the
workflows"*, and this site publishes no honest upkeep figure to set against a retainer. `retainer`
counts 0 across `src/`.

**Three rows, one figure.** `G-13` asks how many workflows one person can carry, `G-36` asks whether to
build instead of hiring, and `G-37` asks whether to build instead of buying. All three stop at an
hours-per-month number Drummond can give in one sentence and nobody here may invent.

---

### Cluster K - where the thing you built actually lives, and whether it sounds like you

Two rows added 15 December 2026 (02:00 cycle). They come from opposite ends of the same day: `G-41`
is the attendee on the train home wondering whether the workflow is still running, and `G-42` is the
one whose clients can tell which emails it wrote.

| ID | Question buyers ask | Nearest existing page | What only Drummond can supply | Status |
|---|---|---|---|---|
| G-41 | Does the workflow I built keep running when my laptop is shut - where does an AI automation actually run? | none. `schedule` appears in five guides and not one says *where*; `cloud`, `server` and `overnight` count 0 across the 32 guides in this sense | What attendees' workflows actually run on after they leave the room, and what he tells someone whose first build only runs while their own machine is awake | NEEDS INPUT |
| G-42 | Our clients can tell which emails the AI wrote - how do I stop the output reading as generic? | none directly. The Consultants programme page sells *"a voice skill that writes like you"*, so the claim is published and the method is not | How that voice skill is actually built on the day - what goes into it, how many of his own pieces it takes, and what stopped the output sounding generic | NEEDS INPUT |

**Why `G-41` is queued and not written.** Both gates pass. Winnability: the field is vendor
documentation (Cursor, Warp, Cloudflare), one content farm in three copies and four `dev.to` posts,
with no institutional owner anywhere, and the engine declared a blank for the no-code small-business
framing in its own words. Conversion is as direct as it gets - this is the buyer asking whether the
thing this site promises they will leave with is still working on Tuesday. What fails is rule 7: the
honest answer is specific to what was built, and this site has never published what attendees' builds
run on. One paragraph from Drummond closes it.

**Why `G-42` is queued and not written.** Winnability is fine - marketing blogs, one public-radio
piece syndicated four ways, and tool vendors - and the engine's assembled answer is this site's own
method in other people's words: feed it your own writing, use real specifics, keep a written standard
and read it before it goes. What fails is that the site already *sells* the answer on the Consultants
page and has published no account of it, and a guide written without one would be a claim rather than
a method.

---

### Cluster L - the hours you got back, and whose account the thing runs under

Two rows added 15 December 2026 (08:00 cycle). `G-43` is the same attendee as `G-41`, asked from the
other side: six hours ago the question was *where* the workflow runs, and this one is *whose account*
it runs under. `G-44` is the owner a month later, looking for the time the automation was supposed to
have given back.

| ID | Question buyers ask | Nearest existing page | What only Drummond can supply | Status |
|---|---|---|---|---|
| G-43 | The workflow I built runs on my own AI account and only I have the login - how do I move it onto a company account? | none. The nearest is `G-41`, which asks where an automation runs rather than who owns it; `personal account` and `company account` count 0 across the 1,027 probe strings and 0 across the 32 guides | The same paragraph `G-43` and `G-41` both want: what a build is actually standing on when it leaves the room, whose account and subscription it uses, and what he tells someone whose employer later wants it moved | NEEDS INPUT |
| G-44 | The automation saved me hours a week and the time just filled up - how do I actually keep what it saved? | `is-your-ai-workflow-saving-time-or-just-effort` measures whether a saving is real, and since 12 December says what to do when the measurement comes back small. It never asks what happens to the hours once they are real | What attendees did with the time. This is backlog 22 in another costume: without one account of an hour actually banked, the page is an opinion piece arguing for its own product | NEEDS INPUT |

---

### Cluster M - the brief itself

One row added 15 December 2026 (20:00 cycle). `G-45` is the one gap in this site's corpus that its own
pages point at twice and never fill.

**A second axis was written into this cluster in the same cycle and taken out again before the commit,
which is worth a line because the check that removed it is the one this file's own instruction asks
for.** The axis was *"I tried to build this with ChatGPT myself and gave up - would a day in a room get me
further?"*, and the first reading was that the three format guides argue to someone who has not tried yet.
Reading the pages rather than the probe overturned it: `stuck` appears in **nine** of the 32 guides, and
three of them answer this buyer in as many words - *"the likeliest thing to stop you is getting stuck alone
at your desk"* and *"the first stuck moment at their own desk, with no one to unstick them"*, with
`ai-bootcamp-vs-course-vs-exec-education` naming *"the point where you would otherwise give up"*. That is
reason 1, so it is closed in the table at the end of this file and never re-pitched.

| ID | Question buyers ask | Nearest existing page | What only Drummond can supply | Status |
|---|---|---|---|---|
| G-45 | How do I write the brief an AI agent works from, so it does the job the way I would? | none, and the shape of the absence is the argument: `how-to-notice-when-an-ai-workflow-is-wrong` says **"Write the standard down before you build"** and `why-the-code-an-agent-wrote-is-not-live` says **"Write the brief before the code"**, so this site issues the instruction twice and nowhere says what goes in it. Distinct from `G-42`, which is the voice an agent writes in rather than the standard it works to | What he watches people get wrong writing their first one in the room - the judgement they leave out because they make it without noticing. The field's template lists are already written; an account of where a first brief fails is not | NEEDS INPUT |

| G-46 | Can I bring a workflow I have already built and have someone experienced look at it with me? **Added 16 Dec 2026 (14:00).** Probed cold and absent, and the engine declared the blank in its own words - *“I didn't find a UK one-day course that explicitly offers to review and improve a workflow you've already built”* - over a listings field with no institutional owner: BrainStation, Cambridge, Sheffield, three Luma pages, three Meetups, three TicketTailor listings, Eventbrite, UCL, Curtin. It closed by telling the buyer to **contact the provider and ask**, which is a searcher one sentence short of a booking enquiry | none, and the shape of the absence is the argument: every format page and FAQ on this site assumes you arrive with a task and leave with a workflow. `can-i-bring-my-own-work`-shaped answers run through the programme pages and `how-to-choose-your-first-agentic-task`, and not one addresses the buyer who already built something and wants it looked at | Whether someone may bring a workflow they have already built, what the day actually does with it, and whether anyone has done it. This is a fact about how our own day runs and nobody but Drummond can state it. If the answer is no, the row closes and the honest line belongs in an FAQ instead | NEEDS INPUT |
| G-47 | Can an AI agent draft our staff appraisals and performance reviews? **Added 16 Dec 2026 (14:00).** Probed cold and absent. Software directories and HR platforms writing about their own products - G2 and learn.g2 in four slots, GetApp in three, ClickUp, Autonoly, Indeed, Employment Hero, Paychex - with no institutional publisher, so it is winnable, and the engine's synthesis is this site's own shape in other people's words: the agent gathers evidence and drafts, the manager decides, and the data protection question comes first | none. `appraisal`, `performance review` and `one-to-one` count 0 across the 32 guides; the nearest is the CV-screening axis in the citation log, which is hiring rather than managing | Whether anyone has built a people-management workflow on one of these days, and the honest limit on employee data - the answer turns on material about named staff, which is the one category this site tells people to leave out | NEEDS INPUT |
| G-48 | Can an AI agent keep me up to date with the rules and trade news that affect my industry each week? **Added 16 Dec 2026 (14:00).** Probed cold and absent, and the field splits in two. The *content* half is owned outright by the law-firm estate publishing its own round-ups - Osborne Clarke in four slots, Walker Morris in four, Simmons & Simmons, Taylor Wessing, Burges Salmon, Moore Barlow, LexisNexis, SCL - and the engine answered that half well. The *build* half is a declared blank: it said the search *“answered the what to monitor part well, but not the how to build it without code part”*, then designed a no-code workflow itself, unsourced | `agentic-ai-for-finance-teams` and `how-to-choose-your-first-agentic-task` (adjacent: which work suits an agent), and the competitor-watching axis in the citation log, which watches someone else's website rather than a regulator's | Whether anyone has built a monitoring workflow on a day, and the caveat that decides the row, exactly as `G-38`'s does: the round-ups already exist and are free, so a page that cannot say when building beats subscribing would be worse than the law firms' own pages | NEEDS INPUT |
| G-49 | Can I bring a personal project or my side business, rather than my employer's work? **Added 17 Dec 2026 (02:00).** Probed cold and absent, and it is the only one of that cycle's five axes whose field has no owner at all: Eventbrite in seven slots, Meetup in four, UCL in four, two Luma pages, Brinsbury, General Assembly - listings, not publishers. The engine declared the blank in its own words - *“The search didn't turn up anything about your specific situation”* - and then advised the buyer to **confirm with the provider**, the same closing move that put `G-46` in this file | none. `side project`, `side business` and `personal project` count **0** across `src/`. Every statement of what to bring points at employment or at a business you run - the Agentic day's *“one real task from your own work”*, the Consultants day's *“your real business - the accounts, tasks and material you work with”* - and `how-to-choose-your-first-agentic-task` chooses between pieces of work without ever asking whose work it is. The adjacent worked axis is the no-task buyer (73), who has no candidate at all; this buyer has one and is unsure it counts | Whether a side business, a personal project or voluntary work counts as the real task, and whether an employer-funded seat changes the answer. That is a fact about how he runs the day and how he would want a sponsor's seat used, and nobody else can state it. One sentence. If the answer is yes it belongs in the existing “What should I bring?” answers rather than in a guide; if it is no, the honest line belongs there too | NEEDS INPUT |
| G-50 | My AI agent deleted a file, or overwrote something it should not have. How do I stop a workflow doing damage I cannot undo? **Added 17 Dec 2026 (20:00).** Probed cold and absent over a field with **no institutional publisher and no platform vendor owning it**: TechRadar five times, dev.to four, two Cursor forum threads, Backblaze, MindStudio, arXiv, The New Stack, scworld, community.sap.com. Winnable on this file's own test. The catch is that **every incident in it is a coding agent on a developer's machine** - 48,000 files, a production database, a 37GB drive - and the buyer asking it has no repository and no production database | **Half of it is already published, which is why this row is narrow.** `where-the-human-goes-in-an-agentic-workflow` puts the checkpoint before anything irreversible and `why-the-code-an-agent-wrote-is-not-live` is the undo button for code. The missing half is for the person with neither: the backup the agent cannot reach, one folder rather than the whole drive, and the run that lists what it would change before it changes it. `irreversible`, `delete`, `overwrite` and `backup` count **0** across the 1,074 probe strings in this sense | Whether anything destructive has actually happened on one of these days or in an alumni follow-up, and what he tells someone before they connect an agent to their own files for the first time. Without that the page restates Backblaze's blog in our voice, and it would be a safety page with no safety experience behind it - the one shape worth less than silence | NEEDS INPUT |
| G-51 | Can an AI agent read a tender or framework opportunity and tell me whether it is worth bidding for? **Added 18 Dec 2026 (08:00).** Probed cold and absent over a field this file's own test calls winnable - Apify templates, two dev.to posts, four LinkedIn profiles, an Upwork gig, G2, the AWS marketplace, an agent directory, Enterprise DNA - with **no institutional publisher and no platform vendor arguing its own product**. The buyer is the Consultants line's: a small practice that bids for work and loses days reading tenders it was never going to win | the parts are published and the whole is not. `how-to-choose-your-first-agentic-task` picks the task, `scout-drafter-reviewer-pattern` gives the shape, `how-to-notice-when-an-ai-workflow-is-wrong` gives the check - but `tender`, `bid`, `framework` and `procurement` count **0** across the 32 guides, and 844 in the citation log writes the *response* rather than qualifying the *opportunity* | Whether anyone has built a bid-triage step on one of these days, and the honest line on the portal: the field's first move is a paid subscription to Find a Tender or a reseller, which is a purchase rather than a build, so a guide that cannot say where the build actually starts would be selling a day for someone else's product. One answer, and it is a claim about how the day runs | NEEDS INPUT |

**Why `G-45` is queued and not written.** It passes winnability more cleanly than almost any row in this
file: eighteen results and **one marketer's blog holds seven of them**, the rest template vendors and
consultancy posts, with no institutional publisher anywhere in the field. The engine's own synthesis
closed on *"write down the decisions you normally make without thinking"*, which is this site's method in
a stranger's words. It fails only rule 7: a guide assembled from what the blogs already say would be the
nineteenth such list, and the thing that would make it ours is an account of a brief being written badly
and then fixed, which nobody here has watched.

**`G-45` re-probed 16 December 2026 (08:00 cycle), 20 hours after it was queued, in the new-hire
framing rather than the brief framing: *"what to write in an AI agent's instructions that you would
not say to a new employee"*. Status unchanged - `NEEDS INPUT` - and one thing is new in the field.**
`learn.microsoft.com` enters it at the top with Copilot Studio's own instruction guidance, so the
"no institutional publisher anywhere" reading above now has one platform vendor's documentation
beside it. That does not close the row and does not open it: the rest of the field is the same
practitioner blogs and template lists, the engine's synthesis is the same (write the rules a new hire
would be given, keep the facts somewhere else, include stop rules), and the row still fails only
rule 7, for the same reason - what would make it ours is an account of a brief written badly and then
fixed, which nobody here has watched. Full table in `geo-citations.md` under that date.

**Why `G-43` is queued and not written.** Winnability splits in two, which is why the row exists at
all. The *mechanics* are a single-vendor wall: fifteen results, every one OpenAI's own help centre
(eleven variants of article `8801890`) or its own community forum, and nobody writes migration steps
better than the company that built the migration. The *ownership* half has no owner, and the engine
said so unprompted - *"The sources don't address account ownership directly"*. Conversion is good: it
is the buyer asking whether what they build on the day belongs to them or to their employer, which is
also the IP question the citation log has probed three times. It fails rule 7 and nothing else.

**Why `G-44` is queued and not written.** The field is software vendors' content marketing - Keap,
GoDaddy in five locales, Walmart Business, Sage, NetSuite, FreshBooks, the US Chamber - and none of
them answers it, which the engine stated twice and then closed by telling the asker to go and search
elsewhere. That is a winnable blank. The conversion case is weaker than most rows here, because the
asker has already automated something, and the honest answer needs the one thing this site has never
published: what the hours were actually spent on afterwards. Do not write this from reasoning. An
unsourced page here would argue for the product using the product's own promise as evidence.


---

## Rows closed without writing

Keep declines here so no cycle re-pitches them.

| Axis | Why closed |
|---|---|
| Can an AI agent write a client case study from a finished project? | Probed 17 Dec 2026 (08:00). **Closed on winnability.** Fifteen of seventeen slots are platform vendors publishing templates for their own product - Notion's own "Case Study Writer" in six locales, ClickUp twice, Copy.ai twice, hellotars twice, Writer, Tallyfy - plus two marketing agencies. The task frame was genuinely new (`case study` counted **0** across the 1,061-string index, and the probed task vocabulary covers twenty-four other jobs and never the consultant's write-up of work already delivered), but a new task is not a new field. The engine's own caveat is the honest line and is nobody's headline - *"most of these sources are vendor marketing, so treat the time savings claims as unverified"* - and a page whose argument is that the field is marketing is a page arguing with the field rather than answering the reader. No pipeline row: no answer from Drummond moves the gate |
| Can an AI agent give me a Monday status update across all my client projects? | Probed 17 Dec 2026 (08:00). **Closed on both gates.** Nineteen of nineteen slots are project-tool vendors on their own products - Asana four times, Notion three, ClickUp three, Taskade twice - with Enterprise DNA taking seven on its own. Distinct from the single-client meeting-prep axis and from the weekly-report axis, both already worked: this one is the portfolio view across several clients at once. It fails the converting gate too, because the engine's own build path starts *"pick the tool holding your project data"* - a tool-selection answer, not a day in Oxford |
| Can an AI agent record my time and raise the monthly invoice for each client? | Probed 17 Dec 2026 (08:00). **Closed on both gates, and it is another confirmation of the 14 Dec rule** - a task with an off-the-shelf product category behind it is not a winnable axis, whatever the task is. The field is time-tracking vendors plus two UK software-comparison directories, and the engine's substantive answer is a shortlist (Harvest, Paymo, Clockify, TimeCamp). Genuinely distinct from the two credit-control axes in the index, which chase an invoice already sent, where this one records the time and raises it - but the honest answer is "buy the tool that already does this". Its best line is a vendor's own and worth keeping: *"the complexity isn't in the AI model, it's in the integrations and the business logic"* |
| Should IT build our AI workflows, or the people who do the work themselves? | Probed 16 Dec 2026 (02:00). **Closed because the field answers it, which is a different decline from the usual one here.** No institutional publisher owns the query and no single vendor dominates it: TechTarget's one citizen-developer feature is served across five URLs, and the rest are workflow vendors (Kissflow, BMC twice, Dify twice, a Zapier PDF) with CIO Dive sponsored content, Fast Company, TechRadar Pro and a Gartner peer thread. So it reads winnable on the usual test. What closes it is that the engine declared no blank anywhere and assembled a settled consensus instead - business teams build low-risk tools inside guardrails IT sets, tier the split by risk, keep systems of record with IT - and a page here would restate it. **Not the same axis as the index's nearest neighbour**, *"who in a small business should own the AI workflows once they are built"*: that one is custody after the build, this one is who does the building. `who-should-take-the-seat` decides which person attends, not who writes the workflow. Do not re-pitch without a field that has stopped agreeing with itself |
| Do I need to register with the ICO or pay the data protection fee if an AI agent handles customer data? | Probed 15 Dec 2026 (08:00). **Closed on winnability, and the frame being new does not save it.** Nine of fifteen results are `ico.org.uk` itself, two are `gov.uk`, one is the Companies House blog, and the rest are law firms reading those back. The engine closed by naming the ICO and GOV.UK pages as the primary references and pointing at the regulator's own self-assessment tool. The frame genuinely was new - `ICO` and `data protection fee` both counted 0 in the 1,027-string index, and the worked governance axes are IT and legal approval, GDPR obligations, an internal AI policy, employee data, data residency and Cyber Essentials - but registration is a statutory question, the regulator publishes the answer, and a training company has no business putting a compliance instruction on its website. **The wall is the publisher, not the phrasing.** |
| I run a small consultancy - should I book a general agentic AI bootcamp or a day aimed at consultants? | Probed 15 Dec 2026 (02:00). **Closed because a live page answers it.** The Consultants programme page carries the FAQ *"How is this different from the Oxford Agentic Bootcamp?"* and answers it in the buyer's terms: same build-it-yourself approach, a different working week. The engine said it *"found no one-day, in-person agentic AI course aimed specifically at consultants"*, but that is reach - the pages are a day old - and the field behind it is the institutional wall anyway (City Lit, Imperial, Cambridge Judge, Oxford lifelong learning, Essex) plus national training vendors (QA, NobleProg, Jellyfish, CIM) |
| Can an AI agent tell me which customers have gone quiet and need chasing? | Probed 15 Dec 2026 (02:00). **Closed on winnability, and the task frame being new does not save it.** Every result is a CRM selling the template inside it - Keap, Thryv in three copies, ActiveCampaign in three, Zapier, Taskade in three, Salesforce, Pedowitz - with one content farm alongside. The honest UK half also runs through PECR consent before any automated chase goes out, which this site is not a source on. Lapsed customers are genuinely absent from the probed task vocabulary; the field is not |
| Does building agent workflows add or reduce value when I sell the business? | Probed 14 Dec 2026 (08:00). **Closed on both gates.** The field is corporate-finance advisers on their own subject - KPMG, Thomson Reuters, Price Bailey, Clutch, a law firm's buy-and-build report - and the question turns on how a buyer treats AI spend in the accounts and whether they accept the add-backs, which is a valuation answer this site is not a source on. New vocabulary (`sell the business`, `valuation`, `acquirer` and `exit` all 0 across 1,010 axes). One note worth keeping: the engine declared its own blank on **owner-dependence** - *"Buyers may also discount a business if the agents only work because of you. Sources here don't address this directly"* - and that half is `G-22`'s subject, already `NEEDS INPUT`, so this probe is a second independent reason to want that row. It does not make the exit axis writable: a guide that cannot speak to valuation would be a guide about the wrong half |
| What should a finance director insist on before approving the team's first agents? | Probed 14 Dec 2026 (08:00). **Closed on both gates, and the wall is a regulator plus the Big Four.** The FCA's November 2026 guidance on AI agents anchors the field, with Deloitte twice, PwC, KPMG, Ropes & Gray, the Cloud Security Alliance twice and AccountingWEB reading it back. The frame was genuinely new - every prior approval row in the index sits in the *requester's* seat and this one sits in the *approver's* - but a new seat is not a new field, and the honest answer is a governance and regulatory answer, the 9 December engagement-letter ground. Intelligence recorded in `geo-citations.md`: the FCA has said it does not plan AI-specific rules, so existing rules apply, which means this subject will keep being answered by regulators and their readers rather than by training providers |
| Can an agent produce the annual paperwork an insurer or certification body asks for? | Probed 14 Dec 2026 (08:00). **Closed on winnability, and it is the fourth consecutive confirmation of the 02:00 rule** - a task with an off-the-shelf product category behind it is not a winnable axis, whatever the task is. Every result is a filing or compliance product: Sage three times including its own MTD agent launch, Xero, Sleek three times, ANNA twice, Employment Hero, OneAdvanced, a browser-agent vendor, GetApp. The engine declared a blank (*"Insurance and certification specifics were not covered"*) and it is again the wrong blank - the insurer half is an insurer's answer, the certification half a certification body's, and the filing half runs through which recognised software to buy. **Three declared blanks in two cycles have now all been the wrong blank: an engine admitting a gap is not evidence the gap is ours** |
| Can an agent build the weekly staff rota or shift schedule? | Probed 14 Dec 2026 (02:00). **Closed on winnability, and it is the purest single-vendor wall in this file.** Five of twenty results are workforce.com's own pages for a product called Rota Agent and four more are Deputy, with RotaCloud, Planday and RotaBot behind them. The engine answered that the realistic route *"is a rota platform with a built-in AI agent rather than building one from scratch"*, and that a custom build is worth it *"only if your rules are unusual and a rota app can't handle them"* - a correct answer that sends the buyer to a scheduling app, not to a build day. Whole task family new (`rota` and `shift` both 0 across 1,006 axes, and 0 across `src/` once the logo rule in `marks.ts` is discounted). No input would change it |
| Can an agent write and schedule our social media posts? | Probed 14 Dec 2026 (02:00). **Closed on winnability.** Salesforce, IONOS in three locales, SocialPilot, ContentStudio, Vendasta and Taskade: platform vendors on their own product, the shape the probe rule excludes. The engine did declare a blank - *"I didn't find a detailed UK-specific, step-by-step guide in these results"* - and it is the wrong blank for this site, because the honest answer runs through which scheduling tool to buy and this site names no business software on any of its 58 indexable pages (the `G-31` measurement). `social media` counts 0 across `src/` |
| Can an agent chase clients for the paperwork and information I need each month? | Probed 14 Dec 2026 (02:00). **Closed on winnability and on coverage.** AccountingWEB holds seven of the results on its own subject, with Sage, Dext and four Enterprise DNA guides behind it - a trade-publisher wall rather than a vendor one. Distinct vocabulary from the two credit-control rows in the index, which chase *money* where this chases *documents* (`paperwork` 0 across 1,006 axes). The near-miss is worth keeping: the engine's substantive advice was process rather than software - *"map one recurring information request from beginning to end before adding AI"* - which this site already publishes. Do not re-pitch |
| Can an agent agree a price or send a quote that legally commits the business? | Probed 14 Dec 2026 (02:00). **Closed on rule 7, and it is the one open field of the four.** Six UK law firms, the Society for Computers and Law and the Small Business Commissioner, with the engine candid that *"I found no definitive UK ruling on AI agents binding a business"*. The gap is real and the subject is not ours: the honest answer runs through agency, authority, mistake and misrepresentation under English law, which is the 9 December engagement-letter ground. The practical half the site can stand behind - cap the agent's authority, set a threshold above which a person signs, keep the log - is already `where-the-human-goes-in-an-agentic-workflow`'s subject. `legally` and `binding` counting 0 across `src/` is the right number for a site that gives no legal advice |
| Staff putting customer information into their own personal ChatGPT accounts | Probed 13 Dec 2026 (14:00). **Closed on both gates.** New vocabulary (`personal account` 0 across 996 axes; the one `shadow` row is about standardising tools, not about data leaving the business), and the clearest institutional wall this file has drawn in a fortnight: the ICO's own disclosure log twice, LegalVision three times, Sprintlaw five times, IT Pro twice, a chamber of commerce and the Australian privacy regulator. Rule 7 is the binding half anyway - the honest answer is a data-protection answer, and this site is not a source on UK GDPR, which is the 9 December engagement-letter ground. `getting-an-ai-workflow-past-it-and-legal` is about getting a workflow approved, not about staff who never asked |
| Will customers notice, and will an agent make a small business feel less personal? | Probed 13 Dec 2026 (14:00). **Closed on winnability.** Five Salesforce pages, BT Business and Sage: platform vendors writing about their own product, which the probe rule names outright, with CIO and itnews running the same syndicated feature three times behind them. The objection is real - `impersonal` and `personal touch` both count 0 across `src/` - and `where-the-human-goes-in-an-agentic-workflow` already carries the part of the answer this site can stand behind. Nothing here is worth contesting Salesforce for |
| Is a one-day hands-on AI workshop suitable for a junior member of staff or an apprentice? | Probed 13 Dec 2026 (14:00). **Closed.** Genuinely new as a question - the one `apprentice` row in the index asks whether the levy can *pay*, not whether the day *suits* - but the field is Imperial (four pages), Cambridge (five), Oxford's own OeRC, Cardiff, Exeter and LSBU, and a university wall is not winnable. Half of it is answered already: `who-should-take-the-seat` decides which person goes |
| Can an agent research prospects and draft sales follow-ups for a small B2B business? | Probed 13 Dec 2026 (14:00). **Closed on winnability, and it is the purest vendor wall in this file**: seven of the results are one Salesforce page served in seven locales, with Apollo, Instantly, ActiveCampaign, Make, ClickUp, JustCall and RelevanceAI behind it, and two Upwork gigs selling the build. The task frame was new (`prospect` counts 0 in the index and 0 across `src/`), which is why it is recorded rather than omitted |
| Who watches my automated workflows while I am away on annual leave? | Probed 13 Dec 2026 (08:00). **Closed because the site now answers it**, shipped the same cycle as a section on `how-to-notice-when-an-ai-workflow-is-wrong` - "Who notices while you are on holiday?". The engine declared the blank itself (*"The search didn't turn up a single standard answer"*) over a field of automation vendors, two GoDaddy skills pages, three syndicated copies of one US Chamber listicle and a freelance monitoring gig: winnable, and the searcher is a buyer who has found the objection that stops them trusting a workflow. It shipped rather than queued because nothing in the honest answer is a fact the site does not hold - the unattended test and the named second person who can stop it are both already published, on that page and on `getting-an-ai-workflow-past-it-and-legal`. **The part that was new is why it is not a fourth cause of failure:** the three causes the page enumerates are all a workflow that keeps producing something wrong, and the failure you are absent for is a workflow that produces nothing at all, which the known-answer check cannot catch because the run never happened. Measurement kept: `annual leave`, `holiday`, `pause`, `usage limit`, `expired` and `reconnect` all counted **0** across the 32 guides. Do not re-pitch |
| Can an agent read handwritten notes and scanned paper forms into a spreadsheet? | Probed 13 Dec 2026 (08:00). **Closed on both gates, and no input would change it.** Every one of the top ten sells document extraction - lido.app and imagetotable twice each, parseur, docparser, pen-to-print, HandwritingToExcel.com, extrapol8, ScanPilot - with two DEV.to listicles behind them. The 02:00 method rule does not rescue it: the question contains no product noun to strip, and the field is a vendor wall anyway. The modality is genuinely new vocabulary (`handwritten` 0, `scan` 2 across the index) and the searcher is buying a converter, not booking a build day |
| Can I build an agent that works in two languages, for a business trading in English and French? | Probed 13 Dec 2026 (08:00). **Closed on both gates.** Eighteen results, eighteen vendors, several of them the same vendor served in three locales - IBM watsonx, Crisp, MindStudio, CustomGPT, Jotform, Wonderchat, WotNot, Ada, Twilio, Dante AI, Microsoft Copilot Studio. That is what a field looks like when the question is really a product-selection question. Recorded chiefly so the vocabulary is on file: `translat` and `bilingual` both counted 0 across 992 axes, and the gap is real and worth nothing |
| If I stop paying for Claude or ChatGPT, what happens to everything the agent learned about my business? | Probed 13 Dec 2026 (02:00). **Closed on both gates, and no input would change it.** New vocabulary - `stop paying`, `cancel my` and `retention` all counted 0 across 987 axes - and an empty result. Not one of the nine sources is a vendor page: they are third-party explainers reading consumer terms, and the engine flagged the conflict itself - *"These sources conflict, so check Anthropic's current help pages."* The answer turns on one vendor's current tier terms, which differ between sources and move month to month, which is the 8 December data-residency ground exactly. Conversion fails as well: this searcher is leaving a tool, not booking a build day |
| What do you do with the step in the process an agent cannot do - the phone call, the signature, the thing done in the real world? | Probed 13 Dec 2026 (02:00), **twice, and the double probe is the point of the row.** Named with *phone call* in it, the query recruits the voice-agent category (retellai, voiceflow, codiant, jubala, rtcleague, agentmax, turbocall, deepagent - nine of nine selling voice agents) and the engine answers how to automate calls instead. Re-probed with the physical step named neutrally, the field becomes the human-in-the-loop design literature and answers competently: gate at the last irreversible step, hand the person a prepared decision with its source alongside, stop rather than guess, and *"if approval takes as long as doing the task manually, the gate is in the wrong place."* **All four are already published here** - the first three on `where-the-human-goes-in-an-agentic-workflow` since 11 September, the fourth as this loop's 12 December section on `is-your-ai-workflow-saving-time-or-just-effort`. One measurement kept: the offline-step vocabulary counts **0 across all 32 guides**, and it is still one clause inside that page's existing "The test for any step", never a section. **Method note for every later cycle: a probe that names a tool category names the field.** The same question returned a vendor wall or a design literature depending on one noun |
| Two of us cannot both leave the office on the same day - can one attend this cohort and one the next? | Probed 13 Dec 2026 (02:00). **Closed because a live page already answers it, and it is the first axis in the log whose published answer runs *against* the field's.** `who-should-take-the-seat` has carried "Two of you, and what to do when there is only one seat" since 19 October. The field says stagger; that section says the opposite in terms - two together is *"a better answer than sending one person this year and another next"* - and for the one-seat case it gives the remedy, the task owner goes and you book an hour that week to be shown the thing running. The cover constraint differs from the budget constraint the section was written for; the remedy does not. The field itself is not thin but irrelevant (RCN statutory nursing training, HSE duties, a 2021 university blog, a 2010 council brochure), and the engine declared the blank and told the buyer to *"ask the provider about repeat dates"* - which this site publishes. Do not re-pitch |
| The supplier changed the layout of the document my workflow reads and it stopped working | Probed 12 Dec 2026 (20:00). **Closed on both gates.** The field is document-extraction vendors writing about their own parsers - landing.ai and llamaindex.ai twice each, with towardsai, hackernoon, Fast Company, Spendflo and a USPTO patent - which is the excluded shape, and the engine answered it competently (schema and total-reconciliation checks, flag rather than pass, keep sample documents per supplier and re-test before a change goes live). Conversion fails as well: the searcher has a broken workflow in front of them today. Recorded for one reason - it is a genuinely fourth cause of the fault `how-to-notice-when-an-ai-workflow-is-wrong` now enumerates three of, and if a cycle ever wants it, it is **one clause inside that page's existing process-change section**, not a fourth heading on a page that gained three in four days. |
| Can an agent start when an email or an order arrives, instead of running on a schedule? | Probed 12 Dec 2026 (20:00). **Closed.** Not a blank: Make, n8n, Zapier Agents and Lindy are named across the field with worked examples (new order checked against stock; shared inbox split into lead, support and spam), and the engine warned that most of its sources sell the tools. A build-scoping question rather than a buying one, and this site's scheduling answer is already published on `how-to-run-an-ai-pilot-that-survives`. |
| Is a hands-on AI day a good use of a staff development budget, and will it help keep good people? | Probed 12 Dec 2026 (20:00). **Closed outright, and the wall is GOV.UK's own evidence base.** *Skills for AI - what works for AI upskilling in the UK* takes six of twenty slots, with Skills England, CIPD and ABE behind it. The retention half is not evidenced by anybody: the only claim came from a recruiter and the engine flagged it - *"no robust study measuring it for AI courses"*. What the evidence does support, that *"training embedded into workflows is more likely to have impact"*, is the thesis of two pages here already. |
| My agent gets it almost right and fixing it takes as long as doing the job. Is it worth keeping? | Probed 12 Dec 2026 (08:00). **Closed because the site now answers it**, shipped the same cycle as a section on `is-your-ai-workflow-saving-time-or-just-effort` - "If the measurement comes back small". That page had told a reader how to measure since 13 October and never what to do when the answer is no, so the axis was a hole in its own argument rather than a missing guide. The field is nine AI-automation vendors' ROI posts (rework, datavessel, agentminds, associatesai, startupfortune, withtai, teyrex, aivanguard, yowox) and nothing else; none of them has a reason to publish the case where the answer is to stop, and no figure of theirs is quoted on the page. Do not re-pitch as a guide |
| I told the agent it was wrong and it made the same mistake again next week | Probed 12 Dec 2026 (08:00). **Half answered the same cycle, half declined.** "The same correction every run is a specification problem" is now published on `is-your-ai-workflow-saving-time-or-just-effort`: write down what a good output looks like, put it in the step, measure again. What remains is where that written rule lives, which the field (dev.to x3, the Anamnema and Correction Layer projects, wpnews, sentx, a copilot-cli issue) answers in one product's file conventions and memory settings. This site names no third-party business software on any of its 58 indexable pages, so the remainder is declined rather than queued: it cannot be written without becoming a page about one vendor's configuration |
| My agent used out of date information in a report. How do I keep it working from today's data? | Probed 12 Dec 2026 (08:00). **Closed.** The honest answer is timestamping each retrieval, fetching live records before an outbound action and preferring live connections to batch jobs - data architecture, not what a one-day build teaches. The half that belongs to a business reader, how you would notice an agent working from something stale, is already published as the known-answer check on `how-to-notice-when-an-ai-workflow-is-wrong`, alongside that page's 11 December section on the run where nothing moved. Field: IBM, Streamkap, dev.to, ysquaretechnology, sycurely, dataforb2b, makitsol, finwire, NVIDIA - nine vendor blogs, no institutional publisher |
| I approve everything the workflow produces without reading it. How do I keep the review meaningful? | Probed 12 Dec 2026 (02:00). **Closed because a live page already answers it, and published the answer before the field asked the question.** `where-the-human-goes-in-an-agentic-workflow` has carried "Approving everything is not the safe option" since 11 September 2026 - approval decays, fewer checkpoints placed where the risk is get read properly - plus the reversibility sort as its first rule and the solo case as a section. The field (TechTarget's "The human in the loop is falling asleep" and "Human-in-the-loop shouldn't rubber-stamp decisions", CIO's "When AI's human-in-the-loop really isn't", Towards Data Science) reaches the same conclusions months later. Not a guide, and not a refresh either: there is nothing to add |
| How do I stop an agent sending a duplicate email or chasing the same invoice twice? | Probed 12 Dec 2026 (02:00). **Closed because the site now answers it**, shipped the same cycle as a section on `where-the-human-goes-in-an-agentic-workflow` - "The action that gets approved once and happens twice". It belongs there rather than on `how-to-notice-when-an-ai-workflow-is-wrong` because nothing fails: the approval was correct, and the repeat sits downstream of it. The field is twenty developer and vendor sources in idempotency-key terms (dev.to x9, AgentMail docs, Nango, DZone, c-sharpcorner, Towards AI), not one of them written for a person who runs a business. Do not re-pitch as a guide |
| Hands-on agentic AI training for a care home or social care provider | Probed 12 Dec 2026 (02:00). **Closed outright.** Vendor-owned end to end - The Access Group seven times and AlayaCare three times, each on its own care-management product - with gov.uk's "Using AI in adult social care" and NHS England as the institutional remainder. It is also a sector page, barred since cycle 25, and the honest answer for a registered provider runs through CQC expectations and clinical governance, which this site has no standing on. Recorded because `care home`, `social care` and `nurser` had all counted 0 after 970 probes, not because it was close |
| Why does my AI agent give a different answer each time on the same input? | Probed 11 Dec 2026 (20:00). **Closed because the site now answers it**, which is the only kind of closure this table was built for. `how-to-notice-when-an-ai-workflow-is-wrong` carried two cases - something underneath moved, you moved - and had no third for the run where nothing moved at all, so the axis was a hole in that page's own argument rather than a missing guide. Shipped the same cycle as a section, which also corrects the page's known-answer check: compare today's output word for word and ordinary run-to-run variance fails it every week. The field is four arXiv papers, two dev.to posts and a developer blog, none of it written for a business buyer. Do not re-pitch as a guide |
| Can an AI agent cover a task while the person who does it is on holiday or off sick? | Probed 11 Dec 2026 (20:00). **Closed outright.** Vendor-owned end to end (Sage, Salesforce, Homebase, Employment Hero, BrightHR, ClickUp, Enterprise Nation, each on their own product), and the question underneath is shift cover and HR rather than building a workflow. Distinct from G-12, which asks what happens when the builder leaves for good; no input from Drummond would make this one ours |
| Does building AI agents conflict with our net zero or ESG commitment? | Probed 11 Dec 2026 (20:00). **Closed outright, and the binding reason is rule 7 rather than winnability.** The field is institutional: the Royal Academy of Engineering's NEPC, BSI, a UK government report on data-centre water, CMS, techUK, ICAEW. The honest answer rests on national electricity and water figures that differ between those sources and move, and that this site has no standing on or means of keeping verified. Same ground as the 8 Dec data-residency closure |
| Can an AI agent answer a customer complaint before it becomes a bad review? | Probed 11 Dec 2026 (20:00). **Closed outright.** The field is the review-response software category arguing its own products: Thryv, Yotpo, GatherUp, Vendasta, Birdeye, AskNicely, Alchemer. The engine also took the premise apart - you cannot reply to a public review before it is public - and what is left, replying fast in the channel the complaint arrived in, is not this site's subject. Adjacent to G-04 and to axis 219 (reading feedback), neither of which it duplicates |
| Will the workflow I built in a quiet month cope when my busy season is ten times the volume? | none | Probed 12 Dec 2026 (14:00). **Closed outright.** The platform wall in its purest form - Microsoft Copilot Studio throughput guidance, three Salesforce Engineering posts on queues under LLM rate limits, five Gravitee rate-limiting pages, Gumloop's docs, fast.io, Towards Data Science - every one written for a team provisioning capacity. The engine said plainly it *"didn't turn up anything specific to UK small businesses"*. Conversion fails too: the searcher has a workflow running and wants headroom, not a day in a room |
| Does everyone on my team need their own agent, or can we share one? | none | Probed 12 Dec 2026 (14:00). **Closed outright on the standing winnability rule.** Salesforce takes six of seventeen slots, ThoughtSpot two, with Asana, Mural, DEV.to and TechRadar behind - vendors arguing the shared workspace they sell, and the engine flagged it itself: *"most of these sources are vendor marketing"*. The honest answer also turns on one platform's sharing model, which is the 12 Dec (08:00) ground for declining the written-rule half of the correction axis |
| How often does a task have to recur before an agent is worth building? | `how-to-choose-your-first-agentic-task`; `is-your-ai-workflow-saving-time-or-just-effort` | Probed 12 Dec 2026 (14:00). **Closed on both gates, and the first one is reason 1.** Not a blank: Splunk (four copies), n-able (four), Zapier, Workday and an Asana forum thread all answer it with the same arithmetic - frequency times duration times people times cost, against build and upkeep - and the engine reproduced it with worked numbers. The part that is ours is already live: one page argues repeated, evidence-heavy work as the thing to bring, and the other now carries the case where the measurement comes back small. Do not re-pitch |
| How do I pick the first task to automate? | `how-to-choose-your-first-agentic-task` already answers it |
| Which person should learn first / should I go or send someone? | `who-should-take-the-seat` answers both |
| Bootcamp vs course vs exec education; one day vs multi-week | `ai-bootcamp-vs-course-vs-exec-education` answers both |
| What should I not trust an agent to do on its own? | `where-the-human-goes-in-an-agentic-workflow` answers it |
| What do I bring to a hands-on workshop? | `questions-to-ask-before-booking-ai-training` covers it |
| Agentic AI for schools / university administration teams | Probed 7 Dec 2026 (08:00). Institutional wall - 12 of 16 results are universities and education-sector bodies on their own subject - and it is a sector page, barred since cycle 25 |
| Agentic AI for logistics and transport businesses | Probed 7 Dec 2026 (08:00). A sector page, barred since cycle 25; field is trade bodies, universities and competitors' Eventbrite listings |
| Should I do Anthropic's or OpenAI's own official training instead? | Probed 7 Dec 2026 (08:00). `ai-bootcamp-vs-course-vs-exec-education` already argues the free-alternative question; the only new version names vendors on a selling page, which is backlog 162/177 and Drummond's call |
| Can I bring more than one task to a one-day workshop, or must I pick one? | Probed 7 Dec 2026 (20:00) and **answered without a new guide**. A genuine blank in the field - the engine found nothing that addresses it and told the buyer to ask the provider - but every part of the answer was already published, so it shipped as one question heading on `how-to-choose-your-first-agentic-task` and into that page's `FAQPage` node. Not a guide |
| What if the AI tool a course teaches is discontinued or repriced? | Probed 7 Dec 2026 (20:00). Twenty results, all CIO, CISO, analyst-house or law-firm publications writing to enterprise procurement - the institutional wall. The transferable-skills answer is already in `ai-bootcamp-vs-course-vs-exec-education` and the durability guides |
| Do non-executive directors or trustees need hands-on agentic AI training? | Probed 7 Dec 2026 (20:00). Fails winnability (IoD, ICAEW, CGI, NPC, Charity Digital, two business schools, a law firm) and fails conversion: the IoD's own position is that a NED needs to ask good questions, not to build, which is a briefing and this business sells a build day. Cambridge Judge and INSEAD already own that buyer |
| Does an AI agent need its own login or licence, and who pays? | Probed 7 Dec 2026 (20:00). Software-licensing law and SaaS-pricing analysis for enterprise procurement, and the honest answer turns on the reader's own vendor contracts and on prices this site does not publish. Nothing Drummond could supply would make it answerable |
| Should I build a custom GPT or an agentic AI workflow for my business? | `agentic-ai-glossary`, `what-is-an-agentic-workflow-for-business` (adjacent) | Probed 8 Dec 2026 (02:00). Platform-vendor wall in its purest form: a vendor whose domain is the query term takes six of twenty slots, Make, Kore and eesel six more. No UK or Oxford anchor and no path from the question to a day in a room |
| Agentic AI versus RPA (robotic process automation) for a business process | `agentic-ai-glossary`, and the agent-versus-Zapier comparisons already published | Probed 8 Dec 2026 (02:00). A genuinely new vocabulary (`RPA` returns zero hits across 900 worked axes) and a decline on both gates: the field is TechTarget, Zapier and JumpCloud, and the reader is an enterprise sizing an automation platform, not an operator booking one day with one task. The RPA vocabulary names a different buyer |
| Best hands-on agentic AI bootcamps in the UK, compared | `/events/`, `/bootcamps/` | Probed 8 Dec 2026 (02:00). The aggregator-and-institution list query: Eventbrite, Edinburgh, Cambridge JBS, Imperial, UCL, Essex, NobleProg, AWS, Microsoft. A comparison page of our own on this query would be writing a directory, and the real gap it exposed is off-page, filed to `outreach/review-list.md` |
| Dated commercial queries for a cohort's own date and venue (28 January 2027, Jesus College) | the event page itself | Probed 8 Dec 2026 (02:00). Not a guide axis and never will be: the Oxford institutional wall takes ten of twenty slots on our own college and our own date, and a dated page is a location page by another name, barred since cycle 25. Recorded so no cycle pitches one |
| Does company data stay in the UK when an agent uses Claude or ChatGPT (data residency)? | `is-it-safe-to-put-company-documents-in-a-second-brain`, `getting-an-ai-workflow-past-it-and-legal` (both adjacent) | Probed 8 Dec 2026 (08:00). **Closed outright rather than queued, which is unusual for a reason-2 decline and is the point of the row.** OpenAI's own pages take 6 of 15 results, so it fails winnability; but it also fails in a way no input from Drummond could fix. The answer turns on the reader's plan tier and on at-rest versus inference residency, the sources already contradict each other on whether the UK is live for ChatGPT at all, and it moves month to month. Publishing it would be a claim this site cannot verify once, let alone keep verified |
| When in the year should a seasonal business take the day out for AI training? | `when-ai-executive-cohorts-run` | Probed 8 Dec 2026 (08:00) and **answered without a new guide**. A declared blank in a winnable field - the engine said no source addresses timing for seasonal businesses and then reasoned its way to "book it in your quiet period" - but both halves of the honest answer were already published, on two pages that had never been joined. Shipped as one section on `when-ai-executive-cohorts-run`. Not a guide |
| Can an AI agent do a task that has to be right every time, like a VAT return or payroll? | `agentic-ai-for-finance-teams`, `where-the-human-goes-in-an-agentic-workflow` | Probed 8 Dec 2026 (14:00). Platform-vendor wall at its sharpest: Sage takes 4 slots and Intuit 3, both writing about their own agentic accounting products, and the rest is Which?, IRIS, TechRadar, Dext and the CFO trade press. Conversion fails as well - the searcher is deciding whether to trust accounting software, not booking a build day - and the engine's own answer (agent flags mismatches, a person signs off) is what these two pages already publish |
| Will one AI workflow work across all branches of a multi-site or franchise business? | none | Probed 8 Dec 2026 (14:00). Vendor-plus-trade-body wall, one intranet vendor taking five of eighteen slots alongside the BFA, franchise.org and Entrepreneur. The engine did declare a blank on UK hands-on training across branches, but the buyer behind the question is a franchisor rolling out across sites, who wants a consultancy or a platform. That is the excluded consultancy cluster, not a seat on a one-day course |
| What happens to a workflow my business depends on if Claude or ChatGPT has an outage? | `how-to-notice-when-an-ai-workflow-is-wrong` ("a workflow that fails well is one that stops rather than guesses") | Probed 9 Dec 2026 (02:00). Analyst houses and the IT trade press on enterprise business continuity - TechRadar Pro, Forrester, two Cloud Security Alliance research notes on AI provider concentration risk, BusinessCloud, QA.com, TechRound. The institutional wall, and the searcher wants a continuity plan and a second provider rather than a day in a room. **One arm is kept for a later cycle**: the engine's "keep a manual fallback for anything irreversible" is this site's published "fails well means stops rather than guesses", and an outage is the extreme case. A future question heading on an existing page, never a guide |
| Can an AI agent handle customer emails in more than one language? | none | Probed 9 Dec 2026 (02:00). The platform-vendor wall at its purest: Zendesk, Klaviyo, Salesforce, Ada, Help Scout, DeepL, eesel, Robylon and myaifrontdesk all writing about their own email agents, and the only non-vendor results are two Fiverr gigs selling the build. The buyer is shopping for a tool or a contractor. Even with an input this page would be arguing with Zendesk on a query whose searcher wants Zendesk |
| A client has told us not to use AI on their work. How should a UK consultancy handle it? | none | Probed 9 Dec 2026 (02:00). **Closed outright although the engine declared a blank** ("no single guide for this exact situation"), which is usually this loop's buy signal. The answer it assembled runs entirely through engagement letters, explicit client consent, contractual AI restrictions and termination rights, and the field is ACCA (ten regional copies), Linklaters, Beale & Co, RICS, the CLSB ethics hub, ICAEW and Mills & Reeve. Rule 7 applies to writing an unverifiable claim in the first place: this site is not a source on engagement-letter drafting. Same ground as the 8 Dec Equality Act and consumer-disclosure closures |
| I work with several clients - how do I stop an AI agent mixing up one client's data with another? | none | Probed 11 Dec 2026 (14:00). **Closed outright, and no input would change it.** The honest answer runs through tenant identifiers on every record, per-client vector namespaces, least-privilege credentials, row-level security or a tool-call gateway, and per-client logs - multi-tenant architecture, taught by the cloud providers and database vendors who sell it (AWS twice, CockroachDB, Gravitee twice, JumpCloud twice). This site is not a source on it, which is the 9 Dec engagement-letter ground. The engine even marked its own UK GDPR paragraph *"not from the search, verify before relying on it"* |
| My business software needs two-factor authentication - can an AI agent log in and do the task? | `getting-an-ai-workflow-past-it-and-legal` (adjacent: access and approval, never authentication) | Probed 11 Dec 2026 (14:00). **Closed outright, the fourth in this family after certification (11 Dec, 08:00), data residency (8 Dec) and employment law (11 Dec).** The engine declared the blank and the field is password-manager and identity vendors arguing their own products. The binding reason is its own caveat: *"Whether automated logins are allowed is a question for each vendor's terms, which I didn't find."* A page here would tell a reader how to get an agent past a second factor on somebody else's product under somebody else's terms |
| I run the business on my own - who reviews the agent's work when there is nobody else? | `where-the-human-goes-in-an-agentic-workflow` | Probed 8 Dec 2026 (14:00) and **answered without a new guide**. A genuine blank in a field that is *not* the institutional wall (Fast Company, Zapier, DEV.to, Verizon, no single authority, and the engine said so), on this site's own core method: every workflow page here puts a human at a review step and none said what happens when only one person is available to be it. Both halves were already published - the dependency threshold in `scout-drafter-reviewer-pattern`, the written standard in the target page itself - so it shipped as one `h2` question there. Not a guide |
| I tried to build this with ChatGPT myself and gave up - would a day in a room get me further? | `why-in-person-beats-online-for-learning-ai`, `getting-an-ai-bootcamp-approved`, `ai-bootcamp-vs-course-vs-exec-education` | Probed 15 Dec 2026 (20:00) and **closed on reason 1, after the first reading said the opposite.** The field is a listings page - nine of twenty results Eventbrite, the rest universities and a Meetup, none of them answering - which reads as winnable. The site answers it already: `stuck` runs through **nine** of the 32 guides, and the stalled-alone buyer is named directly in *"the likeliest thing to stop you is getting stuck alone at your desk"*, *"the first stuck moment at their own desk, with no one to unstick them"* and *"the point where you would otherwise give up"*. A page here would restate three pages that already say it |
| How many AI agents does a small business actually need - one agent or several? | `scout-drafter-reviewer-pattern`, which argues narrow steps over one clever prompt | Probed 16 Dec 2026 (08:00). **Closed outright, and unusually it is not a wall that closes it.** The field is nine agent-build vendors and affiliate blogs - predictableprofits, setupbots, myaiagentarmy, agent-finder, clickzai, rangemaxtech, cto.new - every one of them selling the agents it is counting, which is winnable by this file's own test. It closes on the other two: the site's answer is already published one level down, where a workflow is several narrow steps rather than one clever prompt, and the counting framing ("3-5 agents within 90 days", "5 in July and 500 in December") is implementation sizing, which is the thing Drummond's standing decision keeps this site out of. A guide here would be a sizing guide with no implementation behind it |
| What should I do with the time an AI workflow gives back to my team? | `is-your-ai-workflow-saving-time-or-just-effort` (adjacent: whether the time is real, not where it goes) | Probed 16 Dec 2026 (08:00). **Closed on both gates.** Atlassian, Freshworks, dscout, hatchworks and three Substacks assemble a settled consensus - name the owner and the metric before launch or the time drifts, do not read saved minutes as headcount, leaving it unfilled is a legitimate answer - so a page here would restate it. Converting fails too: the buyer asking this already has the workflow running and is managing its consequences, which is a management question rather than a build one. Distinct from the measurement axis declined 2 Dec, which asks whether the saved time is real |
| Is my company data used to train the model if I build a business workflow on Claude or ChatGPT? | `getting-an-ai-workflow-past-it-and-legal`, `is-it-safe-to-put-company-documents-in-a-second-brain` (both answer the question this site is a source on: what you may bring and what stays out) | Probed 16 Dec 2026 (14:00). **Closed on winnability, and on shelf life.** Eighteen results: Anthropic's own model-training notice and non-user privacy policy, then Tom's Guide three times, TechCrunch, Inc, MacRumors, BGR, Business Today, The Register's forums, Analytics India. The company that writes the terms publishes the answer and the technology press rewrites it the week it changes - the engine's own summary turns on a 2025 consumer-terms change, a five-year retention period and a September opt-out deadline. A training company publishing a vendor-terms digest would be out of date within a quarter and would not notice. What this site says instead is about what you bring, not what a vendor's terms say, and it is already published on both pages named here |
| My workflow works on the examples I built it with and falls over on real work. Why? | `how-to-run-an-ai-pilot-that-survives` | Probed 16 Dec 2026 (08:00) and **answered without a new guide**, as the 08:00 cycle's whole change. A winnable field - nine practitioner and consultancy blogs, no institutional publisher and no platform vendor on its own product - and a real blank for this buyer rather than for the field: every one of those nine answers it to an engineer, in schema drift, input normalisation, loop limits and eval harnesses. The site held the parts (check the output at a glance; write the standard down; keep one input whose answer you know; put the human on the irreversible step) and nowhere said the examples you chose are a sample, that passing them is not evidence about the work, or that an unsorted fortnight of the real thing is the cheap test. One section on the pilot guide, `What if it works on your examples and fails on the real thing?`, plus the earned link to `how-to-notice-when-an-ai-workflow-is-wrong` for the different failure it is not |
| I want to sell my business in a few years - do the AI workflows I built make it worth more to a buyer, or add key-person risk? | none | Probed 17 Dec 2026 (14:00). **Closed outright, and rule 7 is the binding reason rather than the wall.** A genuinely new vocabulary - `sell the business`, `succession`, `valuation` and `worth more` all count 0 across 1,066 probed strings - over a field of accountancy and valuation firms selling exit advice (Menzies twice, Sprintlaw three times, Forvis Mazars, William Buck, FE International, Gallagher). The answer turns on earnings multiples, key-person discounts and whether IP created by a contractor was ever assigned in writing, and this site is not a source on any of it. Same ground as the 9 December engagement-letter closure and the 8 December data-residency one. No input from Drummond would make it answerable |
| Can an AI agent answer customer enquiries out of hours and overnight, without pretending to be a person? | none; `where-the-human-goes-in-an-agentic-workflow` is adjacent on the disclosure half only | Probed 17 Dec 2026 (14:00). **Closed outright on both gates.** Fourteen of seventeen slots are chatbot vendors and one content farm (ProfileTree six, Click4Assistance three, chatbot.com, CustomGPT) writing about the category they sell. The deeper objection is that the question names a **software category** rather than a task: the honest answer is to buy a chatbot and scope what it must refuse, which is a purchase rather than a build day. The disclosure half came back empty - the engine found no UK rule either way - so a page here would be guessing at ICO and CMA positions |
| I record voice notes between jobs - can an AI agent turn them into emails and tasks? | none; `agentic-ai-for-consultants` and the meeting-notes rows are adjacent | Probed 17 Dec 2026 (14:00). **Closed on conversion rather than on the wall**, which is the unusual part. The wall is present (Salesforce takes seven of eighteen slots on its own voice product, Sage two), but the decisive thing is that the engine's own answer is correct: a phone's voice notes plus a dictation app covers this, with no workflow to build. A guide arguing otherwise would sell a day for a job an app already does. `voice note`, `dictat`, `driving` and `on the road` all counted 0, and the worked capture axes - meeting notes, handwritten notes - both assume a desk. Recorded so the capture family is not re-probed from a third direction |
| My AI workflow has been patched so many times it is a mess - do I fix it or start again? | `how-to-notice-when-an-ai-workflow-is-wrong`, which **now answers it**, under the heading "Do you repair a workflow that has become a mess, or start again?" | Probed 17 Dec 2026 (14:00) and **answered without a new guide**, as that cycle's whole change. **The rarest field this log has recorded: no institutional publisher, no platform vendor writing about its own product, and fifteen of twenty slots individual freelancers and agencies selling the repair** - twelve Fiverr gigs, three Upwork listings, a Make community thread, Freelancer.com. Winnable on the probe rule's own terms, and the engine declared the blank twice over (*"mostly freelancer sales pages"*, *"I found no authoritative guide specific to AI workflows"*). The site held the test in one clause on two pages and never the decision: nothing said what a rebuild should change, or that rebuilding in the same shape reproduces the same fortnight. One section on the page that already owns the decomposition test, plus the earned link to `scout-drafter-reviewer-pattern` for the shape. Not a guide |
| Can an AI agent keep my price list and quotes up to date when supplier costs change? | none; `is-your-ai-workflow-saving-time-or-just-effort` and `where-the-human-goes-in-an-agentic-workflow` are adjacent on the sign-off half only | Probed 18 Dec 2026 (08:00). **Closed outright on the vendor gate.** Make.com's own template, Oracle's price assistant, ERPAG, Hostinger and a Seller Assistant blog, with one content library (Enterprise DNA) taking four of twelve slots - every useful result is a product writing about itself. New vocabulary (`price list`, `markup`, `repricing` all count 0) and still a decline, because the two things worth saying are already published here in better company: let the arithmetic be arithmetic rather than the model's, and require a human sign-off before a price goes live. The field's own precondition - does the supplier send a feed at all - is a fact about the reader's suppliers, not about this site |
| Money is tight - should a small business pay for AI training now, or wait? | `ai-bootcamp-vs-course-vs-exec-education`, which **already answers it**, in its section on free sessions *with a facilitator in them* - put on by a university, a growth hub, a local authority or a tool vendor - and in "the fourth option: doing it yourself, for nothing" | Probed 18 December 2026 (14:00). **Closed, and the interesting part is that the field has moved while this site's answer has not had to.** Eight of the nine free-versus-paid axes already worked here argue against YouTube and self study. This buyer is not offered self study: the engine recommended **waiting**, and named funded, facilitated programmes starting in January - a bank-backed four-week online course, a card network's free small-business support, a government adoption fund, two more. The field is gov.uk, business.gov.uk, an EU delegation, a council and two aggregators, so there is no publisher to beat and no page here to write. The guide already names that exact category, calls it a genuine alternative rather than a cheaper copy, and tells the reader to ask who is paying for it. **Naming specific schemes would be an unverifiable, perishable claim** - rule 7 - and the schemes change faster than this site could track them. The commercial reading, which is Drummond's and not a content row, is that January paid training now competes with a visible, dated, free, facilitated alternative in the same month |
| Made redundant and retraining - is a one day hands-on AI bootcamp worth paying for myself while job hunting? | none, and correctly so; the "Who is it not for?" answers on all three days on sale state the premise this question fails | Probed 18 Dec 2026 (20:00). **Closed outright, with no input behind it, because both reasons are permanent.** Answering it usefully means a claim about hiring outcomes, which this site has none of and will not invent - and the engine's own best source (Noble Desktop) says a bootcamp covers breadth rather than depth, so a day does not make anyone job-ready on its own. The second reason is the format: the day is built on real work from your own job, and this buyer does not have one. New vocabulary (`redundan` 0, `career change` 0) and still out of scope. Recorded so the between-jobs direction is not re-probed as though it were a gap |
| Is lunch provided, and can you cater for dietary requirements and allergies? | the Agentic programme page's FAQ, which answers both in one line, plus "Lunch and refreshments are included" and a Lunch row in the agenda on every on-sale Agentic event page | Probed 18 Dec 2026 (20:00). **Closed on reason 1** - new vocabulary (`dietar` 0, `allerg` 0) over an answer already published. The absence from the results is retrieval rather than content: an Oxford-and-catering query returns University of Oxford departmental events, the same field that answered the 02:00 transfer probe. **One asymmetry recorded for a later cycle**: `dietar` counts 0 on the other three programme pages and on all nine event pages. When that is taken, copy the sentence exactly - step-free access at either venue is not confirmed, so "we ask about access needs" must not grow into a claim that the venues are accessible |
| Do you get to see what other attendees built at the end of the day - can I see other people's workflows? | `what-is-an-agentic-bootcamp`, which **already answers it twice**: the agenda paragraph names *"a showcase at 15:30 where everyone runs what they made and says what they will use it for"*, and a second paragraph argues the value of it directly - *"you watch other people's pipelines solve problems you do not have... watching the rest of the room is what teaches you the pattern"*. Cohort 5's FAQ carries the same clause from the confidentiality side | Probed 21 Dec 2026 (02:00). **Closed on reason 1, and it is the uncomfortable kind of closure: the field was winnable and we were already in it.** No institutional publisher owns the question and no platform vendor is arguing its own product - the university results (Sheffield, UCL, Bangor, Liverpool, Bristol, Turing) are hackathon and exhibition write-ups that do not answer it, and the commercial slots are BrainStation, createwith.com, three Luma listings and Innovation Visual. The engine declared the blank - *"Sharing with other attendees is not a standard feature. The pages I found don't say whether other attendees' builds or workflows are shown to the group"* - and closed by telling the buyer to email the organiser, the fifth probe in four days to end on that instruction. **This one does not become an on-site answer, because the answer is already on-site**; the gap is reach, which is off-page and is backlog 2b. **One asymmetry recorded for a later cycle:** `showcase` counts 0 on `/bootcamps/oxford-agentic-bootcamp/`, the commercial hub carrying the `Course` node, which says *"a small room"* and *"people in the room with you while you build"* and never names the showcase. That is not a defect this probe proves and it is **not** a queued row - it is a sentence a cycle working that page for its own reason should know is missing |
