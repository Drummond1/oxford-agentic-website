---
# Authored 15 Nov 2026 from the Cohort 3 file. Date, times, venue, hosts and Luma id read
# from https://luma.com/oxfordagentic5 the same day. The comments below came with the copy and explain
# why each field reads as it does.
title: The Oxford Agentic Bootcamp - 28 January 2027
slug: oxford-agentic-bootcamp-cohort-5
programme: oxford-agentic-bootcamp
status: upcoming
startDate: "2027-01-28T09:00:00+00:00"
endDate: "2027-01-28T17:00:00+00:00"
updatedDate: "2027-01-02T16:35:00+00:00"
venue:
  name: Jesus College
  street: Turl Street
  city: Oxford
  postcode: OX1 3DW
  # 8 Dec 2026: Drummond asked for the "room booking to confirm" sign to come
  # off, so the booking is treated as confirmed. Was false from 15 Nov 2026.
  confirmed: true
lumaEventId: evt-gvas4HI7WBHqf2y
lumaUrl: https://luma.com/oxfordagentic5
# Says the part the meta line cannot. The card prints the date and the venue on
# the line directly above this one, so the summary opens on the promise instead.
# (12 Oct 2026: it used to open "Thursday 19 November at Worcester College,
# Oxford", which was the line above repeated word for word.)
summary: Bring one real task from your own work and spend the day building an agentic workflow for it.
promise: Bring one real task from your own work. Leave with a working agentic AI workflow running against it.
# 10 Dec 2026: "runs on" became "runs for one day, in person, on". Measured on the
# built site first: this page - the only day on sale, and the page that takes the
# booking - carried neither "one day" nor "in person" anywhere in its visible copy,
# while the homepage renders a one-day form seven times and "in-person" once, and
# the programme page three times and twice. A reader had to infer the format from
# the 09:00-17:00 times and a college address, and the Event node's own
# `description` is this capsule, so the quotable summary omitted it too. No new fact
# is asserted: the date, the venue and the hours are published twice more on this
# page, and the graph has said `OfflineEventAttendanceMode` since it was authored.
#
# Keep the verb `runs` in front of the date, and do not restack this as "is a
# one-day, in-person bootcamp on 28 January". That phrasing was written, built and
# measured first, and it takes this page OFF the date gate's forecast: `FORWARD` in
# `scripts/check-dates.mjs` allows one optional word between `is` and `on`, so four
# words of adjectives make the window tense-blind, and on 29 January 2027 a
# present-tense claim about a day that has gone would pass the hard gate in silence.
# The forecast counted 9 windows on 9 pages before and after this edit; the
# adjective version counted 8, and the missing one was this page.
capsule: >-
  The Oxford Agentic Bootcamp runs for one day, in person, on Thursday 28 January 2027 at Jesus College, Oxford. Bring one real task from your own work and leave with an
  agentic AI workflow running it - the routine work automated, and hours back for the work
  only you can do.
# Deliberately unset. The published cap has to match whatever Luma will actually
# sell, and re-syncing a number across two event files, two programme pages, the
# About page and four guides every time the ticket limit moves is how the site
# came to promise twenty-five while Luma sold ten. Say "small cohort" instead.
# capacity: 25
# Each line restates a promise this page already makes further down, moved to
# where it is actually needed. Nothing new is offered here.
assurances:
  - If 28 January stops working, your place moves to a future date at no charge.
  - Lunch and refreshments are included. You leave with the workflow, not a recording.
  - Bringing colleagues? Email hello@oxfordagentic.com and we will arrange it.
whoFor:
  - Founders, directors and C-suite who use AI daily
  - Anyone who uses AI daily but has never chained several steps together
  - Oxford AI executive-education graduates who want the hands-on follow-through
  - Consultants, and senior NHS, university and public-sector staff
  - Engineers who build AI for a living - several came to the first bootcamp
whatYoullBuild:
  - An agentic workflow running on one real task from your own work
  - A review step that checks its own output
  - A written recipe to rebuild and extend it on Monday
agenda:
  - time: 09:00
    title: Registration and coffee
  - time: 09:15
    title: Welcome and framing
    detail: Why prompting and orchestrating are different skills.
  - time: 09:35
    title: Anatomy of an agent pipeline
    detail: Built live - scout, drafter, reviewer.
  - time: 10:15
    title: Build one - your own task, first pass
    detail: A rough working pass, however untidy.
  - time: 11:30
    title: Guest session
    detail: A practitioner on how they use this daily.
  - time: 12:15
    title: Build two - add a review step
    detail: Add a step that checks its own work.
  - time: 13:00
    title: Lunch
  - time: 13:45
    title: Guest session
    detail: AI coding and agentic tooling in practice.
  - time: 14:15
    title: Build three - the real thing
    detail: On the task you came with - the one you take home.
  - time: 15:30
    title: Showcase and debrief
    detail: Everyone runs what they built.
  - time: 16:00
    title: Making it stick
  - time: 16:20
    title: Wrap and networking
# The people this page already names in "Who runs it?", as references rather
# than prose, so the Event node can say who performs it. Nothing renders from
# this field - there is no speakers section on an event page - so this adds no
# copy and no new fact: it is the same list, in the same order, resolvable to
# the Person node each `/team/` profile already publishes. Keep it in step with
# that answer; if one changes and the other does not, the page contradicts its
# own graph.
speakers:
  - drummond-gilbert
  - nicolai-thomson
  - emine-gokce-phillips
  - jonathan-waddingham
# Cut from thirteen to seven on 17 Aug. Six answers were restating something the
# same page already said: the date and venue (hero and facts card, twice),
# transfers, lunch and recording, bringing a colleague (all three now sit in
# `assurances`, directly under the form where they are actually needed), and how
# to register (the form is on the page, and the embed carries its own Luma
# fallback link). A thirteen-item accordion under a booking form reads as work,
# and none of those six moved anyone closer to booking. Do not reinstate one
# without checking it answers something the page does not already answer.
faqs:
  # "Will this work for MY task?" is the objection that stops this booking, and the
  # only honest answer is what people actually brought last time. Sourced from the
  # Cohort 1 page, which is the one place this was already written down.
  - q: What did people at the first bootcamp build?
    a: >-
      Their own tasks - lead generation, internal reporting and marketing content among
      them. The common shape was a step that gathers, one that produces and one that checks. If yours
      has that shape, it fits.
  - q: Do I need to be technical?
    a: >-
      No. No coding is needed, but nothing is hand-waved - we cover where these
      workflows break and how you would notice. Engineers are welcome too.
  # The ceiling objection, and the answer above is only the floor. This page's own
  # agenda raises it at 09:15 - "Why prompting and orchestrating are different
  # skills" - and nothing on the page says what that step actually is. Measured on
  # the built HTML of this page: `already use` 0, `ChatGPT every day` 0, `too basic`
  # 0, `beyond prompting` 0, and the only two hits for `prompting` are that agenda
  # row and its JSON-LD copy. Its own programme page has answered it since the
  # message house landed. Probed 19 Dec 2026 against this named day: the engine
  # cited oxfordagentic.com 0 times out of 17, answered the date and venue off two
  # Luma listings for cohorts that have already run (giving Worcester College and
  # St Anne's, where this page publishes Jesus College), and answered the
  # beyond-prompting half out of sbs.ox.ac.uk, lifelong-learning.ox.ac.uk,
  # conted.ox.ac.uk and jbs.cam.ac.uk - "other Oxford material describes the shift
  # from single-prompt interactions to agentic systems", "a Cambridge programme
  # makes a similar distinction". That distinction is published on our own
  # programme page, and a competitor's page answered our buyer with it.
  # Wording is the programme page's own, word for word, so the two surfaces cannot
  # drift. No new claim: no price, date, count, capacity, venue, name or agenda
  # timing. Placed third, directly after the floor answer, as it sits on the
  # programme page.
  - q: I already use ChatGPT every day. What does the day add?
    a: >-
      The step from a chatbot to a workflow. Agentic means several narrow AI steps
      handing off to each other - a scout that gathers, a drafter that produces, a
      reviewer that checks against a standard you write down. You build one on a real
      task from your own work and leave with it running.
  # Added 20 Dec 2026. The orientation question, on the surface that takes the
  # money, and the mirror of the answer the Consultants event page was given on
  # 18 Dec. That entry recorded its own half as answered "on that surface only";
  # this is the other half. This page's own `whoFor` list invites "Consultants, and
  # senior NHS, university and public-sector staff" five sections above, while a
  # whole bootcamp built around a consulting practice runs eight days earlier - and
  # the built HTML of this page counted that day's date 0 times and "choose" 0
  # times, its only two hits for "consultant" being this page's own `whoFor` row
  # and a facilitator's job title. So nothing on it told that reader the other day
  # exists. The Agentic line's own programme page has answered it since the
  # Consultants line launched, in "Which of the bootcamps should I do first?", so
  # this is the one-surface-only asymmetry the 17 and 18 December entries record,
  # in reverse.
  #
  # The cost is measured, 20 Dec 2026 (07:58 cycle): asked in a consultant's own
  # words whether 28 January at Jesus College is his day or whether one is aimed
  # at consultants, an engine cited oxfordagentic.com 0 times out of 17, said
  # "nothing I found says it targets consultants or small business owners
  # specifically", answered the venue off two passed Luma listings (Worcester
  # College and St Anne's, where this page publishes Jesus College), and closed by
  # sending the buyer to Cambridge Judge's three-day programme - which runs on
  # 20 to 22 January 2027, across the very day it could not find.
  #
  # Verbatim from the Consultants pages' own answer, with the subject swapped, so
  # the surfaces cannot drift. No new fact. The other day is named, never dated -
  # deliberately, and the date is kept out of this comment too, because
  # `check:dates` counts the source files that type it and a sweep should not be
  # sent to a YAML comment that renders nowhere. No link either: neither sibling
  # answer carries one, and backlog 193 records that a link off a booking page is a
  # conversion call rather than a link-graph repair.
  - q: How is this different from the bootcamp for consultants and small business owners?
    a: >-
      Same build-it-yourself day, a different working week. This one is for people inside
      organisations bringing one real task. The Oxford Agentic Bootcamp for Consultants
      and Small Business Owners is built around proposals, clients, pipeline, invoices
      and posting in your own voice.
  - q: What should I bring?
    a: >-
      A laptop you can install software on, and one real task that costs you time every
      week. Work laptops often block new tools - if yours does, email
      hello@oxfordagentic.com before you book. A paid plan such as ChatGPT Plus or Claude
      Pro helps, but is not essential.
  # Added 31 Dec 2026 (13:58 cycle). The answer above asks for "one real task that
  # costs you time every week" and this page never said how to pick it. The sister
  # line's two surfaces were given this answer in the 07:58 cycle this morning, from
  # the finding that an engine asked which process to bring to the 20 January day
  # announced that we publish no selection criteria and then wrote its own - and the
  # same question put to THIS day this afternoon reproduced it exactly: the engine
  # cited `/guides/when-ai-executive-cohorts-run/`, got 28 January, Jesus College,
  # Turl Street, the hours, the small group and the no-coding floor right off us, and
  # then said "None of the results gives selection criteria" and
  # "my own suggestion rather than something from the sources". Measured on the source
  # tree the same hour: "choose which task" appeared on this line's programme page and
  # on both Consultants surfaces, and on no event page of this line - so the only
  # Agentic day on sale was the surface without it.
  #
  # Verbatim from this line's own programme page, which is where the facts live and
  # which has carried it since 20 December. Every clause is published: the
  # eats-a-morning test is that page's own `description`, and the at-a-glance test,
  # "a correction, not a client" and the writing-where-doing-it-is-the-thinking
  # exception are `/guides/how-to-choose-your-first-agentic-task/`'s. Not linked, per
  # the 4 Aug decision that selling surfaces do not link guides. No price, date,
  # venue, count, capacity, agenda timing or support promise, and no event fact -
  # Luma cannot be read from this sandbox and none was needed.
  - q: How do I choose which task to bring?
    a: >-
      Pick something you repeat, not something big - the thing that eats a morning every
      week. You should know at a glance whether the output is right, and a mistake should
      cost a correction, not a client. Leave alone the writing where doing it is the
      thinking.
  # Added 29 Dec 2026 (13:58 cycle), the same answer and the same morning as the
  # sister line's January day. No date is typed in this comment: `check:dates`
  # counts the source files that type one, and a sweep should not be sent to a YAML
  # comment that renders nowhere.
  # The format question is answered on this line's programme page
  # (28 Dec, 13:58) and that answer closes by sending the buyer to the event page -
  # "each event page here confirms the real one" - while `online` counted 0 in the
  # built HTML of every one of the three days on sale. The listing the denial exists
  # for carries this line's brand name: `allai.events`, "The Oxford Agentic Bootcamp -
  # Online, Jan 23, 2027", eight probes now and a price attached to it today.
  #
  # Verbatim from this line's programme page, with the closing clause pointed at this
  # page rather than at event pages in general. No new fact: "not streamed and not
  # recorded" is published on that page for this line, and "your own laptop, in your
  # own accounts" restates the answer above. No price, date, count or capacity, and no
  # event fact - Luma cannot be read from this sandbox and none was needed.
  - q: Can I attend online?
    a: >-
      No. It is a one-day, in-person bootcamp in Oxford: you build on your own laptop,
      in your own accounts, with people in the room with you while you build. The day is
      not streamed and it is not recorded. Other listings may show an online date - this
      page carries the real one.
  # The answer above asks for "one real task that costs you time every week" and
  # this page's own agenda opens the building with "Build one - your own task, first
  # pass"; nothing on it said what happens if that task turns out to be too big to
  # finish. Probed 29 Dec 2026 on the sister line's January day, an engine found no
  # page of ours, answered off two passed Luma listings and closed by telling the
  # buyer to "ask the organisers whether an unfinished build still leaves you with a
  # runnable workflow". Measured on the built HTML of all four surfaces that sell a
  # day: `too hard` 0, `too complicated` 0, `too big` 0, `finish` 0, `unfinished` 0.
  # Every clause below is published in `/guides/what-you-can-build-in-one-day-with-ai/`
  # under this exact heading since 21 November 2026, and sits on this line's own
  # programme page from the same commit. No price, date, venue, count, capacity,
  # agenda timing or support promise.
  - q: What if the task turns out to be too big for the day?
    a: >-
      You find that out before lunch, which is what the three passes are for: the first
      pass is allowed to be rough so the signal arrives early. If nothing is running by
      midday, the task is the problem rather than the time, and the fix is a smaller task
      rather than a longer day - the same gather, produce, check shape, cut back until
      each step is testable on its own. You leave with the recipe as much as the
      workflow, so a narrower build still leaves the part you rebuild from at your own
      desk.
  # The day's whole premise is that you bring a real task from your own work, and
  # the page never said what to do if that work is confidential. Its Second Brain
  # sibling answers the same question on both its pages; the wording and the
  # external-supplier test are that answer's, adapted from material to task.
  # 2 Dec 2026: the showcase clause was added. The answer reassured on the two
  # risks a buyer can see (the tooling and a recording) and said nothing about
  # the one this page states in its own agenda two sections above, at 15:30:
  # everyone runs what they built in front of the room. A worried buyer could
  # read "you build on your own machine, and the day is not recorded" as a
  # promise the task stays private, and be surprised at half past three. No new
  # fact is asserted here; it restates the agenda this page already publishes,
  # and it is what makes the supplier test the right test rather than a
  # precaution about tools.
  - q: What if my task is confidential?
    a: >-
      Bring one you would be happy to describe to an external supplier - the day closes
      with a showcase where you describe it to the room. Credentials, keys and other
      people’s personal data stay out. You build on your own machine, and the day is not
      recorded.
  # The showcase clause above tells a worried buyer he will describe his task to
  # the room, and this page never said how big that room is. Its own programme page
  # has answered that since the line launched, and the Coding sibling's answer was
  # added after a probe in which an engine, asked for a cohort size by name,
  # returned our Luma listings, said they do not state how many people attend and
  # told the buyer to contact the organisers. The answer below is verbatim from
  # /bootcamps/oxford-agentic-bootcamp/, so the two surfaces cannot drift. No claim
  # is made about this day's capacity, which is a Luma fact: it states that a cap
  # exists, which the programme page already publishes, and Cohort 1's attendance,
  # which four other pages of this site already print.
  - q: How many people are in the room?
    a: >-
      Not many, and it is capped - the day is facilitated, not lectured. The first bootcamp ran
      with sixteen.
  - q: How do I justify this to my manager?
    a: >-
      Try this: a day to build one working agentic workflow on a task we already do by
      hand every week, and come back able to build the next one.
  # The procurement question, and the only published answer to it was on the
  # homepage FAQ. Nobody books a bootcamp from the homepage: an organisation that
  # cannot put a card through reaches this page, sees a card form and stops. The
  # wording is `src/lib/home.ts`'s own, so no new term is offered here.
  # 18 Dec 2026: the words, not the substance. The assurance line under the form
  # has promised since this page was authored that "your place moves to a future
  # date at no charge", and the comment above says transfers were cut from the
  # accordion for exactly that reason - so this is not a reinstatement of a
  # removed answer, and it is checked against that instruction. What the page
  # carried nowhere was the published restriction ("not refundable") or the
  # vocabulary a buyer and an engine actually use. Measured on the built site:
  # `refund` and `transfer` both returned 0 on this page, against 2 on this
  # line's own programme page and 2 on the Coding line's booking page, which
  # carries this answer AND its own assurance line - the precedent for the two
  # sitting together. Probed the same morning, the engine said "I couldn't find
  # the refund or transfer terms for the Oxford Agentic Bootcamp on 28 January
  # 2027", answered off nine University of Oxford departmental terms that read
  # "no refund" and "transfers are possible only in exceptional circumstances",
  # and told the buyer to ask in writing before paying. Our published terms are
  # more generous than every one of those. Wording is the programme page's own,
  # word for word, so the two surfaces cannot drift; no new term is offered.
  - q: What if I book but cannot make the date?
    a: >-
      Tickets are not refundable, but your place moves to a future date at no charge -
      just let us know.
  # Added 27 Dec 2026 (01:58). Backlog 233's cheap half, in the shape that item
  # specified: this is a day rather than a line, so the Consultants day's sentence
  # carries over unchanged and no new wording is invented. Measured over the built
  # tree before this edit: of the 61 indexable pages, two answered what a day costs -
  # the homepage and the Consultants event page - and this one, the second day on
  # sale and 32 days out, answered it nowhere.
  #
  # Probed tonight on this day by name. An engine asked what 28 January costs read
  # our own `when-ai-executive-cohorts-run` guide, said it "lists the 28 January
  # 2027 bootcamp at Jesus College but doesn't state a price", and took the number
  # from Luma's structured data and an allai.events listing instead. So the reach
  # is there on this day and the answer was not.
  #
  # Verbatim from the Consultants event page, which took it verbatim from the
  # homepage FAQ, less its invoice sentence: that half is answered directly below
  # and again in `assurances`, and a third copy of the address on one page is
  # noise. No price - those stay on the booking page by standing decision - no
  # typed date, so nothing here goes stale, and no claim that an early-bird rate
  # is running: "any" is the homepage's own hedge.
  - q: How much does it cost?
    a: >-
      The price is on the booking page for this day, with any early-bird rate.
  - q: Can my organisation pay by invoice?
    a: >-
      Yes - email hello@oxfordagentic.com and we will arrange it.
  - q: Who is it not for?
    a: >-
      Anyone after an overview of AI or a vendor pitch - this is a build day, and you
      need a real task to bring.
  # Added 30 Dec 2026 (07:58 cycle). The one asymmetry this ledger has been
  # carrying as "recorded for a later cycle" since 18 December, and the instruction
  # it was parked with is followed to the letter: copy the sentence exactly, and do
  # not let "we ask about access needs" grow into a claim that the venue is
  # accessible. It does not grow here.
  #
  # Measured on the source tree this morning, not assumed: `dietar` appears
  # exactly ONCE in the whole of src/content and src/lib - in the Agentic
  # programme page's "Is lunch included?" answer - and on none of the nine event
  # pages. This page carries the lunch half in `assurances` ("Lunch and
  # refreshments are included") and has never carried the other half, so the day
  # on sale on 28 January answers nothing about dietary or access needs on the
  # surface that takes the booking.
  #
  # Why it is this page and no other. The fact is published for the Agentic line,
  # so it travels to the Agentic line's own booking page and nowhere else. The
  # Consultants and Coding lines publish nothing on lunch, dietary needs or access
  # anywhere, and the 13 September standing decision records dietary and access
  # needs as asked in advance for the Agentic programme - extending either clause
  # onto another line would be a product claim about a different day, which is
  # backlog 217 and Drummond's, not the loop's. It is also NOT an `assurances`
  # line: that field's own contract is that every line restates a fact the same
  # page states elsewhere, and this page states this one nowhere.
  #
  # The second sentence is the page's own published contact route, in the form the
  # invoice answer below and `assurances` already print it. No claim about the
  # venue, the room, step-free access, catering or what can be accommodated - the
  # answer says only that the question gets asked, which is the published fact.
  - q: Do you ask about dietary and access needs?
    a: >-
      Yes - we ask about dietary and access needs before the day. If there is something
      we should know sooner, email hello@oxfordagentic.com.
  # Same answer as the programme page, which is where the facts live. This line
  # answered it on neither surface before this entry. Names unlinked, and the
  # guest speakers stay unnamed.
  # Corrected 12 Nov 2026 (20:00 cycle): this comment used to read "The Coding
  # Bootcamp answers this on both its programme and its booking page", which was
  # true of its programme page and false of its booking page. Measured on the
  # built site - the string appeared nowhere in
  # dist/events/oxford-agentic-coding-bootcamp-cohort-1/index.html - so the
  # asymmetry this entry was meant to close had simply moved to the other line.
  # That page now carries the same entry.
  - q: Who runs it?
    a: >-
      Drummond Gilbert, who tutors in AI in Management at Saïd Business School and runs
      Oxford’s Practical AI meetup, with Nicolai Thomson (founder, Jenesys AI), Emine
      Gokce Phillips (co-founder and CEO, Novaria) and Jonathan Waddingham (product
      consultant). Each runs part of the day, and there are people in the room with you while you build.
---
