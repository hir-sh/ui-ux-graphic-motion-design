# Programmatic design checks

Use checks that apply to the deliverable. Run commands from the skill folder or prefix each script path with its absolute location. Replace example inputs such as `./preview.html` with absolute paths to the candidate. Keep project-specific tests in the project's working directory. Put outputs in a fresh private temporary directory for each candidate, e.g. `proof=$(mktemp -d)`. Preserve the logs through review and never include private screenshots or internal reports in a public build.

**Use the available runtime.** The scoring, contrast and geometry helpers need Python 3.8+ and its standard library. The export checker also uses ffprobe. Browser checks have separate dependencies below. Use the local Python launcher and shell equivalents where necessary. File access, running commands, viewing screenshots and delegating work are separate capabilities. A host may support only some of them.

**Measure what can be asserted.** Before a run, translate the brief into observable checks. Use project tests for interactions, content, layout, brand tokens, responsive breakpoints and platform requirements. Extend tests for confirmed defects where practical. Derive fixtures from supplied facts. Never adjust expected values just to pass. If a tool is unavailable, use an equivalent local check or report the gap. A design spec alone supports checking its math and internal consistency, not claiming a working product.

The included commands return 0 for no flagged failure in scope, 1 for findings and 2 for invalid inputs or execution limitations. Inspect JSON, hints and incomplete checks even after a zero exit. Keep actual failures separate from review candidates and user-approved exceptions.

## Web

Use [web-check.cjs](../scripts/web-check.cjs) on a trusted local file or loopback preview you control. It opens fresh headless Chrome contexts and executes page code. Use a fixture without side effects. Keep credentials and live data out. For deployed sites, native apps, protected sessions or stateful tasks, use the authorized environment and existing test tools instead.

```sh
node scripts/web-check.cjs ./preview.html --out "$proof/web" --spacing --text "Reserve a seat"
node scripts/web-check.cjs http://localhost:3000 --out "$proof/compact" --reduced \
  --viewport 375x412 --viewport 700x778 --ready main --in-view '#reserve'
node scripts/web-check.cjs ./preview.html --out "$proof/dialog" \
  --trigger '#show-program' --modal '#program'
```

- Defaults to 320 × 700, 390 × 844, 700 × 778, 768 × 1024 and 1366 × 850 CSS pixels. Repeated `--viewport` replaces defaults. Add widths just either side of layout changes, near-square and short viewports. Run against realistic long content. `--ready` waits for a visible selector. Compare normal mode with `--reduced` where motion matters. `--spacing` adds a [text spacing stress test](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing). Inspect actual clipping, script applicability and reflow. Text resizing and touch need separate tests.
- Open PNGs and `report.json`. Inspect root horizontal overflow, broken images, page exceptions, missing requested strings and [axe-core](https://github.com/dequelabs/axe-core/blob/develop/doc/API.md) WCAG A/AA rule results. `--text` searches whitespace-normalized body text. It cannot verify artwork or visibility behind another layer. Review hints for offscreen or clipped elements, sub-24 CSS px bounds, lazy images and long animation. Intentional truncation, allowed target spacing and essential motion need judgment. Inspect incomplete axe results, frames and embedded content separately.
- Every web run carries design-default signals (`--no-audit` skips them for non-design checks): distinct font sizes, families and text colors; eyebrow candidates; pill badges; card-like containers and their nesting depth; gradients, shadowed elements, corner radii and gap values; decorative icons; inert affordances; animation and infinite-animation counts; near-miss sibling edges; numeric claims; distorted images. Signals are evidence for the [defaults audit](defaults-audit.md), not failures: each carries a count, examples and a `flagged` marker over a conservative threshold. A flagged signal needs a disposition, not automatic removal. The fixtures in `tests/fixtures/` show the expected contrast: `audit-slop.html` flags several signals, `audit-clean.html` flags none.
- `--in-view` checks one unique selector's initial bounds per occurrence at default spacing. Use only where the brief demands it. For **blocking** dialogs, supply a safe trigger and a panel selector. The test focuses the trigger, presses Enter, samples forward and reverse Tab, checks Escape and focus return, and captures an open screenshot. Check the focus trace. Browser chrome may take focus. Inspect visible focus and every control manually. Affirm full keyboard reachability, including the trigger, with a real task test. Do not apply a modal test to an intentionally nonmodal surface.
- The default scan covers the initial top document. Use flows below for subsequent states. It cannot certify accessibility, dynamic states, consistency across browsers, or design quality. Follow [WAI evaluation guidance](https://www.w3.org/WAI/test-evaluate/tools/selecting/) and [Playwright accessibility testing](https://playwright.dev/docs/accessibility-testing). For interaction changes add assertions for the intended outcome, cancellation, recovery, stale responses and focus as relevant. For motion verify the final state even when interrupted or disabled.
- Requires Node 20+, Chrome, Playwright Core and axe-core. The script looks under `~/.cache/ui-ux-graphic-motion-design/node_modules` or `$UI_UX_GRAPHIC_MOTION_DESIGN_DEPS/node_modules`, then in the skill's module search path. Set `UI_UX_GRAPHIC_MOTION_DESIGN_CHROME` to a compatible executable when needed. If missing and local setup is appropriate, the tested isolated setup is `npm install --prefix "$HOME/.cache/ui-ux-graphic-motion-design" --ignore-scripts --no-save playwright-core@1.66.0 axe-core@4.14.1`. No project dependency changes needed.

### Test the experience past the first screen

For implemented UI, trace the primary path through its **actual result**, one relevant branch and the way back. Cover newly created controls and changed secondary states. For a dashboard, open the tile's detail, change a filter, follow a row action and return. For a landing page, use the CTA, try an invalid input or empty search, recover, and reach a safe completion state. Use authorized test data, never a live commitment. For broad work, prioritize critical paths, sample repeated patterns and name what remains untested.

1. List intended actions and outcomes. Compare the inventory with real focusable controls. Look for inert affordances, missing outcomes, effectively hidden controls and clickable-looking decoration. A press effect or URL change alone proves very little.
2. Check rest, hover, keyboard focus, pressed and persistent selected states against their actual backgrounds. Ask whether the user knows what is actionable and what changed. A visible cue may come from shape, text, underline, position or a related surface. A tooltip should earn its space. Check its focus/touch alternative and whether the pointer can reach it. Check nested menus diagonally, dismiss the inner layer first and verify focus and scroll return.
3. For expanding details, compare the source, early movement and settled view. Can the viewer still point to the owner? Does closing restore context? Observe at real speed, reverse midway, try reduced motion, repeat with slow data and inspect the resulting state. Test short screens, edge triggers, large text and the on-screen keyboard as applicable.
4. Save the **before, active, nested and resulting** states, including failures. Feed these and the entry path to the reviewer. Review the weakest secondary surface as closely as the opening. Use [Playwright's user-visible testing guidance](https://playwright.dev/docs/best-practices) and [actionability checks](https://playwright.dev/docs/actionability) for project tests.

For the included web runner, write a small explicit JSON array for a safe local fixture. This example assumes a disclosure and a nested editor.

```json
[
  {"action":"hover","target":{"role":"button","name":"Actions"},"ms":200,"expect":[["visible","#actions"]]},
  {"action":"click","target":"#actions","expect":[["visible","#panel"],["attribute","#actions","aria-expanded","true"]]},
  {"action":"click","target":"#reassign","expect":[["visible","#editor"]]},
  {"action":"fill","target":"#owner","value":"Anna","expect":[["value","#owner","Anna"]]},
  {"action":"click","target":"#apply","expect":[["text","#status","Assigned to Anna"]]},
  {"action":"key","key":"Escape","expect":[["hidden","#panel"],["focused","#actions"]]}
]
```

```sh
node scripts/web-check.cjs ./preview.html --out "$proof/path" --flow path.json --viewport 1280x800
node scripts/web-check.cjs ./preview.html --out "$proof/tap" --flow touch.json --touch --reduced --viewport 390x844
```

- Change selectors, actions and outcomes to match the real product. Review the steps before execution. Use `tap` instead of click for the touch path, omit hover and test the equivalent access. `--touch` enables touch input in Chromium, not a physical device. Run `--modal` separately.
- [Flow runner](../scripts/flow.cjs) targets unique selectors or exact role/name pairs. Additional actions include `focus` and `observe`. Optional `ms` allows a particular sample delay, never proof of a motion duration. Expect predicates retry for up to about three seconds. Prefer a positive assertion alongside disappearance. `text` checks a substring. `attribute` and `value` require exact strings. A missing target satisfies `hidden` so first prove it opened.
- Inspect `steps`, PNGs, violations and incomplete results for each step. The runner records sampled before/after styles, target bounds and checks the rendered state. An unchanged style can mean the cue lives on an icon or child. A changed value alone cannot prove perceptible feedback. Use real playback for continuity and separate tests for rapid interruption. The flow halts at a missed expectation. `--spacing` stresses the initial page separately.
- Add `--tiles 'main > article'` with a selector for peer modules on Bento dashboards. The report records bounding boxes and possible overlaps. Check alignment, gutter rhythm, actual content fit, small-screen ordering and priorities visually. Neither equal heights nor a fixed number of tile sizes is a quality requirement.

## Color and export

Use [contrast.py](../scripts/contrast.py) for final opaque sRGB foreground/background pairs, including state variants. See [thresholds and exceptions](surfaces.md). For images and video check local contrast behind the actual text area across time, avoiding antialiased edge pixels. Use [media-check.py](../scripts/media-check.py) with [ffprobe](https://ffmpeg.org/ffprobe.html) for local exports.

```sh
python3 scripts/contrast.py fff 15605a 13766a
python3 scripts/media-check.py cover.png --size 1080x1350 --frames 1 > "$proof/still.json"
python3 scripts/media-check.py reel.mp4 --size 1080x1920 --fps 30 --seconds 8 \
  --frames 240 --codec h264 --audio yes > "$proof/reel.json"
```

Only assert specified properties. `--max-bytes` sets a file limit. Frame counts require decoding. Duration tolerance defaults to 0.05 seconds, adjustable with `--tolerance`. FPS checks the reported average within 0.001, not constant cadence. Ignore nominal rates for stills. Dimensions reflect the first video stream after right-angle rotation. Confirm non-square pixels, additional streams, unusual formats and orientation visually. Audio presence cannot verify loudness, content or sync. Play back the encoded result.

## Crops, overlays and timing

Use [layout-check.py](../scripts/layout-check.py) when the editor, rendering code or creative brief supplies measurable geometry. Export real bounds from layers or rendered frames. Mark estimates as planning checks. Avoid estimating pixel-perfect coordinates by eye. Use one JSON file per placement. Example for an illustrative 240-frame clip with a reserved strip on the right and a two-second stable title minimum at 30 fps.

```json
{
  "size":[1080,1920], "frames":240,
  "safe":[60,180,960,1420], "avoid":[[920,540,160,900]],
  "layers":[
    {"id":"title", "box":[100,600,760,140], "span":[12,132], "minFrames":60, "separate":["date"]},
    {"id":"date", "box":[100,800,540,100], "span":[90,240]}
  ]
}
```

Run `python3 scripts/layout-check.py placement.json > "$proof/layout.json"`. Rectangles are left, top, width, height in canvas pixels. Only list critical layers that must fit. Optional `safe` defaults to the full canvas. `avoid` marks exclusions. `separate` names layers that must not intersect while both are visible. Touching edges are allowed. Spans include the first frame and exclude the last. Omit timing for stills. Set minima from the brief or agreed reading budget. For movement, sample at the frames where bounds change or use conservative envelopes. Verify stable readability separately from animation time.

## Review decision

Use the [review protocol](review.md). Example after a second review, with only the latest check results.

```sh
python3 scripts/review.py "$proof/r1.json" "$proof/r2.json" --check "$proof/web/report.json"
```

Pass all rounds in order and repeat `--check` for each current web, layout or media report. A web report without audit signals fails validation, so the sensors cannot be skipped by omission. When it contains flagged signals, the latest review JSON must carry `audit_dispositions` — one `{signal, verdict, reason}` entry per flagged signal, with verdict `keep`, `justify`, `remove` or `replace` — or the script reports the missing disposition as a failure. Keep the contrast log and project test results alongside. Exit 1 indicates issues or unverified areas, including at the round limit. Exit 2 requires inspecting inputs or a failed tool. A stop decision ends additional reviewers. It never excuses a known defect. The script checks structure, material findings, exact repeats and the supplied round count. It cannot verify the reviewer's judgment, launch agents, enforce host behavior or detect a discarded history. Treat semantically repeated findings and lack of progress as stop signals too.
