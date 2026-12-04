# Search Console - 4 December 2026

The first fresh Search Console data the loop has had since 9 September 2026.

Read through Drummond's logged-in Search Console in a browser-attached session, not
through the export: `GSC_SERVICE_ACCOUNT_KEY` is still unset, so
`.github/workflows/search-console-export.yml` has now run ~30 times green and written
nothing. STATE.md task 4 is still the blocker, and until it is done a headless cloud
cycle still cannot do any of this.

Property `sc-domain:oxfordagentic.com`. Search type: Web.

**28 days, 5 Nov – 2 Dec 2026: 49 clicks · 876 impressions · 5.6% CTR · average position 9.**

**3 months, 3 Sep – 2 Dec 2026: 159 clicks · 2,690 impressions · 5.9% CTR · average position 8.9.**

## Pages - top 10 of 44 (28 days)

| page | clicks | impressions | CTR | position |
|---|---|---|---|---|
| / | 25 | 356 | 7% | 5.3 |
| /team/ | 6 | 64 | 9.4% | 8.0 |
| /bootcamps/second-brain-bootcamp/ | 5 | 56 | 8.9% | 10.6 |
| /bootcamps/ | 3 | 61 | 4.9% | 5.1 |
| /bootcamps/oxford-agentic-bootcamp/ | 3 | 60 | 5% | 7.6 |
| /team/drummond-gilbert/ | 3 | 10 | 30% | 4.9 |
| /events/ | 2 | 99 | 2% | 13.2 |
| /guides/scout-drafter-reviewer-pattern/ | 1 | 41 | 2.4% | 7.1 |
| /guides/how-long-to-build-a-second-brain/ | 1 | 4 | 25% | 3.2 |
| /guides/agentic-ai-for-finance-teams/ | 0 | 55 | 0% | 8.5 |

## The rule-4 page: /guides/agentic-ai-for-finance-teams/

Every named query on this page, filtered to the page, 28 days. The table is complete -
Search Console reported "1-3 of 3".

| query | clicks | impressions | CTR | position |
|---|---|---|---|---|
| is agentic ai worth it for finance teams | 0 | 28 | 0% | 9.2 |
| is agentic ai worth it for finance teams free | 0 | 4 | 0% | 10.0 |
| is agentic ai worth it for finance teams recommendations | 0 | 2 | 0% | 8.0 |

34 of the page's 55 impressions are named; the other 21 are anonymised. **100% of the
named demand is one question, and it is a worth-it question.** The page answered it - the
capsule says finance teams get the most from the repeated, evidence-heavy work around the
numbers rather than the numbers themselves - but neither the `seoTitle`
("Agentic AI for finance teams") nor the `description` ("The finance work that suits an
agentic workflow, the work that does not, and where human judgement has to stay.")
carried the verdict into the snippet. See this date's entry in IMPROVEMENTS.md.

## Zero-click queries with the most impressions (3 months)

| query | impressions | position | note |
|---|---|---|---|
| why does the scout playbook include a human review step? | 93 | 6.8 | /guides/scout-drafter-reviewer-pattern/ - next rule-4 candidate |
| oxford generative and agentic ai programme | 86 | 9.9 | not a phrase the site uses |
| agentic ai oxfordshire | 51 | 17.3 | excluded cluster - do not target |
| second brain vs note-taking | 37 | 38.0 | position 38; ranking is the constraint, not CTR |
| is agentic ai worth it for finance teams | 28 | 9.2 | addressed this cycle |

The Oxfordshire providers/consultants/services cluster accounts for 144 impressions and
0 clicks across six queries at positions 17–37. Drummond's standing decision is not to
target it while consultancy is under consideration. Recorded, not actioned.

## Read with care

- `/events/` has the second-highest impressions on the site at 2% CTR, which reads like a
  rule-4 candidate and is not one. Its average position is 13.2 - page two - where 2% is
  ordinary. Its title was changed on 13 September and CTR fell from 2% to 1.3%. Leave it.
- `get_page_text` returns a stale node on this app; the rendered view is the one to trust.
  Every figure above was read off the rendered table.
