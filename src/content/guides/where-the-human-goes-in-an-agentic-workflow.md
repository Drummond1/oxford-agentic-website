---
title: "Where the human actually goes in an agentic workflow"
slug: where-the-human-goes-in-an-agentic-workflow
category: in-practice
seoTitle: "Human in the loop: where it belongs"
description: Most agentic workflows put the human in the wrong place, relaying text between tools. Where oversight belongs, where it is theatre, and when to move it.
capsule: >-
  A human belongs in an agentic workflow at three points: before anything
  irreversible or external happens, wherever the output is a judgement about a
  person, and at the standard the work is checked against. Anywhere else, a human
  in the loop is usually labour rather than oversight, and it costs the time the
  workflow was meant to save.
author: drummond-gilbert
publishDate: "2026-09-11T18:00:00+01:00"
updatedDate: "2026-12-17T20:00:00+00:00"
# The closer was repointed on 9 December 2026. The 3 December sweep put this
# paragraph into the past tense on the evening Cohort 4 ran, correctly, but left the
# forward half of the sentence as "the events page carries the dates currently on
# sale", a hub link, so the only dated and named day in the guide's one conversion
# sentence was a day that had gone. The replacement is this repo's own convention,
# already published on `claude-cowork-claude-code-or-codex`: name the day on sale
# where there is one, and point at the hub only where there is not. No fact is new.
# The same date, weekday and venue are typed on the Cohort 5 event file, the Agentic
# programme page and two other guides.
# Section added 12 December 2026 (02:00 cycle): "The action that gets approved
# once and happens twice". A GEO probe - how do I stop an AI agent sending a
# duplicate email or chasing the same invoice twice - came back with this site
# absent and the field written entirely for developers in idempotency-key terms
# (dev.to, DZone, c-sharpcorner, two vendor docs). Nothing across src/ held the
# concept: `twice` never appears about a repeated action, and `retry`, `retries`
# and `idempot` count 0 in the content. It belongs here rather than on
# `how-to-notice-when-an-ai-workflow-is-wrong` because nothing goes wrong: the
# approval was given once and was correct, and the repeat is downstream of it.
# No new fact, and no new internal link - the one page worth citing is already
# linked above, and the section says that guide answers a different question.
# Section added 15 December 2026 (02:00 cycle): "When the agent meets a case
# nobody told it about" - backlog 197, opened on 12 December and left for a cycle
# willing to take it as its whole change. A stated re-probe this cycle - what
# should an AI agent do when it hits a case it has not seen, stop and ask or
# guess - returned this site absent again, off a field of customer-support
# vendors (Salesforce, Zendesk, Intercom, Freshworks, Sinch, eesel, fin.ai) all
# answering live chat handoff, plus a declared blank: the sources "offer little
# on how to handle low-stakes, routine cases the agent has never seen". `escalat`
# counted 0 across every indexable page before this section. It belongs here and
# not on `scout-drafter-reviewer-pattern`, whose reviewer checks a finished draft
# against a standard: this is the step stopping before there is a draft at all.
# The three places above are where YOU put a human in advance; this is the step
# handing over at the moment it meets something it was not told about. No new
# fact, no new link.
# Link added 17 December 2026 (20:00 cycle): one sentence closing "What if every
# one of those three places is me?", pointing at the Consultants and Small
# Business Owners day, and that programme added to `relatedProgrammes`. Backlog
# 200 - that line sells the next day on sale of any line, and before tonight
# was reached from 1 of 32 guides in frontmatter and 2 in prose, against 23 and 26
# for the Agentic line - and its stated condition was a sentence in another guide
# that genuinely wants that day behind it. This is that sentence: the section is
# written for the one-person business, which is that day's published audience
# ("Independent consultants and advisers who run their own practice", "Owners of
# small businesses and small teams"). The contrast it draws is the programme
# page's own FAQ answer, "The Oxford Agentic Bootcamp is for people inside
# organisations bringing one real task. This one is built around proposals,
# clients, pipeline, invoices and posting in your own voice." No new fact, and no
# date is typed: the programme page always points at the day currently on sale.
relatedProgrammes:
  - oxford-agentic-bootcamp
  - agentic-bootcamp-for-consultants
---

"Keep a human in the loop" is the most repeated advice in agentic AI, and it rarely says where. So people put themselves in the obvious place: the middle. The first tool produces something, they read it, tidy it, paste it into the next tool, and carry on.

That feels like oversight. Mostly it is labour. You are acting as the cable between two steps, retyping context a workflow could have passed along itself, and the time you meant to save goes on that.

## Three places a human genuinely belongs

**Before anything irreversible or external.** Sending, publishing, paying, deleting, or anything a client will see. These are the actions where a mistake cannot be quietly corrected afterwards, so the workflow should stop and ask. Everything upstream of them - gathering, drafting, checking - can usually run on its own.

**Wherever the output is a judgement about a person.** Who to hire, who to chase, whose account to flag, what to say to someone having a bad month. A workflow can gather the evidence and draft the options. The decision stays with someone who can be accountable for it.

**At the standard.** This is the one people miss. The most useful human contribution to a workflow is often not approving its output but writing down what good looks like, so a review step can check against it. In the [scout, drafter, reviewer pattern](/guides/scout-drafter-reviewer-pattern/) that written standard is what the reviewer reads, and it is yours to write and to keep current.

## The test for any step

Ask one question of each step: if this were wrong, who would find out, and how late?

If the answer is "a client, next week", a human belongs before that step. If the answer is "the next step would catch it within seconds", the human is probably redundant there. If the answer is "nobody, ever", that is the dangerous case, and it is a monitoring problem rather than an approval one: [a workflow that fails quietly](/guides/how-to-notice-when-an-ai-workflow-is-wrong/) needs a check you run on purpose, not a person skimming everything.

## Approving everything is not the safe option

It feels cautious to review every output. In practice it decays fast. By the fortieth draft that was fine, you are clicking approve without reading, which gives you the look of oversight with none of the substance, and a false sense of safety on the day it matters.

Fewer checkpoints, placed where the risk actually is, get read properly. That is worth more than many checkpoints nobody reads.

## The action that gets approved once and happens twice

The first of those three places assumes the risk is that the wrong thing goes out. There is a quieter version in which the right thing goes out twice. A step that does not get an answer back from a tool will often try itself again, and trying again is the right instinct for reading something and the wrong one for sending, paying or creating it. The invoice reminder your customer did not need. The order placed a second time because the first confirmation was slow. Your approval was given once, and it was correct both times it was used.

A checkpoint does not catch this, which is why it belongs in a guide about where the human goes. You approved the send, so the second send sits downstream of the thing you were asked to agree to, and there is nothing left for you to refuse. Nor is it a monitoring problem in the usual sense, because nothing has failed: both runs did exactly what they were told, and the only evidence is in your customer's inbox.

What closes it is giving the step something to check before it acts, and that something has to sit outside the agent. A sent-items folder, a column on the row that says the job is done, a reference the other system will not accept twice: anything the workflow writes when it acts and reads before it acts. The agent's own recollection of the run does not count, because the repeat usually happens in a run that has lost its thread.

For one task, this is a question you can answer before you build anything. Before a workflow is allowed to do something you cannot undo, decide what it would look at to know the job was already done. If the answer is nothing, the step is not ready to run unattended, however good its output is.

## When the agent meets a case nobody told it about

Both of those are cases where the work was defined and the risk sat in the doing of it. The other half of the same decision is the case nobody defined: the invoice in a currency you have never been sent, the email that is three requests in one, the form with a field blank that every previous one filled in. The step has to do something, and it has two options. It can decide what you would probably have wanted, or it can stop and say what it found.

Left to itself it decides. A model asked to produce an answer produces one, and it is exactly as fluent about the case it is guessing at as about the forty it has handled before, which is why the output does not look any different when it is wrong. So stopping has to be granted in writing, as something the step is allowed and expected to do, and it needs saying as plainly as the rest of the instruction: if this happens, do not continue, hand it back.

Naming "this" is the hard part, and "stop if you are not sure" is not a trigger. It asks the step to assess its own confidence, which is the one judgement it is worst at. The conditions that hold are factual and checkable without judgement: a field it could not find, a value outside a range you set, more than one record that matches, a document that is not one of the kinds you listed. Each of those is something a step can test rather than feel.

Then say what stopping looks like, because a step that stops silently is a quiet failure in different clothes. Three parts are enough: what it was working on, how far it got, and the one thing it could not resolve. Support desks call this escalation, and theirs is a live conversation handed to a person who is already there. A workflow running on a Tuesday morning has nobody waiting, so what it leaves behind is all the handover there is.

The limit is the approval problem from earlier in this guide, reached from the other side. A step that stops at everything trains you to wave things through unread, and the queue it builds is the work you were trying to put down. Few conditions, written where the standard is written, and each one a thing that has actually happened.

## What if every one of those three places is me?

In a one-person business all three are, and that is the fair objection to everything above: the checkpoints are meant to buy safety, and each one spends the time the workflow was supposed to give back.

The test earlier in this guide is also the answer to this. What sets the number of checkpoints is not how many people you employ but how many people depend on the output. A draft nobody else relies on can run end to end and be read once at the finish; [the scout, drafter, reviewer split](/guides/scout-drafter-reviewer-pattern/) starts earning its keep from the moment somebody is going to ask you which step produced a particular sentence. Working alone moves that threshold. It does not remove it.

Two things follow. The standard is the part of this that never needed a second person in the room: what good looks like is written down once, and a review step can then check against it without you reading every line. And approval decay is worse on your own rather than better, because there is nobody else to notice that you have stopped reading what you are approving.

If the business is wholly yours - your own practice, or a small team - there is a day built around that week rather than around one task inside an organisation: the Oxford Agentic Bootcamp [for consultants and small business owners](/bootcamps/agentic-bootcamp-for-consultants/), which builds its workflows on proposals, clients, pipeline and invoices.

## Start tight, then move the human

On day one, it is reasonable to check more than you will eventually need to. You have no evidence yet about where the workflow goes wrong. As the evidence comes in - the steps that never fail, the ones that fail in the same way every time - move the human out of the first kind and towards the second.

The order matters. Gathering usually earns trust first, drafting later, and judgement about people arguably never. A workflow you trust in stages is one you can hand over in stages, which is far easier than handing over all of it at once.

## Where this gets practical

Deciding where the checkpoints go is much easier with a real task in front of you than in the abstract, which is why where to keep a human in the loop is part of the [Oxford Agentic Bootcamp](/bootcamps/oxford-agentic-bootcamp/) curriculum. You bring one real task, build the workflow against it, and decide in the room where a human needs to stay. The last one ran on [3 December 2026 at Worcester College](/events/oxford-agentic-bootcamp-cohort-4/), and the next is on [Thursday 28 January 2027 at Jesus College](/events/oxford-agentic-bootcamp-cohort-5/). No coding required, and nothing hand-waved.
