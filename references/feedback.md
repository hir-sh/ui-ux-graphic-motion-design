# How an interaction feels

Start halfway through a real task. A musician listening to a recording wants to loop two difficult bars. Can they keep listening and looking at the waveform while adjusting the loop? Where do they have to stop, find a control, interpret a delay or reconstruct what just happened?

This is a practical use of phenomenology. [Paul Dourish describes acting through a familiar tool](https://www.dourish.com/publications/misc/embodied.pdf) and the shift in attention when the tool itself becomes a concern. Look for that shift. Sometimes it serves the experience, as when a performer deliberately arms a track for recording. Elsewhere it exposes a snag, as when a handle slips away from the finger.

Choose a quality worth feeling and describe it in observable terms. *Precise* might mean landing on a beat and nudging by one frame without changing grip. *Playful* might mean plucking a waveform to hear a sample, with a different response to a quick flick and a slow pull. Try the gesture once for discovery and ten times for rhythm. These are design experiments. Use [interaction design](interaction.md) for component behavior and [motion design](motion.md) for choreography.

## Let people predict the effect

**Map the control to the thing it changes.** Place the left and right trim handles at their respective boundaries. Shade the excluded audio. Keep playback position visually distinct from both ends of the loop. Moving a boundary should change the shaded region and the duration together. If the thumb covers the cut, preview the exact time just above it. For keyboard adjustment, show which boundary owns focus and expose its current value.

[Don Norman’s light switches](https://jnd.org/floorplan-light-switches/) illustrate spatial correspondence. [His scrolling example](https://jnd.org/what-moves-culture-interaction-design/) shows why direction depends on what the user thinks they are moving. Dragging a waveform left under a stationary playhead advances time. Dragging the playhead left over a stationary waveform goes earlier. Pick the object being grabbed and keep that relationship stable through zoom and release.

**Connect cause and effect.** In [Scholl and Nakayama’s collision experiments](https://www.ocf.berkeley.edu/~knakayama/wp-content/uploads/2019/03/116psycholsciScholl2002.pdf), the timing of nearby motion could change which events looked causal. Apply this cautiously. If adding a track also triggers an unrelated recommendations refresh, the two may look connected. Show the insertion at its actual position, update the queue count and let unrelated content stay quiet. Cover the notification area. Is the consequence still apparent?

## Keep the same object recognizable

[Research on object persistence](https://perception.yale.edu/papers/09-Flombaum-EtAl-Chapter.pdf) highlights the importance of where and when an object appears along its path. [Bederson and Boltman](https://drum.lib.umd.edu/items/3e73909e-a99d-4834-9f65-2869c47c8893) found that animated viewpoint changes helped participants reconstruct a fixed information space. Use continuity where there is a real relationship to learn.

| Relationship | Possible treatment | Check |
|---|---|---|
| An object opens into detail | Let a compact album icon grow into its cover in the detail header. Keep the distinctive crop until the frame settles. Set the title at its final readable size. | Can someone follow which of two similar albums opened? |
| A tool reveals its controls | Expand from the mixer icon’s bounds into a panel, exchange the glyph for controls inside it and keep the selected track named. | Is it clear which track the mixer affects? |
| A command creates another object | Leave Duplicate in place. Insert the copy beside the original, give it a distinct name and select it for editing. | Can someone still locate the original? |

[Android’s shared elements and shared bounds](https://developer.android.com/develop/ui/compose/animation/shared-elements) illustrate the first two approaches. A direct cut with a repeated cover and title can work equally well, especially with reduced motion. On return, find the actual album by identity. If it moved, reveal its new location. If it disappeared, restore the collection with context and a sensible focus target. Never fly back to a different album occupying the old slot.

## Separate contact, commitment and result

- **Contact.** Show a local press as the finger lands. For an ordinary web button use native activation so a person can move away before release to abandon the press. Clear temporary feedback if scrolling takes over. See [WCAG 2.2 criterion 2.5.2, level A, including alternatives and exceptions](https://www.w3.org/WAI/WCAG22/Understanding/pointer-cancellation) and [pointer cancellation events](https://developer.mozilla.org/en-US/docs/Web/API/Element/pointercancel_event).
- **Commitment.** On “Export loop”, paint a pending job beside the named clip before expensive processing. Keep other clips usable where possible. If encoding blocks that first update, move heavy work off the main thread or break it into smaller tasks.
- **Result.** Replace the job with a playable file or a specific recovery action. “Export stopped. Free up space and retry” only fits a known storage failure. Keep the chosen range and settings. If dismissal only hides progress, label it “Hide” and provide a route back to the job.

Measure input to visible response separately from time to usable output. [Web INP guidance](https://web.dev/articles/inp) targets 200 ms or less at the 75th percentile of page loads for click, tap and keyboard responsiveness. That metric cannot tell you whether feedback was meaningful or a drag kept pace. [Jota and colleagues](https://www.tactuallabs.com/papers/howFastIsFastEnoughCHI13.pdf) found that latency hurt direct-touch dragging performance especially for smaller or more distant targets. Try a tiny correction at high zoom on representative hardware. Watch for overshoot, repeated corrections and lag between finger and handle.

## Make hover and focus informative

Choose a cue that predicts the effect. Underline a link on approach. For a table row that opens details, try a subtle fill and a sharper edge on the relevant disclosure. If only a small action is clickable, avoid lighting up the entire row as a promise. Keep the target under the pointer. A growing border or bolder label that shifts neighbors can make aiming harder.

Compare rest, hover, keyboard focus, pressed and persistent selection side by side, including a focused selection. Preserve text and icon contrast on the **new** surface. White 16 px text on #193D35 is clear. Turning the fill light gray (#AAAAAA) on hover drops contrast to about 2.32:1. Try a darker tonal change plus a visible underline instead. Keep a distinct focus indicator. [WCAG non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast) does not impose a universal contrast ratio between sequential fills. Check each state against its neighbors and judge whether people notice the change.

Small movements can help indicate direction when their meaning is specific. A chevron might turn toward the opened list. A hover preview can reveal a gallery’s next photograph. Prefer a stationary treatment when selecting many nearby controls. Verify the same function without hover. See [flow tests](checks.md) for running these states.

## Design the path between targets

A menu can feel fragile even with generous rows. Trace a diagonal from a parent row to the last item in its submenu. If a neighboring row steals the submenu, keep the current branch active while the pointer travels toward the child. One option is a triangle from the pointer’s recent position to the two near corners of the open submenu. Recalculate when placement flips. Release protection promptly when the pointer turns away and honor explicit clicks immediately.

Then scan straight down the parent rows. Can someone browse alternatives without fighting the protection? [Tanvir and colleagues](https://hci.cs.umanitoba.ca/assets/publication_files/2011-journal-erum-menu.pdf) observed this trapping problem in early designs. Prefer explicit disclosure for a simple site menu. Give touch users a clear tap target and keyboard users a visible path into and back out of each branch.

**Make a tooltip earn the interruption.** An icon named “Loop” could offer “Repeat the selected bars (L)” if that shortcut works. A visible “Export” label gains little from “Click to export”. Keep consequential limits beside the control. Put links and interactive help in a separate popover.

For a custom web tip, support hover and keyboard focus, leave focus on the trigger and let Escape dismiss the tip until renewed intent. Keep it open while the pointer crosses into it. Avoid covering the value being inspected. Give the control an accessible name independently and associate supplementary text without announcing the name twice. Offer useful help on touch through visible text or a separate info button. [WCAG 1.4.13, level AA](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html) specifies dismissal, hover and persistence conditions with exceptions. The [ARIA tooltip pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/) is draft guidance.

## Follow the promise past the opening screen

On a public page, try the main call to action as a first-time visitor. “Hear the stems” sets an expectation of sound. Open the featured song in a ready player, identify the individual tracks and make the play control obvious. If a separate account is required, disclose that before the click. On a slow connection, let the person see which track is loading and change their mind. If they select drums while vocals buffer, a late response should never start the vocals over their choice.

Carry the same care into the second choice. After the first track plays, can someone compare another at the same musical instant? Keeping the playhead fixed across track switches may contribute more to the experience than the entrance animation.

## Leave cues for a return

[Altmann and Trafton](https://www.interruptions.net/literature/Altmann-CogSci04.pdf) found that cues available just before an interruption helped participants resume their task. Give a returning person something specific to recognize.

- **Interrupted gesture.** If the system cancels a trim, clear the drag state and restore the last committed range. Keep a visible distinction between preview and saved edits.
- **Interrupted attention.** Switch away during export. Come back after any toast expires. The clip, selected bars, export status and next action should still make sense together.
- **Changed circumstances.** If access expired while the job ran, distinguish an inaccessible result from a failed export. Provide the appropriate route to regain access or check status.

With a participant, pause at a natural break and ask what they think happened and what they would do next. Record their words and the first place they look or act when observable. A smooth recording can demonstrate continuity. Only the person can tell you whether they felt in control.
