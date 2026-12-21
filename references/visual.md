# Visual composition and typography

Use this guide to give the work a recognizable point of view, make relationships visible and refine the final setting. Treat the examples and dimensions as experiments. The last section identifies specific web accessibility criteria.

## Give the subject a visual language

Find a property of the subject that can organize the piece. Think of a tangible action, constraint, place or artifact. Translate it into decisions about scale, rhythm, type and framing. “Premium” alone supplies none of these decisions.

| Material in the brief | Direction to try | What keeps it usable |
| --- | --- | --- |
| A chamber concert built around call and response | Answer a large phrase with a quieter reply on a second axis. Repeat the interval in image crops or cuts. | Give names, date and venue a stable reading edge. |
| A tool for reconciling payments | Borrow the precision of a ledger. Establish a continuous line of amounts and pair disputed entries with their evidence. | Keep normal rows quiet. Let the differences interrupt the pattern. |
| A hand-thrown ceramics collection | Crop close enough to show throwing marks. Echo the lip of a vessel in the curve of a display letter. | Show a whole vessel with scale context where someone chooses the item. |

For a family of pieces, decide what stays recognizable and what changes. Keep the same title proportions, information placement or image treatment while varying the subject, scale or rhythm. [Pentagram’s Public Theater campaigns](https://www.pentagram.com/news/the-public-theater-2016-2017-season-campaign) show how a recurring typographic identity supports different seasonal ideas. Borrow the method while developing original forms.

**Choose where to bend a convention.** A title can break the grid to express friction while the timetable below it stays exact. A distinctive illustration can carry an empty state while the next action remains a familiar button. Pick which layer carries personality. If it also needs to convey precise information, test the most demanding reading case before committing.

**Turn references into decisions.** When supplied with visual examples, identify what the user values in them. Compare the ratio of empty to occupied space, strongest contrast, type texture, crop distance, material and tempo. Translate the relevant relationships to the new content. If references conflict, decide which governs which part. A museum catalog might guide the opening and a booking system the checkout.

## Compose at the scale of the whole frame

1. **Rank the content.** Write the intended first impression, next discovery and detail worth returning to. For a comparison, the set of aligned alternatives can be the primary subject. For a poster, the image and name might read as a single unit.
2. **Test shapes before details.** Reduce the work to a thumbnail or replace the copy with blocks of comparable visual weight. Compare a compact central mass, an asymmetric split or a continuous field as the brief warrants. A small isolated dark mark can compete with a large pale image. Check faces, saturated accents, badges and empty space along with type size.
3. **Choose the dominant relationship.** Center for a frontal, formal encounter. Offset to make room for a gaze, movement or reply. Use repetition to invite comparison. Break the rhythm where a change matters. Symmetry can feel static in a fast sequence and wonderfully still at its close.
4. **Edit the competition.** If the wrong item wins, first reduce competing weight, detail or isolation. Increasing every important element eventually flattens the hierarchy. Check the result again with real content. Check the distribution of shapes at thumbnail size, then inspect legibility at reading size. See [NN/g on visual hierarchy](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/).

**Rule of thirds.** Try placing a horizon on a third or a face near an intersection of a 3 × 3 division. Compare with a central crop and a more extreme crop. Pick the version that best protects the subject and supports the text. [Amirshahi and colleagues](https://www.uniklinikum-jena.de/anatomie1_media/Inhalte/AmirshahiARTP2014-font-14.pdf) found only a weak association between subjective adherence and aesthetic ratings in their photograph experiment. This is a placement heuristic. It gives no prescription for font selection, type sizes or their ratios.

## Make relationships survive without decoration

[Perceptual grouping research](https://pmc.ncbi.nlm.nih.gov/articles/PMC3482144/) describes multiple cues including proximity, similarity, continuity and common region. They can conflict. Test whether the strongest cue matches the intended relationship.

| Intended reading | Do | Avoid |
| --- | --- | --- |
| This label names this value | Place them close together and give the next pair a larger gap. | Centering the label halfway between adjacent values. |
| These are peers | Repeat alignment, weight and internal spacing. | Giving each peer a different decorative identity that implies rank. |
| Follow this row across | Align baselines and narrow excessive column gaps. Add a subtle row guide if tracking still fails. | Vertical dividers so prominent that one record looks like separate lists. |
| This action affects this group | Align the action with the group heading or enclose them when proximity is ambiguous. | A nearby unrelated box that appears to own the action. |

**Example.** A title is 16 units from both the previous paragraph and its own copy. Try 32 above and 8 below, then check the *visible* gaps after wrapping. Keep a caption closer to its image than to the next item. If the sequence still reads incorrectly, change the ordering or introduce a shared background. Remove any boundary whose deletion improves grouping.

**Build the grid from the material.** Choose the outer margins, the useful width of text or data and the gutter needed to separate neighbors. Derive a few alignment lines for titles, imagery, captions and actions. With 960 units of usable width and a 24-unit gutter, two equal columns have 468 each. If each needs 500 to remain intelligible, change the arrangement. Preserve a shared edge when stacking. See [Müller-Brockmann’s grid method](https://www.typotheque.com/books/grid-systems-in-graphic-design) and [Carbon’s fixed and fluid grids](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview).

**Use whitespace deliberately.** Separate sections with a pause, keep a control near its consequence and leave open space in front of a moving subject. In dense work, reclaim oversized outer padding before compressing the gaps that distinguish records. Let an image bleed past the grid for emphasis while its caption returns to the grid. Avoid near misses where two edges almost align or barely touch.

**Run a precision pass before delivery.** Inspect the rendered result at delivery size and enlarged. Hunt near misses: edges that almost align, gaps that are almost equal, icons or glyphs that are mathematically centered but optically off, line breaks that strand a word, and hover or focus colors that almost match their resting state. Nobody names these choices, but their absence is felt as carelessness. For each near miss, either align it exactly or make the difference unmistakably intentional. In responsive work, fix the relationship — a shared edge, an equal gap role, a common baseline — rather than an absolute pixel value at one width, then recheck neighboring sizes and states so the fix survives them.

## Choose type with a specimen

Prepare actual copy in the intended language. Include the longest title, a compact label, a paragraph, a price, an identifier, accents and punctuation where relevant. Render candidate families at their final sizes and weights.

- **Choose the workhorse first.** For reading, compare lowercase size, line texture, openings in letters and how easily the eye returns to the next line. For identifiers test `I l 1`, `O 0` and `rn m`. For a public display check from the intended distance. Equal point sizes can look very different. [Legge and Bigelow](https://pmc.ncbi.nlm.nih.gov/articles/PMC3428264/) explain why viewing distance and lowercase height matter.
- **Give expression a job.** A narrow display face might carry a long place name across a poster. Delicate stroke contrast may disappear in a small caption. Try the text and display cuts of one family or its [optical size axis](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Fonts/Variable_fonts) before adding another family.
- **Pair by role.** Compare a single family in distinct weights with a pairing that adds a specific quality. A broad, soft serif title and a restrained sans can share open counters while differing in texture. Match apparent height where faces sit side by side. Drop a near-duplicate if its role is unclear. [Butterick on mixing fonts](https://practicaltypography.com/public/mixing-fonts.html) offers practical alternatives to rigid pairing formulas.
- **Verify the font in use.** Check rights for the intended medium, script coverage, real weights and fallback behavior. Confirm what actually rendered in the browser or exported file. Check a slow or failed web font load for broken wraps and displaced controls.

## Set a few reusable roles

For Latin web copy, [USWDS typesetting guidance](https://designsystem.digital.gov/components/typography/) supports starting around 16 effective CSS pixels or larger for running text, roughly 66 characters per line for sustained reading and 1.5 or more for prose line height. Adjust for family, language, column and audience. These are starting points for screens. Print and video need proofs at their own viewing sizes.

| Example role | First trial in CSS pixels, size / line height | Inspect |
| --- | --- | --- |
| Display | 48 / 52 | Phrase breaks and collisions between accents and descenders |
| Section | 24 / 30 | Clear distinction from a bold opening sentence |
| Reading | 16 / 24 | Comfortable returns to the next line |
| Short metadata | 14 / 20 | Legibility without zoom and adequate room for localization |

Use relative units in scalable implementations. Shorten the line or recompose the layout when the measure grows excessive. Keep a stable starting edge for paragraphs in the script’s reading direction. Center short intentional phrases when line breaks hold up. Set display breaks by meaning, keep units with values where practical and avoid fragile manual breaks in fluid layouts. Inspect the uneven line ends for distracting gaps or a lone trailing word.

**Test expressive lettering without the brief.** Hide the filename and supporting copy. Can the title be transcribed at the smallest size and in every crop? Check where stacked letters merge, the spaces inside forms close up, or “rn” becomes “m”. For an ambiguous wordmark, adjust spacing, simplify the overlap or repeat the exact name in readable type nearby. Preserve an accessible name in digital work.

**Refine the details at final size.**

- Start with the font’s kerning. Correct a conspicuous pair in fixed artwork locally. Avoid tightening an entire paragraph to cure one loose pair. Try slight additional tracking for short Latin capitals. Respect shaping and joins in cursive scripts. [W3C explains script-specific spacing](https://www.w3.org/International/articles/typography/justification).
- Align adjacent text on baselines. Let a large opening quote hang into the margin when it makes the first letters line up. Judge icons by visible mass inside consistent control bounds. A play triangle may need a small shift toward its point. See [Adobe on optical margins](https://helpx.adobe.com/indesign/desktop/format-and-style-text/composition-and-text-wrapping/apply-and-manage-text-formatting.html) and [Apple on icon alignment](https://developer.apple.com/design/human-interface-guidelines/icons).
- For comparable amounts, align decimal positions or use a consistent precision and end alignment. Try [tabular figures](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-numeric) for changing counters and tables. Check minus signs and grouping separators in the target locale.

## Direct the image and verify the result

Specify subject, action, point of view, light, texture, crop and where copy must fit. Match perspective, shadows and grain across a composite. Check for misleading edits, accidental tangencies and background details merging with the silhouette. [IBM’s photography guidance](https://www.ibm.com/design/language/photography/tips-and-techniques/) demonstrates a consistent approach to viewpoint and focal points.

**Example.** A wide photograph places a maker’s hands on the right and copy on a quiet wall to the left. A center crop loses the work. For a narrow frame, use a closer crop around the hands and move the copy above it. Supply [alternative crops with the HTML picture element](https://web.dev/articles/responsive-images) on the web when a single source cannot serve both compositions.

**Web checks for WCAG 2.2 AA.** Use live text where the technology can achieve the presentation, subject to the customizable and essential exceptions in [1.4.5](https://www.w3.org/WAI/WCAG22/Understanding/images-of-text). In supported markup, test simultaneous user overrides of line height to 1.5 times font size, space after paragraphs to 2em, letter spacing to 0.12em and word spacing to 0.16em. Verify content and functionality survive. Apply the relevant properties for that language and script. [1.4.12](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing) describes an override test, leaving the default typography open to design.
