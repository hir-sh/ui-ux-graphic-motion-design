# UI, UX, Graphic & Motion Design

An agent skill for designing, building and reviewing interfaces, graphics and animation. It works with Codex, Claude Code and OpenCode.

The skill helps an agent choose a visual direction, build it around real content and check how the result works. For an interactive dashboard, that means following an action from a summary tile into its details, checking the controls and verifying the return path.

## Install

Clone this repository into **one** of the skill directories below. Each command installs the skill for your user account.

| Host | Install | Invoke |
| --- | --- | --- |
| [Codex](https://developers.openai.com/codex/skills/) | `git clone https://github.com/hir-sh/ui-ux-graphic-motion-design.git ~/.agents/skills/ui-ux-graphic-motion-design` | `$ui-ux-graphic-motion-design` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `git clone https://github.com/hir-sh/ui-ux-graphic-motion-design.git ~/.claude/skills/ui-ux-graphic-motion-design` | `/ui-ux-graphic-motion-design` |
| [OpenCode](https://opencode.ai/docs/skills/) | `git clone https://github.com/hir-sh/ui-ux-graphic-motion-design.git ~/.config/opencode/skills/ui-ux-graphic-motion-design` | `@ui-ux-graphic-motion-design` |

OpenCode also discovers skills in the other two locations by default. If you already installed it for Claude Code or Codex, check OpenCode before installing a second copy.

For a manual install, [download the ZIP](https://github.com/hir-sh/ui-ux-graphic-motion-design/archive/refs/heads/main.zip). Extract it, rename the folder to `ui-ux-graphic-motion-design` and place that folder in the chosen skills directory. Keep [SKILL.md](SKILL.md), `references/`, `scripts/` and `agents/` together.

## Try it

Start with your host’s invocation above, then add a brief.

> Redesign our dispatch dashboard so staff see overdue jobs first. Keep filters and selection intact when someone opens a job and returns. Test the phone layout and keyboard path.

> Create a landing page for a printmaking festival. Explore a type-led opening and a maximalist alternative. Choose the one that best communicates the date, venue and booking action.

> Storyboard an eight-second Reel and a matching portrait post. Show the frame ranges, check the text holds and explain what a viewer will understand with the sound off.

## Design guidance

| Work | What the skill considers |
| --- | --- |
| [Dashboards](references/bento.md) | Bento by default, with space allocated by task priority and a continuous table or map where the work requires it |
| [Landing pages](references/art-direction.md) | Seven approaches to art direction, plus [page structure and evidence](references/pages.md) |
| [Product UX](references/interaction.md) | Navigation, forms, overlays, error recovery and [how interactions feel](references/feedback.md) |
| [Visual design](references/visual.md) | Typography, composition, spacing, imagery, [color, gradients and surface geometry](references/surfaces.md) |
| [Social graphics](references/social.md) | Campaign identity, crops, safe areas, accessible copy and delivery |
| [Motion](references/motion.md) | Staging, continuity, timing, kinetic type, reduced motion and playback |
| [Implementation details](references/implementation.md) | CSS techniques that protect the design: stable geometry across states, optical text trimming, fluid sizing, gap ownership and translucent-surface fallbacks |
| [Defaults audit](references/defaults-audit.md) | Which elements are inherited defaults rather than decisions, and what subject-specific element replaces them |

## Checks and review

The design references work on their own. The [optional checks](references/checks.md) use Python 3.8+ for contrast, layout and scorecards. Export checks also need ffprobe. Browser checks use Node.js 20+, Chrome, Playwright Core and axe-core. Run browser checks against a trusted local preview with safe test data.

To try the contrast checker, run this from the repository root.

```sh
python3 scripts/contrast.py fff 15605a 13766a
```

Before the scored review, a one-pass defaults audit asks which prominent elements are inherited defaults rather than decisions, and what drawn from the subject replaces each confirmed one. It is a set of tests, not a ban list. When the host supports delegation and permits it, a fresh reviewer then assesses the brief, hierarchy, craft, use, access and delivery. The main agent verifies findings, revises the work and reruns the affected checks. The [review loop](references/review.md) stops when there is no useful change left or after three rounds. Without delegation, the agent identifies its review as a self-check. Automated checks cover specific properties and cannot certify usability or accessibility.
