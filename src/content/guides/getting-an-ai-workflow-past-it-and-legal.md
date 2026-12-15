---
title: "Getting an agentic workflow past IT, legal and your manager"
slug: getting-an-ai-workflow-past-it-and-legal
category: in-practice
seoTitle: "Getting an AI workflow past IT and legal"
description: The questions IT, legal and your manager will ask before an agentic workflow goes live, and how to have the answers written down before the meeting.
capsule: >-
  An agentic workflow that works on your laptop still has to be allowed to run
  inside your organisation. IT will ask what it touches and what it can do unasked.
  Legal will ask whose data it is and which terms govern it. Your manager will ask
  what it replaces and who owns it. Answer all three on one page before you ask.
author: drummond-gilbert
publishDate: "2026-09-13T08:00:00+01:00"
updatedDate: "2026-12-09T20:00:00+00:00"
# The closer was repointed on 9 December 2026. The 3 December sweep put this
# paragraph into the past tense on the evening Cohort 4 ran, correctly, but left the
# forward half of the sentence as "the events page carries the dates currently on
# sale", a hub link, so the only dated and named day in the guide's one conversion
# sentence was a day that had gone. The replacement is this repo's own convention,
# already published on `claude-cowork-claude-code-or-codex`: name the day on sale
# where there is one, and point at the hub only where there is not. No fact is new.
# The same date, weekday and venue are typed on the Cohort 5 event file, the Agentic
# programme page and two other guides.
relatedProgrammes:
  - oxford-agentic-bootcamp
# Opted in 7 November 2026. This guide genuinely is an FAQ and not an essay with a
# question in it: thirteen questions, grouped by who asks them, each answered in its
# own two or three sentences. They were set as bold paragraph leads until this date,
# so nothing could quote them and none of them carried an anchor; promoting them to
# `h3` changed the markup and not one word of the prose.
# Why it is worth quoting. "How do I get an AI agent approved by IT and legal at work"
# was probed on 7 November: nineteen results, and the field is vendor and
# governance-platform marketing almost all the way down (ThreatLocker, Kiteworks,
# Acceldata, gc.ai, Velt, enkryptai) with Reddit snapshots making up the rest. No
# institutional publisher owns it. The 02:00 cycle the same day probed "do I need to
# give an AI agent access to my email or CRM for it to be useful" and the engine
# flagged its own sources: "Vendor docs are biased toward their own products." The
# advice that field does offer - scope one job, name an accountable owner, let it draft
# and have a person send - is what this guide has said in plainer words since
# 13 September, under headings nothing could read.
faqFromHeadings: true
---

Building an agentic workflow that works is the part people expect to be hard. Then comes the next conversation: the one where it has to be allowed to run somewhere that is not your laptop.

Most of what is written about that conversation is written for the person on the other side of the table - the security lead with a seven-gate approval checklist. This is for the person asking. The questions are predictable, and turning up with the answers written down changes the meeting from a request into a review.

## What IT and security will ask

### What does it touch?

Every system, folder, inbox and tool the workflow reads from or writes to. Be specific. "Our shared drive" is a worry; "one folder of supplier reports, read only" is an answer.

### Whose access does it use?

A workflow running on your personal login can do everything you can do, which is far more than it needs. Expect to be asked for access scoped to the task alone.

### What can it do without asking?

Reading and drafting are one conversation. Sending, deleting, paying or changing records are another. If anything irreversible sits behind [a human checkpoint](/guides/where-the-human-goes-in-an-agentic-workflow/), say so up front.

### Which tool, and is it approved?

Check your organisation's list before the meeting, not during it. A workflow built in an unapproved tool is a rebuild, however good it is.

### How would you stop it?

Who can switch it off, and how quickly. The honest answer "I would turn off this one connection" is more reassuring than any description of how carefully it was built.

## What legal and data protection will ask

### Whose information goes through it?

Your own drafts and internal material are one thing. Named customers, staff records or anything about identifiable people is another, and data protection law applies to it however clever the workflow is.

### Which terms govern the tool?

Whether the provider can use your inputs for training and how long material is kept depends on the exact plan your organisation pays for. Read those terms first, and bring the relevant sentences rather than a summary of them. The same questions come up for [anything you store for AI to read](/guides/is-it-safe-to-put-company-documents-in-a-second-brain/).

### Does a client contract say anything?

Material a client gave you is governed by your agreement with them, not by your AI plan. If it is under a confidentiality clause, that clause decides.

### Who is accountable for what it produces?

Someone has to own the output. "The workflow" is not an answer anybody in legal will accept.

## What your manager will ask

### What does it replace?

The task, how long it takes now, and how often. Hours a week is the clearest currency, and it is the same number you need to [judge whether a pilot worked](/guides/how-to-run-an-ai-pilot-that-survives/).

### What counts as better?

Faster, fewer errors, or simply no longer the job nobody wants. Decide before it runs, so the judgement afterwards is not a matter of opinion.

### Who owns it, and what happens when they are away?

A workflow only one person understands is a single point of failure with a nicer interface. Name a second person who could run it, or at least switch it off.

### How would you know it had gone wrong?

Agentic workflows [fail quietly](/guides/how-to-notice-when-an-ai-workflow-is-wrong/), so "I would notice" is not enough. Name the check.

## Put it on one page

All of the above fits on one page, and writing it is most of the work. A single note covering what it touches, whose access it uses, what it can do unasked, whose data flows through it, what it replaces and who owns it lets all three conversations happen at once rather than in sequence.

Start with the smallest version that still earns its keep. A workflow that only reads and drafts, with a person sending the result, is far easier to approve than one that acts on its own. You can widen what it is allowed to do once it has a track record.

## Where this gets practical

The security and stakeholder questions that decide whether a workflow sticks are part of the [Oxford Agentic Bootcamp](/bootcamps/oxford-agentic-bootcamp/) curriculum, alongside building one. You bring one real task, build the workflow against it, and leave with a concrete plan for introducing it where you work. The last one ran on [3 December 2026 at Worcester College](/events/oxford-agentic-bootcamp-cohort-4/), and the next is on [Thursday 28 January 2027 at Jesus College](/events/oxford-agentic-bootcamp-cohort-5/). No coding required, and nothing hand-waved.
