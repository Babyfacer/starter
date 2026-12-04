# Product Feature Roadmap

## Product summary
Harbor Lan Task Tracker is a local, browser-based tracker for a small project team managing work across projects.

## Goal
Make project delivery, exposure, ownership, decisions, dependencies and pending approvals visible in one place.

## Users
- Project coordinator Priya: adds projects, assigns task owners, and sets due dates and priorities.
- Work-stream owner: updates owned work and estimates effort.
- Manager Dana: reviews tasks and project progress.

## Base task-tracking capabilities
- Add project names to the local project list; every task must belong to a project.
- Create, edit, delete, search and filter tasks.
- Assign project, owner, dates, priority, status and risk level.
- Show task counts, overdue work and project completion.
- Store data in browser localStorage.

## Current capabilities
- **Local data foundation:** Preserves the existing task records and stores project-control data in browser localStorage.
- **Project list management:** Add projects locally and make them available in task, filter, RAID, milestone and governance project selectors; existing task project assignments are preserved.
- **Practice data and reset:** Seeds eight clearly fictional practice tasks on a clean first launch. A confirmed reset restores sample projects, tasks and project-control records in this browser.
- **RAID register:** Tracks risks, assumptions, issues and dependencies. Risks use a 1–5 probability and impact score; score is their product: Low 1–4, Moderate 5–9, High 10–15, Critical 16–25. Risks include mitigation, owner, review date and status.
- **Milestones and sequencing:** Tracks start and target dates, owner, status and predecessor milestones. Validates date order and dependency cycles; identifies overdue, blocked and critical-path milestones using calendar-day durations.
- **Governance:** Records proposed project changes and decisions with details, contributor label and Draft, Submitted, Approved or Rejected status.
- **Reporting and workload:** Tracks task effort estimates in hours and summarizes effort by owner, project progress, high/critical risks, open issues, blocked/late milestones and pending approvals.
- **Local history:** Records major create, edit, status, approval and delete actions with a selected contributor label and timestamp.
- **Executive summary and Kanban:** Places portfolio summary metrics at the top of the main page and shows live project tasks, RAID records, milestones, governance records, development tickets and roadmap items in four read-only status lanes. Board search and type filters narrow the visible cards; each card retains its source status.

## Acceptance principles
- Existing task data remains available after the update.
- Added projects remain available after refresh, and every new task must have a project.
- Refreshing preserves saved tasks and status changes; canceling a sample reset leaves data untouched, while confirming replaces local tracker records with sample data.
- Each new record can be created, edited where appropriate, and displayed after refresh.
- Risk scores and bands match the agreed matrix.
- Circular milestone dependencies are rejected.
- Summary values use current saved records and clearly distinguish overdue, blocked and pending items.
- Kanban cards reflect current local records and documented ticket/roadmap statuses, and the four lanes are To do, In progress, Blocked and Done.
- Contributor labels and approval states are informational only; they do not prove identity or enforce authorization.
- Invalid saved data is preserved and shown as a read-only error state rather than silently removed.

## Constraints and limitations
- Runs on one computer in one browser; no login, server, sharing, external connection or extra software.
- Data stays in that browser's localStorage. There is no backup or restore feature; cleared or lost browser/device data cannot be recovered.
- Change history is stored in the same local browser storage and is not tamper-proof.
- Use made-up sample names and project data only.
- Local approvals are workflow labels, not secure sign-off.

## Out of scope
Automatic or downloadable backups, verified identities, simultaneous multi-device collaboration, notifications, integrations, email, mobile app, and external project systems.

## References
- `C:\Users\user\Desktop\Lab VC\starter\Reference-MD-Kit\sample-project\docs\PRD.md`
- See `task.md` for the ticket breakdown.
