Goal: help two parents stay aligned on Tasks, Unknowns, and Decisions for pregnancy + early baby months.

Constraints:
- Web only (no native app stores)
- Fastest/lowest friction sharing: no login. A “space” is shared via URL (e.g., ?space=<id>), anyone with the link can access.
- Each user locally chooses a persona: Me / Wife (stored locally).

Core objects:
- Task: title, owner (Me/Wife/Both), dueDate (optional), status (Todo/Doing/Waiting/Done), nextAction (optional), category, pinned flag, timestamps
- Unknown: question, decideByDate, owner, notes (optional), status (Open/Resolved/Archived), category, timestamps; can convert to tasks
- Decision: decisionText, why (optional), date, category, followUps (creates tasks), timestamps

Screens (max 5):
1) Today: pinned top 3, due soon (7 days), waiting, unknowns decide soon (14 days), quick add
2) Tasks: list + filters + inline actions (done, owner, due, status, pin)
3) Unknowns: list ordered by decide-by, convert-to-tasks, resolve/archive
4) Decisions: chronological log, add decision + follow-ups
5) Weekly Review: guided flow picking top 5, reviewing unknowns, blocked tasks, assigning owners/dates, generating copyable weekly summary

Categories: Medical, Admin, Home, Gear, Childcare, Money, Family, Other
Non-goals: push notifications, calendar integrations, complex permissions
Definition of Done: two devices sync via link; Today view useful; Weekly review creates weekly plan; installable PWA.
