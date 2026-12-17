---
title: "Agentic workflows fail quietly. Here is how you would notice"
slug: how-to-notice-when-an-ai-workflow-is-wrong
category: in-practice
seoTitle: "How to notice when an AI workflow is wrong"
description: Software fails loudly. An agentic workflow fails by handing you a confident answer that is wrong. Four checks that catch it before anyone else does.
capsule: >-
  An agentic workflow rarely breaks in a way you can see. It returns something
  plausible, in the right format, at the right time, and quietly stops being correct.
  Noticing takes deliberate checks rather than attention: a written standard, a known
  answer you re-run, a spot-check habit, knowing which step failed, a standard you
  update when your own process changes, and a copy of a step’s wording before you
  rewrite it.
author: drummond-gilbert
publishDate: "2026-08-17T09:00:00+01:00"
updatedDate: "2026-12-17T14:40:00+00:00"
# 17 Dec 2026: one section added, "Do you repair a workflow that has become a
# mess, or start again?". An answer-engine probe for whether to fix or rebuild a
# workflow that has been patched too many times came back over a field of
# twelve Fiverr gigs, three Upwork service listings, a Make community thread
# and Freelancer.com - freelancers selling the repair, with no institutional
# publisher and no platform vendor writing about its own product in it - and the
# engine said plainly it found no authoritative guide specific to AI workflows.
# Winnable on this site's own test. The gap is the second half of a clause this
# page already carried: "a workflow you cannot decompose is one you can only
# throw away and rebuild" states the test and stops there, and nothing here or
# on the pattern guide said what the rebuild should change, or that a rebuild in
# the same shape reproduces the same fortnight. Nothing needed a fact the site
# does not hold: the decomposition test is this page's fourth check, the dated
# copy of a step's wording shipped here on 11 December, the narrow-steps shape
# is the pattern guide's own argument, and the written standard is this page's
# first check. `patch` and `start again` counted 0 across the 32 guides before
# this section; the three `rebuild it` hits are all the recipe sense - rebuilding
# at your own desk the thing you built in the room - and none is the buyer's
# sense of scrapping one that has gone wrong.
# 13 Dec 2026: one section added, "Who notices while you are on holiday?". An
# answer-engine probe for who watches automated workflows during two weeks of
# annual leave came back with the engine declaring no single answer, over a field
# of automation vendors and listicles with no institutional publisher in it. The
# gap is real and narrow: every check on this page assumes somebody is present to
# run it, and `annual leave`, `holiday`, `pause` and `usage limit` all counted 0
# across the 32 guides. It is not a fourth cause of failure - it is the one
# context in which the absent failure is a workflow that stops rather than one
# that lies. Nothing here needed a fact the site does not hold: the unattended
# test and the named second person are both already published and linked.
# 12 Dec 2026: set, not authored. This page carried three question `h2`s and no
# `FAQPage` node. All three arrived in the last four days - the changed process
# (9 Dec), the instruction you edited yourself (11 Dec, 08:00) and the run where
# nothing moved (11 Dec, 20:00) - and each was written because an answer engine
# had no answer to it. Eleven guides already emit the derived node; this one was
# never opted in because when the flag was built on 30 October it had none.
# Measured on the built tree first: 3 question headings, 9 `h2`s, 0 `FAQPage`.
# Nothing visible changes and no sentence is restated - `faqsFromQuestionHeadings` reads
# the rendered page, so the node can only say what the page already says.
faqFromHeadings: true
relatedProgrammes:
  - oxford-agentic-bootcamp
---

Ordinary software has the decency to fail loudly. It throws an error, the page breaks, something turns red, and you know. An agentic workflow does not do that. It hands you a document in the right format, at the right time, of the right length, that is confidently and quietly wrong.

That difference is the whole problem. Nothing alerts you, because from the machine's point of view nothing went wrong: every step ran and produced an output. The failure is in the content, and content has no exit code.

## Why the odds get worse as you add steps

A workflow of narrow steps is more reliable than one clever prompt, which is the reason the pattern is worth learning. But it comes with arithmetic worth understanding: the steps multiply rather than average. Each stage is mostly right, and "mostly" compounds down the chain, so a longer pipeline is less trustworthy end to end than any single step in it looks.

This is not an argument for fewer steps. It is an argument for a check at the end, and for keeping the chain no longer than the job needs.

## Four things that actually catch it

**Write the standard down before you build.** The most useful artefact in the whole workflow is a paragraph describing what a good output looks like: what it must contain, what it must never do, what would make you send it back. Without that written down, the reviewer step has nothing to check against, and "does this look right" quietly becomes "does this look like the last one".

**Keep one input whose answer you already know.** Run it through occasionally. If the output drifts, something upstream has changed - a model update, a source that reorganised itself, a document that is no longer where it was. This is the cheapest early warning available, and almost nobody sets one up.

**Spot-check on a schedule, not on a feeling.** Confidence in a workflow grows faster than its reliability does. After a fortnight of good output the temptation is to stop looking, which is exactly when a silent change starts costing you. One in ten, every week, opened properly.

**Know which step failed, not just that it did.** When something is wrong, the useful question is which stage produced it: did the scout gather the wrong material, did the drafter ignore good material, or did the reviewer wave through something it should have caught. A workflow you cannot decompose is one you can only throw away and rebuild.

## What if the process changed and the agent did not?

Every check above is looking for something outside the workflow to move: a model update, a source that reorganised itself, a document that is no longer where it was. The harder case is the one where nothing outside moved. You did. The business now does the job a different way, the agent is still doing exactly what it was told, and the instruction is the thing that has gone wrong.

The known-answer check cannot catch this, and it is worth being precise about why. That check compares today's output against an answer you already know, and after a process change the answer you already know is the old one. So the agent passes. It reproduces the previous right answer faithfully, and the previous right answer is no longer right. You get an all-clear, which is worse than having no check at all, because you believe it.

What catches it is not a cleverer test but somebody owning the written standard. That standard - the paragraph describing what a good output looks like - is [yours to write and to keep current](/guides/where-the-human-goes-in-an-agentic-workflow/), and a change to how the work is done is a change to it. Keep it current and the known answer can be re-pointed: you change what good looks like, you change the input you keep, and the test starts failing in the way it should. Leave it and the standard goes on describing a process the business has stopped following.

So the habit is a small one. When you change how the work is done, change the standard with it, and replace the known answer you keep. The question to ask of a workflow is not only whether something has broken, but whether the thing it is checked against still describes how you work.

## What if you changed the instruction and the output got worse?

The checks above look for something to move underneath a workflow that is still being told the right thing. This is the other case, and it is the ordinary one: you read a fortnight of output, decided the drafter was too formal, rewrote that step, and the next run came back worse in a way you cannot quite name. Nothing underneath moved. You did, and the wording you replaced is gone.

The known answer catches this one, which is worth saying plainly because the process change above is the exact opposite. There the test hands you a false all-clear. Here what good looks like has not changed and the input you keep has not changed, so a worse output fails on the first run and says so. The check does its job. What is usually missing is the way back.

So take a copy of a step’s wording before you change it, dated, kept wherever the written standard lives. That is the whole of the discipline: when an edit makes things worse you paste the old wording back, instead of trying to reconstruct from memory what you took out. People who build with code get this without thinking about it, because [a repository is the undo button](/guides/why-the-code-an-agent-wrote-is-not-live/) for anything an agent changed. A workflow made of prompts and written standards has no repository behind it, so the copy you took is the only undo it has.

Change one step at a time while you are at it, for the same reason the arithmetic above matters: two edits in one run leave you guessing which of them cost you.

## What if nothing changed and the answer did anyway?

Both cases above have a cause you can name: something underneath moved, or you did. The third has neither. You put the same input through the same workflow twice, with no model update, no reorganised source and no edited instruction, and the two outputs are not the same.

That one is not a fault, and it is worth separating from the others before you go hunting for a culprit. These tools choose their words by probability rather than by rule, so a second run can take a slightly different path through the same job. Phrasing moves. Two paragraphs swap places. A sentence turns up that was not in the first version.

It matters because it changes what the known answer can tell you. Compare today's output with the one you kept word for word and it will fail every week for reasons that have nothing to do with whether the work is right, and a check that cries wolf is a check you stop running. What the comparison has to hold fixed is the decision rather than the wording: which reconciliation breaks reached the top of the list, which figure got quoted, which clause got flagged, whether anything was promised to a customer that you would not promise yourself. The words are allowed to differ. The decision is not.

So before you trust a new workflow, put the same input through it several times and read the set rather than the one. If the wording moves and the decision holds, you have something you can rely on. If the decision moves, you have found the step where the judgement has been left to the model, and judgement is the thing to take back: a fixed rule, a calculation done outside the model, or a person. That is far easier in [narrow steps you can test one at a time](/guides/scout-drafter-reviewer-pattern/) than in one long prompt, which is the other reason to build it that way.

## Who notices while you are on holiday?

Every check above assumes somebody is there to run it. The spot-check, the known answer, the question about which step produced the wrong sentence: each of those is something a person does on a Tuesday morning, and a fortnight away is a fortnight in which none of them happens. That is worth sorting out before you go rather than on the Monday you get back.

Sort the workflows first, into the ones that may run while nobody is watching and the ones that should stop. The test is the same one the rest of this guide turns on, and it is not about how good the workflow is: it is whether anything leaves the business without a person reading it. A workflow that drafts into your own folder can run all fortnight and be read on your return. One that sends, files, pays or replies to a customer cannot, and for two weeks the honest answer is usually to switch that step off and let the work queue up behind it.

Then name the person who can switch the rest off, and tell them where the switch is. Naming [a second person who could run it, or at least stop it](/guides/getting-an-ai-workflow-past-it-and-legal/) is the reassurance to give IT and legal when a workflow is approved. A holiday is the fortnight when it stops being a formality and gets used.

And expect the failure you are absent for to look different from the three above. Those are all a workflow that carries on producing something, confidently and wrongly. What tends to happen while nobody is there is the opposite: it produces nothing at all, because a connection needed re-authorising, an allowance ran out, or a source moved. No output is wrong, because there is no output, and nobody downstream is waiting for it loudly enough to tell you. A short daily note saying what ran, sent somewhere a colleague also reads, catches that where no amount of checking the output can.

When you are back, do not treat the quiet fortnight as a verified one. Spot-check the period you were away before you act on anything that came out of it.

## Do you repair a workflow that has become a mess, or start again?

Three of the cases above end in an edit, and enough edits in a row produce a fourth question. The workflow still runs. Nobody can say what any particular change will do to it. Every fix seems to cost something somewhere else, and the honest description of it is no longer a workflow but an accumulation. Go looking for an answer to that and what you will be offered is somebody's time to come and fix it. There is a cheaper question to ask first, and it is the fourth check above turned into a decision.

Can you say which step produced the sentence you are unhappy with? If you can, this is a repair. That step has a standard written down, you have a dated copy of the wording you replaced, and the work is to change one thing and run it again. A local fault is worth fixing locally, however long the list of them has become.

If you cannot - if the truthful answer is that the whole thing is one long instruction and the output is simply worse than it used to be - then there is nothing to repair, because there is no step to repair. What wants rebuilding is not the wording. It is the shape: [the same job split into narrow steps you can test one at a time](/guides/scout-drafter-reviewer-pattern/), each with a standard of its own. Rebuild it in the shape it already has and in a fortnight you will be reading this paragraph again.

A rebuild is also less daunting than it sounds, for a reason worth saying out loud. The part of the first build that took the thinking was deciding what a good output looks like and where in the job the work actually sits, and if you wrote that down you still have it. You are not starting from nothing. You are starting from a specification you have already tested against real work for weeks, which is more than you had the first time.

## What good failure looks like

A workflow that fails well is one that stops rather than guesses. If the source document is missing, the honest output is "I could not find the input", not a confident summary of nothing. Most of the design work in a reliable pipeline is deciding, in advance, what each step should do when its input is not what it expected.

That is unglamorous and it is most of the difference between something you use on Monday and something you abandon by Thursday.

## Where this gets practical

None of this needs code, and none of it is hypothetical - it is the part of a build that people skip when they are excited, and the part they wish they had not skipped a month later. At the [Oxford Agentic Bootcamp](/bootcamps/oxford-agentic-bootcamp/) the review step is built alongside the workflow rather than after it, because a pipeline without one is a draft generator that nobody is checking. No coding required, and nothing hand-waved.
