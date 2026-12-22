---
name: ui-ux-graphic-motion-design
description: Design, implement, refine, or critique visual work for UI and UX, websites, landing pages, mobile apps, Bento and admin dashboards, posters, social posts, Instagram Reels, and motion graphics. Use for art direction, layout, typography, color, interaction patterns, deep interaction testing, accessible states, animation, web implementation details, programmatic design checks, a defaults-versus-decisions audit, and independent scored review. Skip for code-only changes with no design decisions.
---

# UI, UX, Graphic & Motion Design

Make the audience's next observation or action deliberate. Preserve the user's medium, facts, brand, accessibility needs and deliverable. Use the existing design system and assets where appropriate. Apply this alongside the tools for the requested format.

**Before delivery**, use the [checks](references/checks.md), [defaults audit](references/defaults-audit.md) and [independent review loop](references/review.md) below. If you are the delegated auditor or reviewer, perform only that pass, return the requested report and stop. Never spawn another auditor or reviewer.

## Use the current host

Resolve links from the file containing them. Script commands use the directory containing this SKILL.md as their base, even when the project is elsewhere. Pass absolute paths to the project and temporary proofs. Load the named files directly even if the host lists only a sample. Use the host’s available tools and permissions. If a capability is missing, use the equivalent checks you can perform and disclose what remains unverified.

## Load the relevant guidance

Use the smallest set that covers the decisions. For a new composition start with visual design. For a targeted fix go straight to the affected topic. Read references individually so the final checks stay in view.

| Decision | Reference |
| --- | --- |
| Art direction, typography, imagery, grids, proportion, whitespace and grouping | [Visual design](references/visual.md) |
| Palettes, gradients, contrast, nested radii, borders, shadows and dark themes | [Color and surfaces](references/surfaces.md) |
| Desktop and mobile navigation, overlays, flows, forms, input and recovery | [Interaction design](references/interaction.md) |
| Dashboards and admin workflows | [Bento](references/bento.md) and [tables, metrics and charts](references/pages.md) |
| Landing pages | [Art direction](references/art-direction.md) and [narrative and actions](references/pages.md) |
| UI feel, hover, tooltips, submenus, expanding detail and spatial continuity | [Interaction feedback](references/feedback.md) and [exercising real paths](references/checks.md) |
| Posters, Instagram posts, carousels, covers, crops and Reel delivery | [Graphic and social formats](references/social.md) |
| Transitions, microinteractions, animated graphics, timing, reduced motion and playback | [Motion design](references/motion.md) |
| Implementing web UI: stable geometry, optical text, fluid sizing, truncation, gap ownership, translucent surfaces | [Implementation details](references/implementation.md) |
| Inherited defaults versus deliberate decisions before review | [Defaults audit](references/defaults-audit.md) |

Combine by task. A Reel needs social and motion. An animated settings dialog needs interaction and motion. Follow links to external sources for evidence or to verify changing specs as needed. Treat standards within their stated scope, platform guidance within its ecosystem, and aesthetic recipes as starting points to test.

## Choose a direction from the brief

- **Dashboards.** Default to Bento. Give related regions a common grid, vary their spans by what needs attention or room, and connect each summary to its evidence or action. Keep a continuous queue, map or comparison intact when splitting it would make work harder. Bento determines relationships. The product determines styling.
- **Landing pages.** For open briefs explore an expressive option and a genuinely different composition. Try a headline as the image, purposeful maximalism, raw structural typography, an editorial sequence or an interactive demonstration. Choose for the subject, voice and decision. Rework an opening that could fit an unrelated brand unchanged. Carry the idea into the next section and interaction. No style is compulsory.
- **Interactive work.** Design the experience after activation alongside the first view. Show which control caused a change, where the related detail lives and how to get back. Build and test the deeper states that the brief promises. Match feedback to input and consequence.

These are design preferences. Reward fit, craft and clear behavior over conformity to an example. Honor existing identity and explicit user direction.

## Work from intent to proof

Scale this adaptation of the [Design Council Double Diamond](https://www.designcouncil.org.uk/resources/the-double-diamond/) to the assignment. For a small edit preserve the surrounding design. For a critique inspect the supplied work first and return specific prioritized corrections. For creation or implementation produce the actual requested work.

1. **Discover.** Inspect the brief, real content, assets, current screens or frames, audience, destination and technical constraints. Identify the hardest case, such as a long name on a phone, a critical error or a subtitle over moving imagery. Ask only for a material unknown that cannot reasonably be resolved. Keep smaller assumptions explicit when they affect the result.
2. **Define.** Form one sentence internally. “When [audience] sees this at [size or situation], they should notice [subject], understand [message] and be able to [action].” Emotional effect can itself be the goal. Sort content into first read, supporting evidence, detail and dispensable material. For a flow map entry → decision → action → feedback → recovery. For time-based work map the opening, change and landing. Use the audience's language. Never invent proof, product capabilities or endorsements.
3. **Explore.** For open briefs compare genuinely different thumbnail compositions or flows before polishing. Vary reading order, point of view, scale, density or narrative, beyond palette changes. Choose against the brief, smallest format, asset quality and legibility. Show alternatives only if useful or requested. Turn taste words into visible decisions. “Precise” might mean shared baselines, aligned decimals and sharply cropped tools. “Intimate” might mean an eye-level portrait, warm reflected light and a short first-person line.
4. **Build.** Set major shapes and type with representative content first. Assign reusable roles to styles, states and motion. Draw a distinctive feature from the subject. A concert series might use the rhythm of its score to set the composition. Remove generic treatments that compete with it. Prototype the riskiest layout, interaction or beat before repeating it across the set.
5. **Inspect and revise.** Render or preview the actual result when possible. Check the first read at a glance and at thumbnail size, then inspect at delivery size. Run a precision pass over the rendered result: hunt near misses — edges that almost align, gaps that are almost equal, optically uncentered icons or glyphs, awkward line breaks and state colors that almost match. Align exactly or make the difference unmistakably intentional; the in-between reads as accidental. Follow the intended action or play through the edit. Use the verification process below to revise. If a check is unavailable, state the gap accurately. A walkthrough cannot establish user preference or conversion lift. For evidence use [realistic tasks with representative users](https://www.gov.uk/service-manual/measuring-success/usability-benchmarking-a-website-or-whole-service).

## Verify before delivery

For design work created, changed or evaluated with this skill, apply this process once across the assignment before the final answer. Follow user limits and opt-outs. For a simple informational question without a design to assess, answer directly.

1. **Measure.** Run the applicable [programmatic checks](references/checks.md) against the actual candidate, including existing project tests. Inspect the proofs below. Fix and retest confirmed failures. Keep measured results separate from heuristics.
2. **Audit the defaults.** For web work take the audit signals from the web-check report in [checks](references/checks.md), then run the [defaults audit](references/defaults-audit.md) once: which prominent elements are inherited defaults rather than decisions, and what subject-specific element replaces each confirmed one? Prefer a fresh sub-agent; otherwise disclose a self-audit. Adjudicate findings, fix confirmed defaults and rerun affected checks. The audit does not score and does not count as a review round.
3. **Get an independent critique.** Follow the [review protocol and rubric](references/review.md). Explicitly spawn a fresh specialist sub-agent with isolated context for each round when supported and authorized. Give it the actual artifact, brief, relevant skill guidance and current evidence. Require scores with observations for brief, hierarchy, craft, use, access and delivery. Keep sole editing responsibility with the main agent. If delegation is unavailable, perform and disclose a self-review.
4. **Act on evidence.** Validate the scorecard with [review.py](scripts/review.py), or apply the same rules manually if execution is unavailable. Adjudicate findings, fix confirmed issues and rerun affected checks. Request another review only after a material change worth verifying. Stop when accepted, stalled, or after **at most three rounds total**. Keep the strongest verified version. Report actual coverage, scores and outstanding limitations concisely. A clean tool report alone cannot certify visual quality.

### Match the proof to the medium

- **Responsive UI.** Inspect rendered screens at compact, wide and difficult intermediate widths. Check the first viewport and the full page. Exercise the main path and consequential branches with appropriate inputs. Inspect hover, focus, selection, nested views, errors, cancellation and return. Test touch when relevant. Give the reviewer evidence beyond the initial screen. Code review alone cannot show clipping, poor reading order or misplaced emphasis.
- **Static graphics.** Compare all variants side by side, then read the smallest delivered version without zoom. Check crop, copy, image quality and contrast. For flat sRGB pairs use [the contrast checker](scripts/contrast.py) as described in [Color and surfaces](references/surfaces.md).
- **Motion.** Check the opening, busiest transition, final hold and loop or interruption. Test the actual pace. A contact sheet reveals composition but cannot verify timing or audio.

## Diagnose before decorating

| Symptom | First intervention | Verify |
| --- | --- | --- |
| Everything shouts | Remove competing accents and equally bold headings. Keep contrast readable. | The eye finds the intended entry, then the next item. |
| Meaning disappears without boxes | Re-group by task, align edges and vary gaps. Restore boundaries where containment matters. | Labels still belong to the correct values and actions. |
| Looks polished but interchangeable | Run the [defaults audit](references/defaults-audit.md). Replace the largest generic cluster with specific language, evidence, imagery or a motif drawn from the subject. | Cover the logo. What still identifies this work? |
| Fits the mockup only | Test real extremes, then change wrapping, order, disclosure or crop before shrinking type. | No lost task, fact, subject, focus ring or caption. |
| Almost aligned, feels accidental | Run a precision pass at delivery size. Share the edge, equalize the gap role or separate clearly; check optical centering, line breaks and state colors. | Neighbors and other sizes keep the same relationships, not just one width. |
| Motion delays the task | Let feedback begin immediately. Overlap related movement, shorten travel and remove waits. | Repeat, interrupt and try reduced motion or muted playback as applicable. |

Separate blockers (unreadable content, misleading data, inaccessible or broken actions) from hierarchy problems and optional polish. For critiques tie each high-priority observation to an effect, a concrete change and a way to check it. For finished work lead with the result, important choices and actual verification. Keep internal process out of the artifact.
