# Agent Instructions

Every agent working in this project must read these files before making changes:

- `C:\Users\user\Desktop\Lab VC\starter\prd.md`
- `C:\Users\user\Desktop\Lab VC\starter\task.md`
- `C:\Users\user\Desktop\Lab VC\starter\bug.md`
- `C:\Users\user\Desktop\Lab VC\starter\master.md`
- `C:\Users\user\Desktop\Lab VC\starter\Reference-MD-Kit\sample-project\docs\PRD.md`

## Request and Kanban tracking
- After every agent-handled user request or action, append a dated outcome to `master.md`, including Q&A-only work.
- Keep project tasks, ticket statuses and roadmap statuses synchronized between `task.md`, `prd.md` and the Kanban board embedded in `index.html`. Do not create a separate `kanban.html`.
- Whenever a request changes project scope, tickets, bugs or roadmap status, update the applicable Markdown file and the matching board card in `index.html` in the same change.
- Ensure that board cards keep the status wording from the project record; the four visual lanes are To do, In progress, Blocked and Done.
- For Q&A-only work, do not invent or change Kanban cards unless the discussion changes a project task, ticket or roadmap status.
- The browser prototype cannot write to Markdown files. Browser-only edits to localStorage records appear on the board automatically; document synchronization applies to agent-handled project changes.
