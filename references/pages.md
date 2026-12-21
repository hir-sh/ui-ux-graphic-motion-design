# Landing pages and dashboards

Identify why someone arrived and what evidence they need next. A visitor considering a purchase and an operator clearing a queue need different levels of density. For controls, navigation, responsive behavior and recovery see [interaction design](interaction.md).

## Landing pages

Use [landing page art direction](art-direction.md) to choose the creative concept alongside this content strategy.

**Reconstruct the arrival.** Someone from an ad may need confirmation of a specific offer. A returning visitor may need pricing or sign-in immediately. A homepage serving several audiences may need a clear set of paths. Preserve the promise and terms of the referring link. Use the audience's vocabulary. See [NN/g’s homepage research](https://www.nngroup.com/articles/homepage-design-principles/), [USWDS landing patterns](https://designsystem.digital.gov/templates/landing-page/) and [GOV.UK on interface writing](https://www.gov.uk/service-manual/design/writing-for-user-interfaces).

**Write before arranging.** Draft a concrete headline naming the outcome or subject, a useful qualification and an action whose label predicts the destination. Put cost, constraints or commitment near the decision. “See available dates” is accurate for a calendar. “Book now” suggests the person can complete a booking. Keep needed secondary paths visible with less visual emphasis.

| What removes uncertainty? | Opening composition to try | Failure to avoid |
| --- | --- | --- |
| Seeing the product work | Feature a real workflow in a legible crop beside a short promise. Show an input and the resulting change. | A device mockup within a mockup so small that the proof disappears. |
| Feeling the event or place | A dominant scene or expressive title with event name, place, date and action grouped on a stable edge. | Date and ticket link hidden in a rotating banner or burned into a distant poster. |
| Understanding a high-stakes service | Clear eligibility and requirements, a direct first step and a credible source of help. | A promotional full-screen hero pushing the actual task out of reach. |
| Choosing between offers | Align differentiating features, prices, terms and exclusions. Put actions with the correct option. | Hiding an alternative, using fake urgency or preselecting a costly add-on. |

**Sequence by question.** Write the unresolved question after each section. For example, “Does it handle my file?” → sample import with actual limits → “Can I reverse it?” → preview and rollback → “What does it cost?” → terms and action. Drop filler. Place verifiable evidence beside the claim it supports. Use quotes, client logos, figures and ratings only when supplied or substantiated. If evidence is missing, narrow the claim or show a labeled illustration of the process.

**Vary pace with purpose.** A detailed demonstration can follow a spacious opening. A comparison may need a continuous grid. A single quote earns space when it answers a genuine doubt. Avoid repeating centered titles and interchangeable three-card rows for unlike material. Keep a shared edge or type rhythm across changes. Repeat an action when the reader has gained a reason to take it.

**Prove it on a phone.** Choose what survives first, then crop or reorder. A headline followed by a demonstration and the action may read better than stacking the entire desktop text column before the image. Keep headings and focus order meaningful. On the web use [responsive crops](https://web.dev/articles/responsive-images), reserve dimensions, provide [purposeful alternatives](https://www.w3.org/WAI/tutorials/images/decision-tree/) and avoid [lazy-loading the likely largest initial image](https://web.dev/articles/optimize-lcp). Test the page with a slow asset and follow the primary action to its actual destination within the authorized scope.

**Worked repair.** A repair studio opens with “Redefining excellence”, a stock bench photo and three identical links. Given a real instrument repair service, try “Flute and clarinet repairs in Bristol”, a close view of a pad being seated and “Check workshop availability”. Show turnaround and what to bring if known. The exact work, service area and next step now carry the opening. Check whether a visitor could identify all three from the first view.

## Admin products and dashboards

Use [Bento](bento.md) as the default dashboard composition. Choose the content and emphasis of the regions by the decisions below.

**Start at the decision.** Identify the role, time horizon, comparison, action threshold and consequence of being wrong. Agree on what each count includes. Choose the surface that lets people act. The UK Government Analysis Function covers [when to build a dashboard](https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-building-and-managing-dashboards/) and [how to test one](https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-testing-dashboards-for-design-and-accessibility/).

| Primary task | Give the most space to | Keep alongside |
| --- | --- | --- |
| Monitor for exceptions | Current state, severity and breaches ordered by urgency | Thresholds, data freshness, owners and drill-down |
| Work through a queue | Filtered list or table with clear row identity | Search, saved views, selected count, next action |
| Investigate change | Trend or breakdown with comparison period | Definitions, filter scope and access to records |
| Communicate one finding | Annotated chart or concise report | Context, source, limitations and a route to detail |

**Make metrics interpretable.** State units, time range, timezone where consequential, comparison baseline, denominator and last successful refresh. “Refund rate 4%, up 1 percentage point from 3%” distinguishes absolute change from relative growth. A higher number can be worse. Show direction and meaning explicitly. Distinguish zero, missing, delayed, partial and restricted. Avoid comparing a partial day with a complete day without warning.

**Map scope.** Align page filters above all affected views. Place a local filter within its view. Surface active constraints and a reset. Preserve context through drill-down, Back and refresh. Never silently carry an action across a changed selection. Identify stale panels separately if one request fails.

### Choose the encoding

For precise comparison prefer position on a common scale. This follows the perceptual experiments revisited by [Heer and Bostock](https://idl.uw.edu/papers/crowdsourcing-graphical-perception). Use [ONS guidance on axes](https://service-manual.ons.gov.uk/data-visualisation/guidance/axes-and-gridlines) and [color](https://service-manual.ons.gov.uk/data-visualisation/colours/using-colours-in-charts) for implementation.

- **Rank or magnitude.** Use sorted bars with a zero baseline unless category order is meaningful. For tightly clustered values use a labeled dot plot on a clear scale. A truncated bar exaggerates small differences.
- **Change over time.** Use lines for continuous developments and columns for distinct period totals. Show gaps for missing observations. A line scale may start away from zero when clearly labeled and appropriate to the question. Use matched scales for comparable small multiples. Avoid dual axes that imply arbitrary correlation.
- **Composition.** Use a 100% stacked bar for relative shares, showing totals separately when they matter. For exact comparisons across groups, align the segment of interest or use separate bars. A simple part-to-whole graphic suits a rough impression with few parts.
- **Distribution or relationship.** Try a histogram with meaningful bins or a scatterplot with both variables and units labeled. Inspect outliers and overplotting. Avoid inferring causation.
- **Exact lookup.** Use a table. Avoid charts whose key values exist only on hover. Give charts a useful name, takeaway and access to values or a fuller text equivalent. See [WAI complex images](https://www.w3.org/WAI/tutorials/images/complex/).

Use a single quiet series color plus emphasis when one exception matters. Use distinguishable categories for unordered groups, ordered lightness for magnitude and a diverging scale only around a meaningful reference. Directly label where space allows. Preserve meaning without hue. Keep gridlines weaker than marks and necessary labels readable. Remove decoration that distorts length or area.

### Make the table do work

- Anchor row identity at the start. Order columns by the scanning task. Align comparable numbers, units and precision. Keep repeated row actions in a stable place. Use a [semantic table with associated headers](https://www.w3.org/WAI/tutorials/tables/). For sorting use a button in the header and expose [the current sort](https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/).
- Separate table-wide, row and selection actions. Show “12 selected on this page” versus “All 246 matching records selected” before a bulk operation. Explain partial failure and preserve a route to the failed rows. See [Carbon’s data table patterns](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines).
- On compact screens preserve the needed comparison. For single-record action, promote identity, status and the deciding value into a short list with details. For cross-row analysis, retain column alignment, allow scoped horizontal scrolling and keep row identity visible when space permits. Stacking every cell into cards makes comparisons expensive.
- Test long names, negative amounts, multiple currencies, hundreds of rows, no results and a background refresh while selecting. Keep focused rows stable when live updates arrive.

**Worked repair.** A dispatch screen gives four totals and a pie chart equal space above late jobs. If the task is dispatching, lead with “7 jobs overdue” linked to the filtered queue. Sort by lateness with promised time, owner and action in aligned columns. Put overall volume behind the trend view. Check whether the operator can find the oldest unassigned job, inspect it and return to the same queue.
