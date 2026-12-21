# Color, light and surface geometry

## Build a palette from relationships

1. **Start in context.** Put the brand mark, dominant photograph or material beside the actual text and controls. Identify the existing strongest color. A red jacket in a portrait may already supply the accent. Echo it in a small motif or leave the surrounding field quiet. For an interface, first distinguish text, surfaces, actions and status on a representative busy screen.
2. **Choose a value structure.** Compare a pale field with dark ink, a dark field with luminous detail and a predominantly midtone image framed by a decisive light or dark edge. Reduce to grayscale to inspect visual priority. Restore color to check hue collisions and emotional tone. Grayscale alone cannot verify accessibility.
3. **Assign roles.** Map reusable names such as `surface`, `ink`, `muted-ink`, `action`, `on-action`, `selected`, `focus` and `danger` to values in each theme. Pair foregrounds with the surfaces they can appear on. Keep action, brand, data and warning roles distinct even if two currently share a value. A color change should have a predictable scope. See [IBM Carbon’s color roles and layers](https://www.carbondesignsystem.com/building-blocks/foundations/color/guidelines) and [USWDS color grades](https://designsystem.digital.gov/design-tokens/color/overview/).
4. **Build only the stops you use.** Try a perceptual space like OKLCH. Move lightness to order the ramp. Adjust chroma separately, often reducing it near light and dark extremes. Compare in the intended gamut. Measure contrast separately for each pair. Judge adjacent patches and actual text.
5. **Check hierarchy in every state.** Selected rows must remain identifiable on hover and keyboard focus. Let secondary actions recede through less area, a quieter fill or lower weight while preserving legibility. Recheck dark mode independently. A large bright panel, shadow and photograph behave differently against dark surroundings. Try lighter layers or subtle keylines for elevation. Preserve meaningful state cues if system colors replace fills.

**Example · a warm accent with readable type.** A terracotta button `#E76C44` with white text measures 3.17:1. For a small label, switching the ink to `#102B2D` yields 4.71:1. If the identity calls for white ink, try a darker action fill like `#15605A` at 7.36:1 and reserve terracotta for illustration. Check the button against its surroundings separately. Choose combinations for the actual identity.

## Check contrast where the message lives

For web work use the [WCAG 2.2 contrast calculation](https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio). For graphics and video use these thresholds as practical checks, then proof the actual viewing conditions, compression and display size.

- **Text, AA.** [1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) requires at least 4.5:1 for ordinary text and images of text, or 3:1 for large text (at least 18 pt, roughly 24 CSS px, or 14 pt bold, roughly 18.67 CSS px, with equivalent provisions for some scripts). Exceptions include logotypes, incidental text and inactive controls. Check placeholder and hint text. Thin strokes often need more margin. Evaluate before rounding.
- **Non-text, AA.** [1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast) requires 3:1 against adjacent colors for visual information needed to identify controls and their states, and graphics needed for comprehension, with defined exceptions. An ornamental border can disappear. An outline that alone locates a text field must remain clear. A hover fill need not be 3:1 against the previous fill.
- **Meaning, A.** [1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color) prohibits depending on color alone for meaning. Add a check to a selection, a named error to a red field, a direct label or dash pattern to a series and an underline to a link in prose. Verify assistive technology receives equivalent state information too.

For opaque sRGB hex colors run [the included Python 3 checker](../scripts/contrast.py) from the skill folder. One foreground may be checked against several backgrounds. It returns 1 for any below-threshold result and 2 for invalid input.

```sh
python3 scripts/contrast.py fff 15605a e76c44
python3 scripts/contrast.py 102b2d e76c44 fbf6ea
python3 scripts/contrast.py fff e76c44 --minimum 3
```

Use final composited colors. Check the weakest area behind the glyphs across responsive crops, states and frames. Inspect the background with the foreground hidden and compare against the intended solid stroke color, avoiding antialiased edge pixels. A few samples cannot certify a whole gradient, photo, animation or interface.

## Make a gradient describe something

Choose a job first. Model a curved surface, carry the gaze toward a subject, blend a photograph into a field, or protect text. Pick the light direction and where the eye should rest. Avoid placing the brightest transition directly behind a headline or under a competing control.

| Desired result | Construction | Repair |
| --- | --- | --- |
| Light grazing a product | Start with the shadow tone. Place a broad off-center radial highlight on the lit side. Carry reflected color from the subject. | If it reads as a halo sticker, move the center beyond the silhouette, soften the falloff and match cast shadows. |
| Rich color sweep | Set ends and inspect the midpoint. Try Oklab for more even perceived steps, OKLCH for retained chroma. Test the hue path and add a deliberate bridge hue if needed. | If it looks muddy, change the route through color space. If it looks synthetic, reduce chroma in the broadest region. |
| Quiet space for type | Begin with a solid field under the copy. Extend it into the image through a directional fade over a low-detail region. | If the crop changes, reposition the fade or move copy onto a separate field. A drop shadow alone is unreliable. |

[CSS Color 4 on interpolation](https://www.w3.org/TR/css-color-4/#interpolation-space) and [MDN gradient syntax](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient/linear-gradient) explain the controls. This example keeps the left side quiet and concentrates light near a subject on the right. Adjust stops with the actual crop.

```css
.stage {
  background: #0c2731;
  background-image: linear-gradient(110deg, #0c2731 32%, #15605a 74%, #b4c681);
  background-image: linear-gradient(110deg in oklab, #0c2731 32%, #15605a 74%, #b4c681);
}
```

Inspect the exported gradient on the destination display. Check for gamut clipping, false edges and banding after compression. For raster work try a higher-precision master and light dithering at final quantization. Compare the encoded output before adding texture. Moving noise can consume video bandwidth and shimmer.

## Give edges and depth a consistent logic

- **Choose the boundary by purpose.** Start with alignment and space for related text, a rule between dense records, a background for a group that moves or acts together, elevation for overlapping content. Remove redundant layers of border, fill and shadow. Keep necessary input boundaries visible.
- **Set a shape family.** Try crisp corners for aligned rows, a modest radius for controls and a larger one for containers. Use a capsule when its silhouette communicates something useful, such as a filter chip. Too many capsule labels look pressable. Compare corners with type terminals, icon shapes and the brand mark at actual scale.
- **Nest deliberately.** For parallel circular corners with an even inset, start with `inner radius = max(0, outer radius − inset)`. Measure between outer edges, including any border. A panel of radius 20 with a 1 px border and 7 px of padding puts an inset image at radius 12. Equal radii here make the gap bulge at the corner. This extends [CSS border geometry](https://www.w3.org/TR/css-backgrounds-3/#corner-shaping) as a design heuristic. For large gaps, independent controls or continuous curves, use optical judgment. Flush image edges share the container’s clip. Clip the media layer without cutting off focus rings or popovers.
- **Unify light.** Choose one light direction. Try a short contact shadow plus a broader, fainter ambient shadow on a floating menu. Compare against adjacent surfaces and at small scale. If every tile looks suspended, flatten resting content. Keep shadows out of the role of sole focus or state indicator.
