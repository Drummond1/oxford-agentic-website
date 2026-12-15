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
updatedDate: "2026-12-10T08:00:00+00:00"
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
summary: Bring one real task from your own work and leave with an agentic workflow running against it.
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
  The Oxford Agentic Bootcamp runs for one day, in person, on Thursday 28 January 2027 at Jesus College, Oxford. You bring one real task from your own work and leave having built a
  working agentic AI workflow against it, so the routine runs itself and the hours go back
  into the work only you can do. A small group, facilitated rather than lectured.
# Deliberately unset. The published cap has to match whatever Luma will actually
# sell, and re-syncing a number across two event files, two programme pages, the
# About page and four guides every time the ticket limit moves is how the site
# came to promise twenty-five while Luma sold ten. Say "small cohort" instead.
# capacity: 25
# Each line restates a promise this page already makes further down, moved to
# where it is actually needed. Nothing new is offered here.
assurances:
  - If 28 January stops working, your place transfers to a future date at no charge.
  - Lunch and refreshments are included, and you leave with the workflow rather than a recording.
  - Bringing a colleague or two? Email hello@oxfordagentic.com and we will arrange it.
whoFor:
  - Founders, directors and C-suite building with AI, not reading about it
  - Graduates of Oxford AI executive education who want the hands-on follow-through
  - Consultants, and senior NHS, university and public-sector staff
  - Anyone who uses AI daily but has never chained several steps together
  - Engineers who build AI for a living - several came to the first bootcamp
whatYoullBuild:
  - A working agentic pipeline running on a real task from your own work
  - A review step that checks its own output, so it compounds rather than single-shots
  - A written recipe, so you can rebuild and extend it on Monday
agenda:
  - time: 09:00
    title: Registration and coffee
  - time: 09:15
    title: Welcome and framing
    detail: Why prompting and orchestrating are different skills, and what today is actually for.
  - time: 09:35
    title: Anatomy of an agent pipeline
    detail: Built live in front of the room, on a real example - scout, drafter, reviewer.
  - time: 10:15
    title: Build one - your own task, first pass
    detail: Facilitated. Everyone gets to a rough working pass, however untidy.
  - time: 11:30
    title: Guest session
    detail: A working practitioner on how they use this daily.
  - time: 12:15
    title: Build two - add a review step
    detail: Push the pipeline past single-shot by giving it something that checks its own work.
  - time: 13:00
    title: Lunch
  - time: 13:45
    title: Guest session
    detail: AI coding and agentic tooling in practice.
  - time: 14:15
    title: Build three - the real thing
    detail: Apply it properly to the task you came with. This is the one you take home.
  - time: 15:30
    title: Showcase and debrief
    detail: Everyone runs what they built, and says what they will use it for next week.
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
  - q: What did people at the first bootcamp actually build?
    a: >-
      Real tasks from their own work rather than a set exercise, so they varied. The
      ones that surfaced in the room were lead generation, internal reporting and
      marketing content. The common shape was a step that gathers, a step that produces
      and a step that checks, handing off to each other. If your task has that shape,
      it will fit the day.
  - q: Do I need to be technical?
    a: >-
      No, and that is not the whole answer. No coding is required and the day is
      facilitated in the room, so nobody spends it stuck on setup. Nothing is
      hand-waved either: part of the day goes on where these workflows break, how you
      would notice and what you constrain. Engineers are welcome, and several people
      who build AI for a living came to the first bootcamp.
  - q: What should I bring?
    a: >-
      A laptop, and one real task from your own work that currently costs you
      meaningful time each week. That task is what you build against all day. A paid
      plan such as ChatGPT Plus or Claude Pro gets you more out of it, but it is not
      essential and we make sure everyone can take part either way.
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
      You choose the task, so a useful test is to bring one you would be comfortable
      describing to an external supplier, and leave the rest out. Credentials, keys and
      other people’s personal data do not belong in an AI workflow in any form. You
      build on your own machine, and the day is not recorded. It does close with a
      showcase, where you describe your own workflow to the room, so apply the supplier
      test to what you will say out loud as well as to what you type. That still leaves
      most of the tasks that cost you a morning every week.
  - q: Can I install software on my work laptop?
    a: >-
      Worth checking before you book. Corporate and government devices often block new
      tool sign-ups, and the day involves setting things up on your own machine. This
      caught people out at the first bootcamp, so it is better found now than at 09:30 on the
      day. If your laptop is locked down, email hello@oxfordagentic.com and we will
      work out what you need beforehand.
  - q: How do I justify this to my manager?
    a: >-
      If you need to put it in an email, this is the version that survives being
      forwarded: a day out to build one working agentic workflow on a task we already
      do by hand every week, and come back able to build the next one without help.
      Pricing is on the booking page, so the numbers are easy to attach.
  # The procurement question, and the only published answer to it was on the
  # homepage FAQ. Nobody books a bootcamp from the homepage: an organisation that
  # cannot put a card through reaches this page, sees a card form and stops. The
  # wording is `src/lib/home.ts`'s own, so no new term is offered here.
  - q: Can my organisation pay by invoice?
    a: >-
      Yes. Pricing and the booking form are on this page. If your organisation would
      rather pay by invoice than book on the form, email hello@oxfordagentic.com and we
      will arrange it.
  - q: How big is the group?
    a: >-
      Small, and capped. The first bootcamp ran with sixteen. The day is facilitated rather than
      lectured, which stops working in a large room. The exact number of places left is
      on the booking page.
  # Published on the homepage FAQ and nowhere else, while this is the page that
  # takes the booking. Same wording, with this page's own `whatYoullBuild` recipe
  # line and `assurances` recording line in front of it.
  - q: What happens after the day?
    a: >-
      You leave with the workflow running, plus the written recipe for rebuilding and
      extending it on Monday, rather than a recording. You also leave with the group:
      everyone in the room has built the same thing, people stay in touch afterwards,
      and you hear first when the next one is on - reunions and build sessions,
      editions for particular functions, and the free meetups. Some of those are paid
      and some are free. It is an upside rather than a reason to come.
  - q: Who is it not for?
    a: >-
      People who want a conceptual overview of AI - this is a build day, not a briefing.
      Anyone who cannot bring a real task from their own work, because the whole day
      runs against one and without it you get a demonstration instead of an outcome.
      And anyone expecting a vendor or platform pitch, because no tool is being sold.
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
      consultant). Each runs part of the day, and the day is facilitated rather than
      lectured, so there are people in the room with you while you build.
---
