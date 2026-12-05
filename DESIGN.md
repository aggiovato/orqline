---
name: Orqline
description: The developer control plane. From backlog to merge.
colors:
  midnight-graphite: "#111720"
  graphite-deep: "#0B1017"
  iron: "#1A222E"
  iron-hover: "#1F2937"
  slate: "#283647"
  alloy: "#2C3848"
  alloy-strong: "#384658"
  porcelain: "#EDF1F5"
  mist: "#9CAABA"
  mist-faint: "#8E9BAD"
  signal-lime: "#B5E48C"
  signal-lime-deep: "#95C96C"
  on-signal: "#111720"
  state-backlog: "#8290A3"
  state-todo: "#7FA9F5"
  state-progress: "#E7B86A"
  state-review: "#B39AF5"
  state-done: "#65C99A"
  state-cancelled: "#A47880"
  state-error: "#F07878"
  state-running: "#67D5DC"
  id-rose: "#D69BC4"
  id-sage: "#A9BFA3"
typography:
  wordmark:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  headline-narrow:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "21px"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  detail-title:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 650
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  count:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.2
    fontFeature: "tnum"
  title:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "13.5px"
    fontWeight: 600
    lineHeight: 1.35
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.45
  meta:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    letterSpacing: "0.06em"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "11.5px"
    fontWeight: 400
    fontFeature: "tnum"
  log:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "12.5px"
    fontWeight: 400
    lineHeight: 1.75
    fontFeature: "tnum"
rounded:
  xs: "4px"
  sm: "6px"
  md: "8px"
  lg: "10px"
  full: "9999px"
spacing:
  hair: "4px"
  xs: "6px"
  sm: "8px"
  md: "12px"
  region: "14px"
  lg: "16px"
  edge: "20px"
  xl: "24px"
components:
  button-primary:
    backgroundColor: "{colors.signal-lime}"
    textColor: "{colors.on-signal}"
    rounded: "{rounded.md}"
    padding: "0 14px"
    height: "34px"
  button-primary-hover:
    backgroundColor: "{colors.signal-lime-deep}"
  button-secondary:
    backgroundColor: "{colors.iron}"
    textColor: "{colors.porcelain}"
    rounded: "{rounded.md}"
    padding: "0 14px"
    height: "34px"
  button-secondary-hover:
    backgroundColor: "{colors.iron-hover}"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.mist}"
    rounded: "{rounded.md}"
    size: "34px"
  input-search:
    backgroundColor: "{colors.midnight-graphite}"
    textColor: "{colors.porcelain}"
    rounded: "{rounded.md}"
    padding: "0 10px"
    height: "34px"
  rail-item:
    backgroundColor: "transparent"
    textColor: "{colors.mist}"
    rounded: "{rounded.md}"
    size: "40px"
  rail-item-current:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.signal-lime}"
  rail-tooltip:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.porcelain}"
    rounded: "{rounded.sm}"
    padding: "5px 9px"
  attention-chip:
    backgroundColor: "color-mix(in oklab, #E7B86A 7%, #1A222E)"
    textColor: "{colors.porcelain}"
    rounded: "{rounded.md}"
    padding: "0 12px"
    height: "34px"
  attention-chip-error:
    backgroundColor: "color-mix(in oklab, #F07878 7%, #1A222E)"
  attention-chip-review:
    backgroundColor: "color-mix(in oklab, #B39AF5 7%, #1A222E)"
  board-card:
    backgroundColor: "{colors.iron}"
    textColor: "{colors.porcelain}"
    rounded: "{rounded.md}"
    padding: "10px 12px"
  board-card-hover:
    backgroundColor: "{colors.iron-hover}"
  board-card-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.mist}"
  fold-button:
    backgroundColor: "transparent"
    textColor: "{colors.mist}"
    rounded: "{rounded.md}"
    padding: "12px 6px"
  fold-button-expanded:
    backgroundColor: "{colors.iron}"
  detail-panel:
    backgroundColor: "{colors.graphite-deep}"
    textColor: "{colors.porcelain}"
    padding: "18px 20px 24px"
    width: "432px"
  detail-tab:
    backgroundColor: "transparent"
    textColor: "{colors.mist}"
    padding: "9px 10px 8px"
  detail-tab-selected:
    textColor: "{colors.porcelain}"
  status-box:
    backgroundColor: "color-mix(in oklab, #E7B86A 7%, #0B1017)"
    textColor: "{colors.porcelain}"
    rounded: "{rounded.lg}"
    padding: "14px"
  status-box-error:
    backgroundColor: "color-mix(in oklab, #F07878 7%, #0B1017)"
  status-box-review:
    backgroundColor: "color-mix(in oklab, #B39AF5 7%, #0B1017)"
  status-box-neutral:
    backgroundColor: "{colors.iron}"
  command-block:
    backgroundColor: "{colors.midnight-graphite}"
    textColor: "{colors.porcelain}"
    typography: "{typography.log}"
    rounded: "{rounded.sm}"
    padding: "8px 10px"
---

# Design System: Orqline

## Overview

**Creative North Star: "The Evidence Board"**

Orqline is a calm graphite workspace where state is evidence. Every card that moves shows its proof (gates, commits, PR checks), and only what needs the owner earns colour. The ground is a midnight graphite field framed by a deeper chrome; surfaces are iron, borders are hairline alloy, text is porcelain and mist. Colour is a signal, never decoration: small state dots, thin full borders, faint tinted fills.

The structure is "board plus side detail". A narrow icon rail and a top bar frame the board; a single row of attention chips names what is waiting on the owner; four working columns and a folded "Cerradas" column hold the work; a fixed detail panel on the right shows the selected task with its execution, so the owner reads the board and one task's evidence side by side without leaving the page. Density is high and deliberate, for an owner who works beside an IDE in a dark room and checks the phone between other things. The register is industrial minimalism: no glow, no gradients, no neon, no sparkles, no "AI tool" sheen, and no generic SaaS kanban where every card wears badges.

The system is dark-first. The light theme in the master plan is not built yet and remains open; nothing here defines its values.

**Key Characteristics:**
- Two-step graphite ground: deeper chrome (top bar, icon rail, detail panel) around the main field.
- Signal Lime is reserved for primary action, the brand dot and selection marks.
- Amber means "waiting on the owner"; cyan means "Claude is running"; red means "failed"; violet means "ready for review".
- Project identity hues (rose, sage) live apart from state colours.
- Inter for every word; JetBrains Mono only for keys, SHAs, branches, commands, times and counts.
- The execution leg strip (preparar → claude → gates → PR) is the signature device, at card scale and, proportional to duration, at panel scale.
- UI copy is Spanish and English through i18n; layouts must survive both string lengths.

**Glossary: terms kept in English in the Spanish UI.** These are the developer's own vocabulary and stay untranslated in both languages: Backlog, feature, bug, refactor, chore, docs, research, gates, checks, commits, Pull requests (PR), Runners, merge. Everything else is translated: Por hacer, En curso, En revisión, Hecho, Cancelada, Espacio de trabajo, en línea, integrada.

## Colors

A cool, low-chroma graphite scale carrying one bright action accent and a set of mid-light semantic hues that appear only at small sizes or as tints.

### Primary
- **Signal Lime** (signal-lime): the one action colour. Fill of the primary button ("Nueva tarea", "Permitir"), the dot in the `orqline.` wordmark, the brand mark tint, the current rail icon, and the selection marks: the 1px ring on the selected card and on the attention chip of the open task, the 2px underline of the selected detail tab, the focus outline and the text-selection tint. Hover deepens to **Signal Lime Deep** (signal-lime-deep). Text on lime is **On Signal** (on-signal), the graphite ground.

### Semantic state
- **Running Cyan** (state-running): Claude is executing. Agent line on a running card, the active leg, the running chip's mini leg strip and key, the step spinner, the current step, and a 45% border mix on a running card. Completed legs use a 55% cyan mix over slate.
- **Waiting Amber** (state-progress): the owner is needed. The permission chip and the permission status box (45% border mix, 7% fill), the waiting card (50% border, 6% fill), a held leg, the "Te esperan" count, warning lines in the activity log, and the unread pip on the bell. It also marks the In progress ("En curso") column dot, its only non-waiting use.
- **Review Violet** (state-review): ready for the owner's review. The review chip and status box, the review-waiting card (50% border, 6% fill), its agent line, the In review column dot.
- **Error Red** (state-error): a failed execution or gate. The failure chip and status box, the failed card (50% border, 6% fill), the failed leg and step, failing lines inside a command block.
- **Done Green** (state-done): verified outcomes only, as text and icons: passing gates and checks, merged PRs, completed steps and criteria, the runner online dot, the Hecho fold dot.
- **Todo Blue** (state-todo), **Backlog Grey** (state-backlog), **Cancelled Mauve** (state-cancelled): column and fold dots only.

### Project identity
- **Rose** (id-rose) and **Sage** (id-sage): 5px project dots under the project keys in the rail. The Orqline project itself takes the lime brand dot. These hues identify a project and never carry state.

### Neutral
- **Midnight Graphite** (midnight-graphite): the main field behind the board; also the inset ground of search fields and command blocks.
- **Graphite Deep** (graphite-deep): one step deeper, for the chrome (top bar, icon rail) and the detail panel, so the board's iron cards sit on the lightest ground.
- **Iron** (iron): cards, chips, secondary buttons, expanded folds, the neutral status box, hover fill for icon controls. **Iron Hover** (iron-hover) for card and button hover.
- **Slate** (slate): selection and raised neutrals: current rail item, rail count badge, avatar, tooltip, empty leg track, toast.
- **Alloy** (alloy): every hairline border and divider. **Alloy Strong** (alloy-strong) for button strokes, dashed fold and empty-state borders, the draft card, focused search, scrollbars.
- **Porcelain** (porcelain): primary text. **Mist** (mist): secondary text and meta. **Mist Faint** (mist-faint): keys, times, counts, placeholders, section labels.

### Named Rules
**The Lime Is Action Rule.** Signal Lime marks primary action, the brand dot and the selection ring. It never means success; success is Done Green, and only when proven.

**The Earned Colour Rule.** A card is neutral iron unless it needs the owner (amber, violet, red) or Claude is running it (cyan border). Colour arrives as a thin full border plus a 5–7% tint, never as a side bar or solid fill.

**The Identity Is Not State Rule.** Project hues (rose, sage) are only for project identity; state hues are only for state. Neither borrows from the other.

## Typography

**UI Font:** Inter (with system-ui, sans-serif)
**Data Font:** JetBrains Mono (with ui-monospace, monospace), tabular numerals

**Character:** Inter carries every word at compact, slightly tight sizes; JetBrains Mono marks machine facts so that keys, SHAs and timings read as evidence at a glance. The master plan named Space Grotesk for display; the build uses Inter for the wordmark and page title, and the build is the record.

### Hierarchy
- **Wordmark** (700, 18px, line-height 1, -0.03em): `orqline.` in lowercase with a lime dot.
- **Headline** (650, 24px, 1.2, -0.02em): the page title ("Tablero"); 21px under 860px.
- **Detail Title** (650, 19px, 1.3, -0.01em, `text-wrap: balance`): the task title at the top of the detail panel.
- **Count** (JetBrains Mono 600, 18px): the totals on the Hecho and Cancelada fold buttons.
- **Title** (600, 13.5px, 1.35, `text-wrap: pretty`): card titles, status box titles, buttons, search text.
- **Body** (400, 14px, 1.45): base text; dense rows, chips, steps, criteria and box copy use 13–13.5px; description prose is 13.5px at 1.6 with a 60ch measure.
- **Meta** (400, 12px): card meta, agent lines, the detail key line, section labels in the panel ("Pasos", "Actividad reciente", 600).
- **Label** (600, 11px, 0.06em, uppercase): the "Proyectos" heading in the phone navigation sheet only.
- **Mono** (JetBrains Mono 400–600, 11–12.5px, tabular): card keys (ORQ-44), chip keys and ages, times, counts, branches, SHAs, leg durations, evidence lines. **Log** (12.5px, 1.75) for the activity log and command blocks, the time in porcelain 500 and the line in mist.

### Named Rules
**The Mono Is Evidence Rule.** JetBrains Mono is used only for keys, SHAs, branches, commands, times and counts. Prose, labels and buttons are always Inter.

## Layout

Desktop is a three-column app shell: a 56px top bar spans a 64px icon rail, the main column, and a 432px detail panel (`grid-template-columns: 64px minmax(0, 1fr) 432px`). The top bar carries the brand, a search field (`min(420px, 34vw)`) and, at the right, "Nueva tarea", the bell and the avatar.

The main column pads 18px 20px 0 and stacks, 14px apart: the page head (headline, mist subtitle and, pushed right, the running chip), the attention row ("Te esperan" with its mono count and the chips), and the board. Columns that hold more cards than they show end in a dashed "N más en <columna>" row, so counts never contradict the cards. The board is four working columns at `minmax(176px, 1fr)` plus a 108px "Cerradas" column that widens to 200px when a fold is open, 12px apart. Columns scroll vertically inside themselves, with a 14px mask fade at the bottom to say so.

Spacing runs on a 4px base: 4 / 6 / 8 / 12 / 14 / 16 / 20 / 24. Cards stack at 8px, columns gap at 12px, the main column's regions at 14px, the detail panel's blocks at 12–16px. Card padding is 10px 12px; status boxes 14px; the detail panel 18px 20px 24px.

Under 1240px the detail panel leaves the grid and becomes a right drawer: fixed below the top bar, `min(432px, 100vw)` wide, sliding in over 0.3s with a scrim (`rgb(5 8 12 / .5)`) over the board; it opens when a card or chip is chosen and closes from its close button or the scrim.

Under 860px the phone is one column. The top bar keeps 56px, gains a menu button, hides search, and "Nueva tarea" becomes a 44px icon button. The rail becomes a labelled navigation sheet (`min(300px, 86vw)`) that slides in from the left over 0.3s, with search at its top, 44px rows at 14.5px, counts and the online dot at the right edge, and an uppercase "Proyectos" heading over the project list. The headline drops to 21px; the chips become a full-bleed horizontal snap scroller with 44px chips; the board becomes five 84vw columns in a mandatory snap scroller; the detail panel becomes a full-screen sheet over the top bar, with horizontally scrolling tabs. Every touch target is 44px.

## Elevation & Depth

Depth is tonal first: graphite deep (chrome, rail, detail), midnight graphite (field, inset fields), iron (cards, chips, boxes), slate (selected and raised). Borders do the separating. Shadows appear only in response to state or for surfaces that float over the page.

### Shadow Vocabulary
- **Lift** (`box-shadow: 0 1px 2px rgb(0 0 0 / .25), 0 4px 12px rgb(0 0 0 / .18)`): the selected card (under its lime ring), rail tooltips, the toast.
- **Selection ring** (`box-shadow: 0 0 0 1px #B5E48C`): the selected card (with the lift) and the attention chip of the open task.
- **Drawer** (`box-shadow: -12px 0 32px rgb(0 0 0 / .35)`): the detail drawer under 1240px. The phone navigation sheet uses the mirror (`12px 0 32px rgb(0 0 0 / .4)`).
- **Pip ring** (`box-shadow: 0 0 0 2px #0B1017`): cuts the bell pip and the runner online dot out of the chrome.

### Named Rules
**The Flat At Rest Rule.** Surfaces are flat at rest. The lift appears on selection and on things that float (tooltips, toasts, drawers), never as a resting decoration.

## Shapes

Gently rounded, hairline-bordered rectangles. Controls, cards, chips, rail items and fold buttons use 8px; status boxes and empty states 10px; tooltips, command blocks and the focus outline 6px; kbd 4px; leg rules 2px. Status dots, the pip, the online dot, project dots and the avatar are full circles. Every container carries a 1px alloy border. A dashed 1px alloy-strong border means "folded or empty" (fold buttons, empty states) and turns solid when the fold opens. Icons are 16px stroked line icons (1.75 stroke, round caps): 19px in the rail, 18px in top-bar buttons, 13–15px inside dense rows.

## Components

### Buttons
Compact and quiet, with one loud exception.
- **Shape:** gently rounded (8px), 34px tall, 600 weight at 13.5px, 7px icon gap.
- **Primary:** Signal Lime fill and border with graphite text; one per region ("Nueva tarea", "Permitir").
- **Secondary:** iron fill, 1px alloy-strong border, porcelain text; hover iron-hover with a mist-faint border ("Denegar", "Ver logs", "Reintentar", "Revisar diff").
- **Icon button:** 34px square, transparent, mist icon at 18px; hover iron fill and porcelain icon. The bell carries a 7px amber pip.
- **Narrow:** action buttons, icon buttons, the avatar and the detail close button grow to 44px.
- Transitions are 0.15s on background and border.

### Icon Rail
- **Style:** 64px column on graphite deep with an alloy right border, 12px vertical padding. Items are 40px squares, 8px radius, mist icons at 19px; hover iron with porcelain icon; current item slate with a lime icon.
- **Counts:** a 16px slate pill (11px mono porcelain) at the item's top right; the runner's online state is a 7px Done Green dot cut out of the chrome.
- **Projects:** pinned to the bottom under an alloy rule; each is its 3-letter mono key (11px 600, mist) with a 5px project-hue dot beneath; the current project takes an iron fill and porcelain key.
- **Tooltips:** the label appears 10px to the right on hover and keyboard focus, slate fill, 6px radius, 12.5px 500 porcelain, with the lift.
- **Narrow:** becomes the labelled navigation sheet described in Layout; tooltips are off.

### Attention Chips
The "Te esperan" row: one chip per task waiting on the owner, so the queue is read before the board.
- **Style:** 34px (44px narrow), 8px radius, 12px horizontal padding, 8px gap: a state icon in the hue, the mono key (12px 600), a short Inter reason at 13px, and a mono age in mist. Border is a 45% state mix over alloy, fill a 7% mix over iron; hover 13%.
- **Variants:** permission (amber, shield icon), failure (red, alert icon), review (violet, eye icon).
- **State:** the chip of the open task takes the 1px lime ring. A resolved chip fades out and rises 4px over 0.3s. With none left the count turns mist faint and a plain mist line replaces the chips.
- **Running chip:** a neutral chip with a cyan 40% border, a four-segment mini leg strip, "N ejecutando" in mist and the running key in cyan mono. It opens that card's detail; on phones it spans the full width under the title so running work is one tap away.

### Board Cards
- **Corner Style:** 8px. **Background:** iron. **Border:** 1px alloy. **Padding:** 10px 12px, 5px internal gap.
- **Anatomy:** mono key row (with time or priority right), title, then one of: meta (type, priority), agent line (icon + state text in the state hue), evidence line (mono: gates, commits, PR, checks), and the leg strip.
- **States:** hover (alloy-strong border, iron-hover), running (cyan border mix), waiting (amber border + tint), failed (red border + tint), review-waiting (violet border + tint), selected (lime ring + lift), quiet (inside the closed folds: transparent fill, mist 500 title; cancelled is struck through in mist faint).
- **Priority:** high is porcelain 600 with a bars icon; medium is mist; low is mist faint. Priority never takes a hue.
- **Draft:** a new task appears at the top of Backlog as an iron card with an alloy-strong border and an inline title field.

### Column Headers
8px state dot, 13px 600 column name, mono count right in mist faint at 12px. The "Cerradas" header has no dot and a mist name.

### Folded Column
"Cerradas" keeps Done and Cancelled out of the working width.
- **Fold buttons:** one per closed state (Hecho, Cancelada), stacked 8px apart: a dashed alloy-strong border, 8px radius, 12px 6px padding, centred state dot, the Count style total in porcelain and a 12.5px mist label. Hover lifts the border to mist faint and fills iron.
- **Expanded:** `aria-expanded="true"` turns the border solid with an iron fill, the column widens to 200px, and the quiet cards list below the button.

### Inputs / Fields
Search is a 34px field on midnight graphite with a 1px alloy border and 8px radius, a leading icon, 13.5px text, and a `kbd` hint (mono 11px, alloy-strong border, 4px radius). Focus raises the border to alloy-strong and adds the lime outline. Global focus is a 2px lime outline at 2px offset with a 6px radius.

### Detail Panel
The selected task, beside the board.
- **Surface:** graphite deep with an alloy left border, 18px 20px 24px padding, 12px gap, scrolling on its own.
- **Head:** the key alone in mono 12px 600 with a close button right, the Detail Title, then a sub line in Inter 13px: the column's state dot and name, the attempt and the type. Only the key is mono. Closing the panel on wide screens gives its column back to the board.
- **Tabs:** Ejecución, Descripción, Criterios, Actividad. 13px mist text, 9px 10px 8px padding, over a 1px alloy rule; hover porcelain; selected porcelain 600 with a 2px lime underline. Narrow: 12px vertical padding and horizontal scroll. Built as a proper tablist with one tabpanel.
- **Ejecución:** a meta line (branch, base SHA, template, 12px mist with 14px icons), the panel-scale leg strip, the status box when one applies, a "Pasos" steps list and the last four lines of the activity log.
- **Descripción:** prose at 13.5px/1.6, 60ch, paragraphs in mist. **Criterios:** a list of 13.5px rows with a check icon (Done Green when met, mist faint plus icon when pending). **Actividad:** the full log.
- **Empty states:** dashed alloy-strong border, 10px radius, 18px padding, a porcelain 13.5px heading and mist copy, with a secondary button when there is an action ("Ejecutar con Claude").

### Status Boxes
The one place a decision is asked for, at the top of the execution tab.
- **Shape:** 10px radius, 14px padding, 10px gap. Border a 45% state mix over alloy, fill a 7% mix over graphite deep.
- **Anatomy:** a 13.5px 600 title in the state hue with its icon, a mono age right in mist; 13px mist copy; a command block (mono 12.5px/1.6 on midnight graphite, alloy border, 6px radius, wrapping); then an action row of buttons 8px apart.
- **Variants:** permission (amber, "Claude pide permiso", Permitir as the primary button and Denegar secondary), failure (red, "Falló el gate", the failing output with failing lines in red, Ver logs and Reintentar), review (violet, "Lista para revisar", a mono PR line, Revisar diff and Abrir PR), and neutral (iron fill, alloy border, porcelain title) for a PR with no recorded execution.
- **Resolved:** the box is replaced by a single mist line with a Done Green check.

### Steps and Activity Log
- **Steps:** rows on an `18px 1fr auto` grid, 6px vertical padding, 13px, divided by 60% alloy hairlines. Done steps carry a Done Green check, failed ones a red cross, the current one a 13px cyan ring spinner (1s linear) and cyan 600 text. The time is mono 12px in mist faint.
- **Log:** one line per event in the Log style; the time in porcelain 500, the event in mist, waiting events in amber.

### Execution Leg Strip (signature)
The four legs of an execution (preparar → claude → gates → PR) as a strip of top rules with labels beneath.
- **Card scale:** four equal columns, 3px gap, 3px rule in slate.
- **Panel scale:** a 6px bar whose segments are sized by duration (`flex: <seconds>`, 4px minimum, 3px gaps); pending legs are a 22px dashed stub, never a full-width slot. Labels sit in their own row beneath (state swatch, leg name, mono 11.5px duration), so the bar stays truthful however short a leg is. The running leg's duration ticks live every second.
- **Leg states:** done (cyan 55% mix over slate, mist label), now (full cyan rule, cyan 600 label and duration), hold (amber), failed (red), pending (slate, faint label). Each card strip carries an `aria-label` naming the current leg, so state never rests on colour alone.
- Rules and labels transition over 0.4s.

### Toast
Fixed bottom centre, slate fill, alloy-strong border, 8px radius, 13px text, the lift; it rises 12px and fades in (0.2s opacity, 0.3s transform) as a polite live region.

## Do's and Don'ts

### Do:
- **Do** put the chrome (top bar, icon rail) and the detail panel on graphite deep (#0B1017) and the board on midnight graphite (#111720).
- **Do** keep Signal Lime to primary action, the brand dot, selection marks and focus.
- **Do** use amber for "waiting on the owner": permission chips and boxes, waiting cards, held legs, the "Te esperan" count, the bell pip.
- **Do** show state as a small dot, a thin full border mix (45–50%) and a faint tint (6–7%), always paired with text or an icon.
- **Do** set keys, SHAs, branches, commands, times and counts in JetBrains Mono with tabular numerals, and everything else in Inter.
- **Do** show running work with the leg strip, on the card and again, proportional to duration, in the detail panel.
- **Do** put the decision the owner must take in a status box at the top of the execution tab, with the primary action first.
- **Do** keep closed work folded behind the Hecho and Cancelada buttons so the four working columns keep the width.
- **Do** give every icon-only control an accessible name; a tooltip is not one.
- **Do** keep every string in the i18n contract (Spanish and English) and size layouts for both.
- **Do** honour `prefers-reduced-motion`: no spinner rotation, no transitions.

### Don't:
- **Don't** use lime to mean success, done or passing; that is Done Green, earned by evidence.
- **Don't** use project identity hues (rose, sage) for state, or state hues for projects.
- **Don't** mark cards with coloured side bars or solid state fills.
- **Don't** add glow, gradients, neon, sparkles or other decorative "AI" effects.
- **Don't** put a badge on every card; colour is for cards that need the owner or are running.
- **Don't** give priority a hue; it is weight and an icon.
- **Don't** use JetBrains Mono for prose, labels or buttons.
- **Don't** treat the light theme as defined; it is open until built.
