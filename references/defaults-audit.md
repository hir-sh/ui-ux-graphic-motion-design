# Defaults audit: decisions, not defaults

Run this once after the programmatic checks and before the [scored review](review.md). It answers one question the scorecard does not ask directly:

> Which elements here are inherited defaults rather than decisions, and what would replace them with something that could only belong to this subject?

A default is any element that arrived from the tool, the template, the component library or the current trend instead of from the brief: the audience, the subject, the brand, the content or the task. Defaults are not automatically wrong. Conventions users rely on, platform patterns and an existing design system are decisions too, made earlier and for reasons. The audit finds the elements nobody chose.

This is not a ban list. No pattern is a finding by itself. A finding requires evidence that an element does no job here, carries no link to the subject, or stacks with other unexamined defaults until the whole reads as interchangeable. Removing every default only reaches "clean". Clean and forgettable is not the goal; specific is.

## When to run it

Scale it to the surface. Landing pages, posters, social graphics and brand work get the full audit. Dashboards and product UI get a narrower one, focused on invented or decorative data, container inflation and status decoration. A small fix inside an established design system, a strict brand template or a form flow governed by convention may need only the swap test below. Respect user limits and opt-outs, as with the review.

## Who runs it

Prefer a fresh sub-agent with isolated context, using the host mechanism in the [review protocol](review.md#choose-the-hosts-available-reviewer). The agent that built the design is the worst judge of its own defaults: it chose them because they looked professional. Give the auditor the brief, source facts, brand constraints, the artifact and check evidence. Omit the builder's rationale and suspected flaws. The auditor does not edit, score or spawn further agents. If delegation is unavailable, run the same pass yourself and label it a self-audit.

The audit is one pass. It does not count as a review round, and it does not loop. The main agent adjudicates, fixes what is confirmed, reruns affected checks, and only then requests the scored review on the cleaned candidate. Do not pass the audit report to the reviewer; fresh eyes should meet the work, not the audit.

## Start from measured signals where available

For web work, take the audit signals from the `web-check.cjs` report (see [checks](checks.md)) and give them to the auditor: font-size and color counts, eyebrow candidates, pill badges, card nesting, gradients, inert affordances, infinite animations, near-miss edges and numeric claims. Sensors find candidates; they do not judge them. Every flagged signal needs a disposition in the report — keep, justify, remove or replace, with a reason — and the review script enforces that none is silently ignored. Unflagged inventories still inform the stack test: several counts just under their thresholds can cluster into the same generic whole.

## The five tests

Apply these to the most prominent elements first: the opening composition, headline treatment, imagery, containers, copy claims, data displays and motion.

1. **Swap test.** Cover the logo and name. Replace the subject with an unrelated one. What still works unchanged? Those elements are candidates, not verdicts. What breaks is probably a decision worth keeping.
2. **Job test.** State the job each candidate does for this audience at this size: orient, prove, differentiate, invite action, carry rhythm. "It fills the space" and "it looks finished" are not jobs.
3. **Origin test.** Trace where the element came from: a property of the subject, real content, brand identity, a user need, a platform convention — or the tool's first suggestion. Only the last origin needs defending.
4. **Stack test.** Judge clusters, not single patterns. One label above a headline is a choice; a label, a glow, three icon cards, a sparkle and an invented statistic together announce that nobody decided anything. Report the largest generic cluster, not a laundry list.
5. **Replacement test.** For each confirmed default, propose what takes its place, drawn from the subject: its language, evidence, imagery, materials, rhythm, data or behavior. Removal alone is the answer only when the element has no job. A replacement borrowed from another trend is still a default.

Specificity can be quiet. A real number with a source, the actual workflow detail, a crop only this subject allows or a label in the audience's own words can carry more identity than a dramatic gesture. Never invent facts, statistics or endorsements to sound specific; invented proof is itself a default, and a blocker under the brief.

## Lenses, not bans

Use these categories to look, not to convict. The examples are prompts to investigate, drawn from what generative tools currently produce by default. They date quickly and mean different things in different contexts; presence is never the finding.

- **Composition.** A centered stack of label, headline, text and buttons; everything placed in cards; three equal feature columns; numbered sections with no sequence. Ask what reading order this subject actually needs.
- **Type and surface.** The tool's default typeface, an accent word styled for emphasis alone, a palette or glow chosen because it reads as "premium". Count the type sizes and roles; ask which ones earn their place.
- **Imagery and iconography.** Decorative icons that repeat the label, sparkle or status-dot decoration, stock imagery at a size too small to say anything. Ask whether the image is evidence, atmosphere or filler.
- **Copy and evidence.** Claims any competitor could make, superlatives without proof, statistics without sources, rhythm tricks that replace information. Ask what only this subject can truthfully say.
- **Interaction and motion.** Animation that decorates rather than explains, reveals and fades applied uniformly, controls that promise behavior they do not have. Ask what the movement communicates, per [motion design](motion.md).

## Report format

Return at most five findings, ordered by consequence, plus two summary lines. Each finding states:

- **Element and where:** the concrete component, phrase, crop or timestamp.
- **Default hypothesis:** why it looks inherited rather than chosen, including its stack partners.
- **Job:** what it actually does here, or that it does none.
- **Verdict:** keep, justify, remove or replace.
- **Replacement:** the subject-specific alternative when replacing, or the reason when keeping.
- **Test:** how to check the change, such as the swap test at thumbnail size or the first read without the logo.

Record one disposition per flagged sensor signal as `audit_dispositions` in the review JSON, so [review.py](../scripts/review.py) can verify none was ignored. Close with the **strongest specific gesture** already present, so revision protects it, and the **largest generic cluster**, so revision starts where interchangeability is loudest. A clean report is a valid result; never manufacture findings to justify the pass.

## Adjudication

The main agent checks each finding against the artifact and brief. Keep conventions that serve recognition, accessibility or an existing identity, and record why. Reject replacements that swap one trend for another, break a working task path or demand assets and facts that do not exist. Fix confirmed defaults before the scored review, rerun the affected checks, and keep the strongest verified version. Report the audit briefly with the review handoff: whether it was independent or a self-audit, what changed and what was deliberately kept.
