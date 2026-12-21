# Motion design

For interfaces, start with the state change. For motion graphics, start with the story. Use the timing examples as starting points. Preserve the host product’s motion language and the brief’s pacing.

## Direct attention over time

1. **Name what should change for the viewer.** “I can find the row I just moved.” “I feel the tension before the downbeat.” “I understand how the hinge works.” If removing a movement improves clarity without losing character, cut it.
2. **Design the key poses first.** Lay out the before, decisive moment, and after. Mark the eye’s landing point on each. Keep it near the prior point across a fast cut, or use a glance, path or contrast change to lead the eye elsewhere. Inspect silhouettes and negative space at the busiest in-between frame.
3. **Choose a motion vocabulary.** A precision tool might use straight paths, crisp stops and stable labels. A jazz festival might repeat a curved stroke that anticipates, snaps, then trails behind a brass hit. Repeat a recognizable gesture with variations in scale or tempo. Avoid giving each element a different entrance effect.
4. **Stage a lead action and a supporting action.** Let a trailing cable settle after a microphone stops. Let the title take attention as the footage quiets. If the camera, subject, headline and caption compete, freeze or simplify the least informative layer. Use a short anticipation before a jump or reveal. Skip the windup before routine input feedback.

Separate **timing** (how long a move takes) from **spacing** (distance traveled each frame). For a heavier landing, widen the spacing during the fall, stop abruptly at contact and allow a small secondary settle. Check the center of mass, planted contact points, joint arcs, perspective, shadows and occlusion. Animate depth with actual layers, geometry and camera motion where needed. A stretched flat image rarely sells a turn. These practices adapt [classical animation principles from Lasseter, SIGGRAPH 1987](https://www.cs.utexas.edu/~fussell/courses/cs384g-fall2011/projects/animator/lasseter.pdf).

## Interfaces and microinteractions

Describe each interaction with its trigger, state transition, feedback, interruption path and low-motion equivalent. Prefer native component behavior where it fits. [Apple’s motion guidance](https://developer.apple.com/design/human-interface-guidelines/motion) and [IBM Carbon’s motion system](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview) offer conventions. The following values are illustrative design choices.

| Situation | Try first | Avoid |
|---|---|---|
| Frequent toggle, press or selection | Immediate state feedback, optionally settle a local mark in 80–140 ms | Delayed acknowledgement, resizing nearby hit targets |
| Menu or anchored popover | Start near its control, settle over 140–200 ms with ease-out, e.g. `cubic-bezier(0,0,.2,1)` | An entrance from an unrelated edge |
| Persistent item changing position | Ease both ends over 180–300 ms, e.g. `cubic-bezier(.4,0,.2,1)`. Keep identity and surrounding landmarks | Replaying every sibling’s entrance or morphing unrelated objects |
| Dismissal | Usually shorter. Accelerate a departing element out of sight, or settle a reusable panel back at its edge | Long farewells that block the next action |
| Drag and release | Track input directly. On release continue from current position and velocity, then damp toward the target | Easing behind the finger, resetting to zero velocity, bouncing past a precise stop |
| Measured progress | Reflect the actual value. Use linear time for a clock. Label indeterminate work as ongoing | Simulated percentages or delaying real completion to finish a flourish |

Tune by travel distance, frequency and area. For a large screen, shorten the path before increasing speed. On interruption, retarget from the current rendered state. With springs, carry velocity through release and tune damping before adding overshoot. See [Apple’s spring demonstrations](https://developer.apple.com/videos/play/wwdc2023/10158/).

**Example · Apply filters from a mobile sheet**

- At activation, acknowledge the press, retain selections and start the request. Show applied filters and mark existing results as updating. Close the sheet, restore focus to the trigger and preserve the list anchor where useful.
- Over the first 180 ms, return the sheet to the bottom edge while the dimming layer fades. Keep controls and rows together. Skip travel in reduced motion.
- On response, update once with the latest requested filters and announce the result count. Never hold the response for the animation. Handle zero matches with a clear way to edit filters. On failure, identify any stale results and preserve retry. Prevent a previous response or an old exit callback from overwriting a newer state.
- Reopen halfway through dismissal. The sheet should follow the new command without jumping, trapping focus behind it or leaving a transparent layer over controls.

**Dashboards.** Track a selected entity through a sort using stable IDs. Separate a change of scale from a change of ordering when both are hard to follow. [Heer and Robertson](https://idl.cs.washington.edu/files/2007-AnimatedTransitions-InfoVis.pdf) found perceptual benefits for some chart transitions. For comparing trends, keep traces or small multiples available. [Robertson and colleagues](https://www.microsoft.com/en-us/research/publication/effectiveness-of-animation-in-trend-visualization/) found static comparisons faster for their analysis tasks. Avoid replaying count-ups on refresh or implying a measured trajectory between unrelated values.

## Motion graphics, typography and short video

**Make an animatic.** Cut rough boards to the actual voice, scratch track or planned silence before polishing. Mark shot boundaries, what the viewer learns, where the eye goes and how long each phrase stays readable. Review at normal speed. If a beat adds no information, feeling or breathing room, merge it. [Adobe’s animatic workflow](https://www.adobe.com/uk/creativecloud/animation/discover/animatics.html) explains this inexpensive timing pass.

**Choose the edit by meaning.** Cut cleanly for a new thought. Match position, direction or shape to carry one idea into another. Use a dissolve when overlap conveys a relationship or passage of time. Avoid dissolving two dense titles through each other. Let a sound lead a cut to anticipate the next shot or trail it to connect scenes. Choose a few decisive accents and let other beats pass. Lower music under narration and verify speech on a phone speaker.

**Set type in time.** Use motion as vocal stress. For example, let “crescendo” grow in weight while the rest of the line holds still. Check variable-font widths, line breaks, accents and clipping at every extreme. Keep meaningful phrases together, preserve script shaping and settle on a clear baseline. Reserve letter-by-letter reveals for short expressive moments. On the web keep an intact accessible text equivalent and hide duplicate decorative layers from assistive technology. See [Carnegie Mellon’s kinetic typography research](https://www.cs.cmu.edu/~johnny/academic/KT_Engine_UIST2002.pdf).

Count reading time only while the whole phrase is clear. A rough stress test at 150 words per minute gives eight words 3.2 seconds of stable visibility. Budget extra for unfamiliar names, dates, competing action, language and audience. Shorten the copy or extend the hold if a first-time viewer needs replay. Treat the estimate as provisional given [variation in subtitle-rate research](https://downloads.bbc.co.uk/rd/pubs/whp/whp-pdf-files/WHP306.pdf). Synchronize captions to speech and meaningful sound, identify unclear speakers, break at phrase boundaries and keep captions clear of faces, titles and controls. [DCMP’s captioning guidance](https://dcmp.org/learn/225-captioning-tip-sheet) offers detailed examples.

**Example · 12-second concert invitation, 30 fps**  
Illustrative copy only. Frame ranges include the first frame and exclude the last.

| Seconds | Frames | Picture, type and sound |
|---|---|---|
| 0–1.5 | 0–45 | Open on a raised baton against still players. A breath, a brief suspension, then the stroke. |
| 1.5–4 | 45–120 | Cut on the downbeat to a brass bell at the baton tip’s position. A curved title underline follows the rim in 9 frames. Hold “Spring concert” steady. |
| 4–8 | 120–240 | Widen to reveal the ensemble. Let the phrase build, then drop the accompaniment just before the next cut. Carry the title across. |
| 8–12 | 240–360 | Hold “May 9 · Town Hall · Reserve seats” against a quiet field. Keep the title. Let the chord resolve without fading the details early. |

For a seamless loop, match motion direction, speed, lighting and audio at the join. Render one cycle without duplicating the first frame at the end. Prefer a clean ending if a loop compromises comprehension.

## Accessibility and delivery checks

**Design a stable baseline.** Keep essential information visible without animation. Replace parallax, large zooms, spinning and scroll choreography with instant changes or subtle opacity changes. Preserve state, order, progress and navigation. On the web, enable extra movement under [`prefers-reduced-motion: no-preference`](https://www.w3.org/WAI/WCAG22/Techniques/css/C39.html). Honor changes in scripted and native animation too. A rendered video cannot adapt by itself. Offer a still or low-motion alternative where feasible.

**Check these WCAG 2.2 criteria for web delivery.**

- [2.3.3, AAA](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions) requires a way to disable interaction-triggered motion animation unless essential.
- [2.2.2, A](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide) requires pause, stop or hide for nonessential movement, blinking or scrolling that starts automatically, lasts over five seconds and runs alongside other content. Automatic updates alongside content have no five-second grace period and may instead offer frequency control, with an essential-use exception.
- [2.3.1, A](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold) limits flashes to three per any one-second period unless below both defined flash thresholds. Avoid strobes, rapid luminance reversals and saturated red pulses. Analyze suspect sequences or remove the effect.
- For prerecorded synchronized media, check [captions, 1.2.2 A](https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded), including the exception for media clearly labeled as an alternative to text, and [audio description, 1.2.5 AA](https://www.w3.org/WAI/WCAG22/Understanding/audio-description-prerecorded) for essential visuals missing from the audio.

**Verify the implementation.** Prefer transforms and opacity where they preserve layout and sharpness. Profile layout, paints, dropped frames and large blurred layers on representative hardware before adding `will-change`. Use elapsed time for scripted animation. Keep state commits independent of `transitionend`, which can be skipped on cancellation or zero timing. See [web.dev’s performance guide](https://web.dev/articles/animations-guide), [animation timestamps](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame) and [transition events](https://developer.mozilla.org/en-US/docs/Web/API/Element/transitionend_event).

Test rapid repeats, keyboard navigation, back, resize, slow responses and reduced motion. For video, watch the encoded result once muted and once with sound at delivery size. Inspect cuts and loops frame by frame for accidental flashes, drifting sync, text shimmer, clipped masks and stray frames. Recheck readability at full speed after fixes. Report sampling or preview limits if continuous playback was unavailable.
