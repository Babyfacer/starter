# Bug Log

| Date | Status | Description |
|---|---|---|
| 2026-12-04 | Resolved | The task form submitted handler used an invalid event method name, so task submission could not run correctly. It was corrected to prevent the default form submission. |
| 2026-12-04 | Resolved | Risk information was missing from the tracker fields and task table. Added Low, Medium and High risk values to task creation, editing and localStorage data. |
| 2026-12-04 | Resolved | Invalid saved task JSON was silently deleted on load. The expanded tracker now preserves malformed stored content and presents a read-only warning instead of replacing it. |
