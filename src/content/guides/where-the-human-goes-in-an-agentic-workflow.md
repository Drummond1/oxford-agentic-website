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
updatedDate: "2026-12-12T02:00:00+00:00"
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
relatedProgrammes:
  - oxford-agentic-bootcamp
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

## What if every one of those three places is me?

In a one-person business all three are, and that is the fair objection to everything above: the checkpoints are meant to buy safety, and each one spends the time the workflow was supposed to give back.

The test earlier in this guide is also the answer to this. What sets the number of checkpoints is not how many people you employ but how many people depend on the output. A draft nobody else relies on can run end to end and be read once at the finish; [the scout, drafter, reviewer split](/guides/scout-drafter-reviewer-pattern/) starts earning its keep from the moment somebody is going to ask you which step produced a particular sentence. Working alone moves that threshold. It does not remove it.

Two things follow. The standard is the part of this that never needed a second person in the room: what good looks like is written down once, and a review step can then check against it without you reading every line. And approval decay is worse on your own rather than better, because there is nobody else to notice that you have stopped reading what you are approving.

## Start tight, then move the human

On day one, it is reasonable to check more than you will eventually need to. You have no evidence yet about where the workflow goes wrong. As the evidence comes in - the steps that never fail, the ones that fail in the same way every time - move the human out of the first kind and towards the second.

The order matters. Gathering usually earns trust first, drafting later, and judgement about people arguably never. A workflow you trust in stages is one you can hand over in stages, which is far easier than handing over all of it at once.

## Where this gets practical

Deciding where the checkpoints go is much easier with a real task in front of you than in the abstract, which is why where to keep a human in the loop is part of the [Oxford Agentic Bootcamp](/bootcamps/oxford-agentic-bootcamp/) curriculum. You bring one real task, build the workflow against it, and decide in the room where a human needs to stay. Cohort 4 ran on [3 December 2026 at Worcester College](/events/oxford-agentic-bootcamp-cohort-4/), and Cohort 5 is on [Thursday 28 January 2027 at Jesus College](/events/oxford-agentic-bootcamp-cohort-5/). No coding required, and nothing hand-waved.
