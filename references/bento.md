# Bento dashboards

**Use Bento by default for almost all dashboards.** Compose a shared grid of distinct, related regions. Let their spans, adjacency and internal density express what deserves attention, what belongs together and where to act. A table can occupy a whole band. A status and its explanation can share a small region. The same logic can produce a dense instrument panel or a generous personal overview. Preserve the product’s visual language.

**Depart for a concrete task advantage.** If the operator compares hundreds of records, give them a continuous table with persistent controls. If a route or event sequence must stay visible while investigating, use a map or timeline with an inspector. A single argument may need an annotated report. Keep a Bento overview and a dedicated work surface when both jobs exist. Follow an explicit brief or established product pattern. Name the comparison, continuity or action that a tiled treatment would harm.

## What to learn from the evidence

- **Perception.** [Palmer’s work on common region](https://pubmed.ncbi.nlm.nih.gov/1516361/) shows how enclosure can group elements. Apply this deliberately. A border separating the price from its billing period or the alarm from its threshold can imply the wrong relationship.
- **Observed practice.** [Bach and colleagues](https://arxiv.org/abs/2205.00757) reviewed 144 dashboards and documented recurring patterns. [Tableau’s census](https://www.tableau.com/research/publications/dashboard-zoo-census) modeled blocks and relationships across 25,620 Tableau Public dashboards. Treat these as design vocabularies. The Bento preference here is a working heuristic. Neither study establishes a universally superior layout.
- **Reading order.** [Tableau’s study of participant-generated reading sequences](https://www.tableau.com/research/publications/reading-order) identifies influences including salience, meaning and user context. Position alone cannot guarantee a sequence. Put a warning where someone starting at the affected value will see it.
- **Product precedents.** [Apple’s widget designers](https://developer.apple.com/videos/play/wwdc2020/10103/) expanded Weather with more information at larger sizes and recomposed News across sizes. [Shopify Analytics](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/overview-dashboard/using-the-overview-dashboard) connects summaries to reports and identifies unfinished periods. [Cloudscape](https://cloudscape.design/patterns/general/service-dashboard/dashboard-items/) puts item actions with their content. Borrow these decisions selectively. A promotional mosaic can emphasize novelty. A daily monitor benefits from stable locations, comparable marks and predictable controls.

## Compose from decisions

1. **Write the questions first.** For each region record who uses it, what changes their next action, what they must see alongside it and the smallest useful representation. If readers keep looking back and forth to match a value to its target, put both on the same plot. Remove a tile if losing it changes no decision, understanding or necessary navigation.
2. **Sketch competing arrangements.** Try a dominant view with adjacent context, a sequence of horizontal bands, or aligned peers under a shared heading. Mark the shortest path from signal to evidence to action. Choose the arrangement with the clearest relationships at wide and compact sizes. Preserve equal prominence for genuine peers. Avoid arbitrary asymmetry to fill holes.
3. **Allocate useful area.** Give a time series width for observations, a ranked list height for identifiable rows, a warning contrast and an immediate action. A huge number surrounded by empty space can overpower the trend that explains it. Area signals editorial priority unless it explicitly encodes quantity. Never imply relative magnitudes with arbitrary tile sizes.
4. **Align inside and out.** Share edges, gutters, heading baselines and action positions among peers. Align plotting areas after accounting for axis labels. Use tighter spacing within related groups. Try removing backgrounds first, then restore a divider or surface where ownership is ambiguous. Avoid nested cards, gratuitous icon badges, repeated gradients and a decorative sparkline on every total. Use [surface guidance](surfaces.md) for the actual theme.

### Examples to adapt

| Situation | Composition and behavior | Compact adaptation |
| --- | --- | --- |
| Operations lead checks service health | Keep current breaches beside latency against its threshold. Link each breach to affected services in a shared list. Keep the healthy state in the same location. | Lead with severity, duration and the affected service. Open the history at the same time range. |
| Analyst compares store performance | Use equal plots by region under shared controls, with an aligned variance table below. Selecting a region highlights its row. | If only one plot fits, put all regional variances in a ranked view before individual histories. |
| Learner returns to a course | Let the next exercise carry the action. Group recent feedback with the relevant attempt. Keep the weekly plan nearby. | Show the resume point with the feedback that changes the next attempt. Defer the full calendar. |

## Keep the evidence connected

Place shared account, period and filters above their scope. Mark local overrides at the affected panel. When a selection filters other views, identify the active selection and offer a visible reset. Carry context into drill-down, Back and any export. Verify that a summary and its records reconcile under the same definitions, timezone and permissions.

Keep units, denominator, comparison period and freshness attached wherever omission changes interpretation. Compare like elapsed periods. A change from 2% to 3% is one percentage point, a 50% relative increase. Preserve enough precision to decide which side of a threshold a value falls on. Match [axis scales](https://service-manual.ons.gov.uk/data-visualisation/guidance/axes-and-gridlines) and plot dimensions when inviting visual comparison. Two independently scaled sparklines can make a tiny fluctuation resemble a collapse. Provide a visible takeaway and [text or tabular equivalent](https://www.w3.org/WAI/tutorials/images/complex/) for essential chart information. See [charts and tables](pages.md) for encoding choices.

## Reflow by available space

Measure each region’s minimum usable width with real labels, controls, legends and padding. For equal tracks in a grid of inner width `W`, gap `g` and `n` columns, a span of `s` columns gets `s × (W + g) / n − g`. If that falls below the measured minimum, increase the span, reduce columns or change the representation. For example, two of four tracks at 960 px with 16 px gutters give 472 px. A plot needing 500 px must change. Allow rows to grow with wrapped content.

Use [container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries) where a sidebar or resizing changes available space. Adjust tick frequency, move labels or replace a chart while preserving the deciding comparison. [Kim and colleagues](https://arxiv.org/abs/2104.07724) examine tradeoffs between density and message across display sizes. Preserve logical [source order](https://www.w3.org/TR/css-grid-2/#order-accessibility). Avoid dense packing that separates visual and keyboard paths. If customization is useful, support keyboard operation, [single-pointer alternatives to dragging](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html), saved preferences and reset.

## Verify the implementation

Extend the [programmatic checks](checks.md) with task-specific assertions. Run them on rendered states using controlled fixtures.

- **Geometry.** Sweep actual container widths just below, at and above each transition, with the sidebar open and closed. Include [320 CSS px reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) for vertically scrolling web content. Measure each visible grid sibling with `getBoundingClientRect()` or the platform equivalent, check containment and minimum width for the active variant, and flag unintended intersections where both overlap dimensions exceed rounding tolerance. Compare intended shared edges and gutters. Inspect clipped descendants and chart labels separately. Confine necessary two-dimensional scrolling to the affected region.
- **Data and timing.** During loading reserve the expected space and keep pending totals distinct from zero. Test zero, no matches, missing samples, restricted access, partial coverage and a failed panel beside healthy ones. Identify stale values with their last successful update. Offer local retry or filter reset as appropriate. Delay request A, switch to B, resolve B then A. Assert that labels, numbers, chart and drill-down still describe B. Refresh while a row has focus and confirm the intended record stays selected.
- **Human check.** Inspect the first viewport and full page with long translations and extreme values. Navigate by keyboard and touch through filters, detail, return and recovery. Confirm details revealed on hover are also available by focus and touch. Ask a representative user to find an exception, explain its baseline and act. Record wrong turns or misreadings. A geometry pass cannot establish comprehension.
