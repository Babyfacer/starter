# Development Tickets

## P1-1: Expand local data foundation
Add persisted RAID, milestones, changes, decisions and audit history while retaining existing task data.
**Acceptance:** Existing tasks survive migration and all new record collections survive browser refresh.
**Status:** Complete

## P1-2: Build RAID register and risk scoring
Record risks, assumptions, issues and dependencies with title, details, owner, status and review/due date. For risks include mitigation, probability and impact from 1–5, and calculate the agreed score bands.
**Acceptance:** Risk score is probability × impact; bands are Low 1–4, Moderate 5–9, High 10–15 and Critical 16–25.
**Status:** Complete

## P1-3: Add milestone sequencing
Record project milestones with start/target dates, owner, status and predecessor milestones. Reject invalid dates and cycles; identify blocked, overdue and critical-path milestones.
**Acceptance:** Valid chains render in order; cyclic dependencies cannot be saved; critical path uses calendar-day duration.
**Status:** Complete

## P1-4: Add decisions and change approvals
Record project changes and decisions with a made-up contributor label. Support Draft, Submitted, Approved and Rejected states.
**Acceptance:** Status changes are visible and recorded in history; interface explains that names and approvals are not verified or enforced.
**Status:** Complete

## P1-5: Add local project creation
Allow users to add project names and save them in browser localStorage while retaining existing projects and task assignments.
**Acceptance:** Added projects remain after refresh, appear in every project dropdown, and tasks still require a project.
**Status:** Complete

## P1-6: Add practice data and reset
Seed eight clearly fictional tasks across the six sample projects on a clean first launch, with varied owners, priorities and statuses plus past-due dates. Add a reset action that confirms before replacing all local tracker records with sample data.
**Acceptance:** Ordinary page loads preserve saved data; canceling reset changes nothing; confirming restores the eight-task sample set, keeps the selected contributor, and shows the samples without active filters.
**Status:** Complete

## P2-1: Add owner workload and portfolio reporting
Record estimated task effort in hours. Report assigned hours by owner and summarize progress, high/critical risks, open issues, blocked/late milestones and pending approvals.
**Acceptance:** Owner effort and portfolio totals update after changes and refresh.
**Status:** Complete

## P2-2: Add local change history
Record major task and project-control create, edit, delete and workflow actions with timestamp and selected contributor label.
**Acceptance:** History is readable after refresh and clearly labelled as local, editable-browser data rather than a tamper-proof audit trail.
**Status:** Complete

## P2-3: Add executive summary and Kanban dashboard
Show live project tasks, RAID records, milestones, governance records, development tickets and roadmap items in a read-only four-lane board on the main page.
**Acceptance:** Executive summary is the first main-page section; board cards retain their original status labels, lanes group To do, In progress, Blocked and Done, and type/search filters update lane cards and counts.
**Status:** Complete

## P3-1: Verify expansion and data safety
Test migration, CRUD, scoring, approval states, dependency cycles, summaries, history and existing task behavior.
**Acceptance:** No existing task data is lost; malformed stored data is surfaced clearly rather than silently discarded.
**Status:** Complete

## Status
Complete

## Date
2026-12-04
