# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

One installable PWA for desktop and mobile, plus a local runner (Node.js CLI) on each machine
allowed to execute work. The runner has no UI of its own beyond its CLI.

## Stack

Angular 22 (standalone, zoneless, signals) with Tailwind CSS v4 and Angular CDK; Hono on
Cloudflare Workers with D1 (Drizzle); Durable Objects for real time from phase 4; the runner in
Node.js and TypeScript. Decided in the master plan; the bootstrap is phase 0.

## Users

- **The owner (now).** A developer with several personal software projects who also builds tools
  for work. They plan, launch and supervise development from one place: at the desk to plan and
  review, on the phone to follow executions, answer an agent's permission request or see that a
  PR is ready. They will use it daily, for their own projects and for organizing their work.
- **Other developers (maybe, later).** Commercialization depends on how the result turns out. Not
  a design target yet, but nothing should assume a single user forever (every record belongs to a
  workspace).

## Product Purpose

Orqline is a developer control plane: from backlog to merge. A Kanban board where a card can be
executed by a coding agent on a machine the owner authorized, following a versioned template,
with quality gates, and ending in a PR whose checks and merge close the card on evidence.

It exists because planning, repository, terminal, CI and agents live in different places, and the
state of a board drifts from the real state of the work. Success: a real feature goes from card to
merged PR without copying state by hand between tools, and the owner knows at any moment what is
running, what is waiting for them and what was delivered, with proof.

## Positioning

Not another AI project manager, Trello clone, IDE or vibe-coding tool. The claim is governed
delivery: what was done, by which agent, under which template and rules, with which evidence, and
whether it can ship. An agent saying "done" never counts as done.

## Operating Context

- Desktop: long planning and review sessions; board, card detail, execution logs, templates.
- Mobile: short checks between other things; progress, alerts, approvals, a summary of logs.
- The work itself happens on the owner's machine (Fedora Linux first): Git worktrees, Claude
  Code run headless by the runner, the project's own lint/test/build commands.
- GitHub is the authority for PRs, checks and merges; Orqline keeps projections of them.

## Capabilities and Constraints

- MVP order (master plan §18): basic Kanban, then the runner with Claude Code and Markdown
  templates with gates, then GitHub delivery, then mobile and real time. Sprints, epics,
  dependencies, MCP and other agents come after the MVP.
- Claude Code is the only agent at first; the agent interface stays generic.
- Board columns: Backlog, Todo, In progress, In review, Done, Cancelled. Cancelling never deletes.
- Task state, execution state and delivery state are separate. Finished execution is not a merged
  PR; a merged PR is not a successful deploy.
- Agents never run in the cloud. The cloud orders and supervises; the runner executes, and its
  local policy (allowed paths, Claude's permission mode, allowed tools) cannot be widened remotely.
- Cloudflare free tier for personal use; quotas are shared and not guaranteed.
- **Languages: Spanish and English from the start**, with super3t's architecture: one typed
  message contract, one file per language, no user-facing string in templates or code, the
  language follows the browser until the user picks one.
- Undecided: logo and app icon, final light theme, licensing, distribution and pricing.

## Brand Commitments

- Name **Orqline** (orchestration + line). Wordmark `orqline.` in lowercase.
- Tagline "From backlog to merge."; descriptor "The developer control plane."
- Starting point, revisable: the master plan's §15 (Graphite & Signal palette with a lime accent,
  Space Grotesk / Inter / JetBrains Mono, dark-first, industrial minimalism, no violet gradients or
  decorative AI effects). Design work may adjust it when that improves contrast, density or
  character.
- The accent marks action and brand, never success; status colours carry state.

## Evidence on Hand

None yet: no implementation, screenshots, users, metrics or testimonials. Mockups discussed so far
are concepts, not approved designs. Never fabricate usage numbers or customers.

## Product Principles

1. **Human-governed.** The agent proposes and executes inside rules; the owner decides priorities,
   permissions and what ships.
2. **Evidence over claims.** Done needs verifiable proof from the runner and GitHub.
3. **Show uncertainty.** A lost runner, stale data or an unknown state is shown as such, never as
   success or zero.
4. **One end-to-end path before breadth.** A real card delivered beats a catalogue of half features.
5. **Agent-agnostic core.** No agent is an architectural requirement, even while only one exists.

## Accessibility & Inclusion

WCAG 2.2 AA: full keyboard use, drag and drop with a keyboard/menu alternative, visible focus,
state never conveyed by colour alone, 44 px touch targets, reduced motion respected, zoom and
orientation supported.
