# Implementation details that protect the design

Load this when building web UI. These are techniques, not a design system: values come from the brief, brand and existing tokens. Each technique protects a decision made elsewhere in this skill; none of them chooses the look.

## Keep geometry stable across states

A state change must not move neighbors. Reserve the space the strongest state needs before it happens.

- **Bold on selection.** A tab or nav label that turns bold when active widens and shifts everything beside it. Reserve the bold width by stacking a hidden bold copy under the label:

  ```css
  .tab { display: inline-grid }
  .tab::after {
    content: attr(data-text);
    font-weight: 700;
    visibility: hidden;
    grid-area: 1 / 1;
  }
  ```

- **Selects and fields.** Size a select for its longest expected value so opening it or choosing a shorter value does not shift the page. Give images and media a reserved aspect ratio before they load.
- **Controls.** Hover, focus, pressed and selected states change fill, outline or weight within the same box. Derive switch geometry instead of guessing: knob size is track height minus twice the inset, travel is track width minus track height, and the knob stays concentric with the track end in both positions.

## Set text optically, not just mathematically

- **Trim the text box.** Line boxes carry invisible leading, so mathematically centered labels often sit low. Where supported, `text-box: trim-both cap alphabetic` centers on the visible cap height. Check the fallback without it, long translations, accents and larger text; never clip a heading to force alignment.
- **Clear descenders.** Give text links `text-underline-offset: 0.2em` so underlines pass under g and y instead of striking through them.
- **Superscripts.** Keep footnote markers and exponents from pushing lines apart: `sup { line-height: 0; position: relative; vertical-align: baseline; top: -0.5em }`.
- **Acronyms and quotes.** Try `font-variant-caps: all-small-caps` for acronyms inside prose when the font supports it, so they stop shouting. Use the quotation marks and apostrophes of the content's locale in prose; keep straight quotes in code, data and identifiers.

## Size fluidly between guardrails

Prefer `clamp()` over jumps at breakpoints for display type and major spacing: a minimum that protects narrow layouts, a fluid middle, a maximum that stops the layout spreading. Include a `rem` term in the middle value, as in `clamp(2rem, 1rem + 5vw, 4rem)`, so text still grows when the user zooms. Inside a component whose space depends on its container rather than the viewport, container query units (`cqi`) scale a metric with its tile. Derive the numbers from the design's roles; the pattern is the technique, not the values.

## Wrap and truncate without losing meaning

- Set the correct `lang` on the document; it drives hyphenation, quotation marks and screen-reader pronunciation. In narrow columns add `hyphens: auto` so long words break instead of overflowing. Use `text-wrap: balance` on short headings so lines break by meaning.
- Truncate file names in the middle so the extension stays visible: a flex row where the name part shrinks with ellipsis and the extension does not shrink.
- Clamp card titles to two lines only when the full text remains available in the detail view and to assistive technology. Use the prefixed form that ships today — `display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden` — on the text element itself, not a flex or grid container. The unprefixed `line-clamp` is specified but not yet in stable browsers, so written alone it silently does nothing; layer it on as an enhancement if wanted. Never clamp away information the card exists to convey.

## Give every gap one owner

The parent owns the gap; the panel owns its padding. Use `gap` on the grid or flex parent and reset default heading, paragraph and list margins, so a row never needs to know what follows it. Count visible space once: section gap plus panel padding plus a tall control's invisible target area stack into more room than anyone chose. Measure what the eye sees — cap height, avatar edge, badge bottom — not line boxes. A 1 or 2 px difference is fine when it makes the visible edges even; see the precision pass in [visual design](visual.md).

## Fixed bars and translucent surfaces

- Reserve scroll padding for fixed navigation so the last action and keyboard focus can scroll clear of it, and respect the device safe area, whichever is larger.
- Make the background translucent, never the whole navigation: text and icons stay opaque. If background text is readable through the surface, strengthen the tint or blur.
- Provide the solid fallback for reduced transparency, forced colors, higher contrast and missing backdrop-filter support, and check contrast over the worst background that can pass underneath, not the average one.

## Prefer native behavior, enhance behind feature queries

Use semantic HTML and native behavior first: links for destinations, buttons for commands, `dialog`, `popover`, native selects and inputs with their keyboard behavior intact. Add enhancements such as `field-sizing: content` for textareas (with minimum and maximum height), anchor positioning for popovers and container queries for component-level layout behind `@supports` or with a working fallback. Every task must remain available when the enhancement is missing.
