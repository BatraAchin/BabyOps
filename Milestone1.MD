# Milestone 1: Core Views and Flows

## Overview
This milestone defines the user interface, navigation, and interaction flows for all 5 screens in BabyOps. Each screen is designed to help two parents stay aligned on Tasks, Unknowns, and Decisions.

## Navigation Structure
- Bottom navigation bar (mobile) / Sidebar (desktop) with 5 main screens
- Quick access to persona switcher (Me/Wife) - stored locally
- Space ID visible in URL (`?space=<id>`)

---

## Screen 1: Today View

### Purpose
Central dashboard showing the most urgent and relevant items for immediate attention.

### Layout
- **Header**: "Today" title, persona indicator (Me/Wife toggle)
- **Pinned Section**: Top 3 pinned items (Tasks/Unknowns) - max 3 items
- **Due Soon Section**: Tasks due within 7 days, grouped by due date
- **Waiting Section**: Tasks with status "Waiting"
- **Unknowns Decide Soon**: Unknowns with decideByDate within 14 days, ordered by urgency
- **Quick Add**: Floating action button or inline form to add Task/Unknown/Decision

### User Flows

#### View Today's Items
1. User opens app → lands on Today view
2. View loads pinned items (max 5)
3. View loads due soon tasks (next 7 days)
4. View loads waiting tasks
5. View loads unknowns needing decisions (next 14 days)
6. All sections update in real-time as other user makes changes

#### Quick Add Flow
1. User taps "Quick Add" button
2. Modal/form appears with options: Task / Unknown / Decision
3. User selects type
4. Form appears with relevant fields:
   - **Task**: title, owner (Me/Wife/Both), dueDate, category, pin option
   - **Unknown**: question, decideByDate, owner, category, notes
   - **Decision**: decisionText, category, why (optional), followUps (creates tasks)
5. User fills form and submits
6. Item appears in appropriate section immediately
7. Real-time sync to other device

#### Interact with Pinned Item
1. User taps pinned item (Task or Unknown)
2. Item expands or navigates to detail view
3. User can: mark done, change status, edit, unpin
4. Changes sync in real-time

#### Mark Task Done
1. User taps checkbox/button on task in Today view
2. Task status changes to "Done"
3. Task moves out of active sections (stays in Today if recently done)
4. Syncs immediately

---

## Screen 2: Tasks View

### Purpose
Comprehensive list of all tasks with filtering and inline editing capabilities.

### Layout
- **Header**: "Tasks" title, filter controls, view toggle (list/grouped)
- **Filters**: 
  - Status (All/Todo/Doing/Waiting/Done)
  - Owner (All/Me/Wife/Both)
  - Category (All/Medical/Admin/Home/Gear/Childcare/Money/Family/Other)
  - Due date (All/Overdue/Due Today/Due This Week/No Due Date)
  - Pinned (All/Pinned Only)
- **Task List**: 
  - Each task shows: title, owner badge, due date, status badge, category, pin indicator
  - Inline actions available: done checkbox, owner selector, due date picker, status dropdown, pin toggle
  - Grouped by status or date (user preference)

### User Flows

#### View All Tasks
1. User navigates to Tasks screen
2. Default view shows all tasks (except Done, unless filter enabled)
3. Tasks ordered by: pinned first, then due date, then created date
4. Real-time updates as other user makes changes

#### Filter Tasks
1. User taps filter button/control
2. Filter panel appears with options
3. User selects filters (can combine multiple)
4. List updates to show filtered results
5. Filter state persists in localStorage

#### Edit Task Inline
1. User taps on task row
2. Task expands or inline editor appears
3. User can edit:
   - Title (tap to edit)
   - Owner (tap badge → select Me/Wife/Both)
   - Due date (tap date → date picker)
   - Status (tap status → dropdown: Todo/Doing/Waiting/Done)
   - Pin (tap pin icon → toggle)
   - Category (tap category → selector)
   - Next action (if status is Waiting)
4. Changes save automatically on blur/selection
5. Syncs in real-time

#### Create New Task
1. User taps "Add Task" button
2. Task creation form appears (modal or inline)
3. User fills: title (required), owner, dueDate (optional), category, pin (optional)
4. User submits
5. Task appears in list immediately
6. Syncs to other device

#### Mark Task Done
1. User taps checkbox on task row
2. Task status changes to "Done"
3. Task moves to bottom of list (if Done filter enabled) or disappears
4. Visual feedback (strikethrough animation)
5. Syncs immediately

#### Change Task Owner
1. User taps owner badge on task
2. Owner selector appears (Me/Wife/Both)
3. User selects new owner
4. Badge updates immediately
5. Syncs in real-time

---

## Screen 3: Unknowns View

### Purpose
Track questions and decisions that need to be made, ordered by urgency (decideByDate).

### Layout
- **Header**: "Unknowns" title, filter controls
- **Filters**:
  - Status (All/Open/Resolved/Archived)
  - Owner (All/Me/Wife/Both)
  - Category (All categories)
  - Decide by date (All/Overdue/This Week/This Month)
- **Unknowns List**:
  - Ordered by decideByDate (soonest first)
  - Each unknown shows: question, decideByDate, owner badge, status, category, notes preview
  - Actions: Convert to Task(s), Resolve, Archive, Edit

### User Flows

#### View Unknowns
1. User navigates to Unknowns screen
2. List loads ordered by decideByDate (ascending)
3. Overdue items highlighted
4. Real-time updates as other user adds/resolves unknowns

#### Create Unknown
1. User taps "Add Unknown" button
2. Form appears with fields:
   - Question (required)
   - Decide by date (required)
   - Owner (Me/Wife/Both)
   - Category
   - Notes (optional)
3. User submits
4. Unknown appears in list, ordered by decideByDate
5. Syncs immediately

#### Convert Unknown to Task(s)
1. User taps "Convert to Task" on unknown item
2. Modal/form appears:
   - Pre-filled with unknown's question as task title
   - User can create single task or multiple tasks
   - User sets: owner, dueDate, category for each task
3. User submits
4. Task(s) created and added to Tasks list
5. Unknown status changes to "Resolved" (or user can choose to keep open)
6. Syncs immediately

#### Resolve Unknown
1. User taps "Resolve" on unknown
2. Optional: Add resolution notes
3. Unknown status changes to "Resolved"
4. Resolved unknowns move to bottom or separate section
5. Syncs immediately

#### Archive Unknown
1. User taps "Archive" on unknown
2. Confirmation dialog appears
3. User confirms
4. Unknown status changes to "Archived"
5. Archived unknowns hidden by default (can show with filter)
6. Syncs immediately

#### Edit Unknown
1. User taps on unknown item
2. Edit form appears (modal or inline)
3. User can edit: question, decideByDate, owner, category, notes
4. User saves
5. List reorders if decideByDate changed
6. Syncs immediately

---

## Screen 4: Decisions View

### Purpose
Chronological log of decisions made, with ability to add decisions and create follow-up tasks.

### Layout
- **Header**: "Decisions" title, filter controls
- **Filters**:
  - Category (All categories)
  - Date range (All/This Week/This Month/This Year)
- **Decisions List**:
  - Chronological order (newest first, or oldest first - user preference)
  - Each decision shows: decisionText, date, category, why (if provided), followUps count
  - Actions: View details, Edit, Add follow-up task

### User Flows

#### View Decisions Log
1. User navigates to Decisions screen
2. List loads decisions in chronological order
3. Each decision shows summary with expand option
4. Real-time updates as other user adds decisions

#### Create Decision
1. User taps "Add Decision" button
2. Form appears with fields:
   - Decision text (required)
   - Category (required)
   - Date (defaults to today)
   - Why (optional explanation)
   - Follow-ups (optional - creates tasks)
3. If follow-ups added:
   - User can add multiple follow-up tasks
   - For each: title, owner, dueDate, category
4. User submits
5. Decision appears in log
6. Follow-up tasks created and added to Tasks list
7. Syncs immediately

#### View Decision Details
1. User taps on decision item
2. Decision expands or detail view appears showing:
   - Full decision text
   - Date
   - Category
   - Why (if provided)
   - List of follow-up tasks (with links to tasks)
3. User can edit or add more follow-ups

#### Add Follow-up Task to Existing Decision
1. User taps "Add Follow-up" on decision
2. Task creation form appears (pre-filled with decision context)
3. User fills: title, owner, dueDate, category
4. User submits
5. Task created and linked to decision
6. Follow-up count updates on decision
7. Syncs immediately

#### Edit Decision
1. User taps edit icon on decision
2. Edit form appears with current values
3. User can edit: decisionText, date, category, why
4. User saves
5. Decision updates in log
6. Syncs immediately

---

## Screen 5: Weekly Review

### Purpose
Guided flow to review the week, prioritize tasks, resolve unknowns, and generate a weekly plan.

### Layout
- **Multi-step Flow** (not a single scroll view):
  - Step 1: Pick Top 5 Tasks
  - Step 2: Review Unknowns
  - Step 3: Review Blocked/Waiting Tasks
  - Step 4: Assign Owners & Dates
  - Step 5: Generate Weekly Summary

### User Flows

#### Start Weekly Review
1. User navigates to Weekly Review screen
2. Welcome screen shows: "Let's review the week"
3. User taps "Start Review" button
4. Flow begins with Step 1

#### Step 1: Pick Top 5 Tasks
1. Screen shows list of active tasks (Todo/Doing status)
2. User selects up to 5 tasks as priorities
3. Selected tasks highlighted
4. User can deselect and reselect
5. User taps "Next" to proceed

#### Step 2: Review Unknowns
1. Screen shows unknowns with decideByDate in next 7 days
2. For each unknown, user can:
   - Convert to task(s)
   - Resolve (with notes)
   - Defer (keep as unknown)
3. User reviews all unknowns
4. User taps "Next" to proceed

#### Step 3: Review Blocked/Waiting Tasks
1. Screen shows all tasks with status "Waiting"
2. For each waiting task, user can:
   - Unblock (change status to Todo/Doing)
   - Add next action
   - Update owner
   - Set due date
3. User reviews all blocked tasks
4. User taps "Next" to proceed

#### Step 4: Assign Owners & Dates
1. Screen shows:
   - Selected top 5 tasks
   - New tasks from converted unknowns
   - Unblocked tasks
2. For each task, user assigns:
   - Owner (Me/Wife/Both)
   - Due date (within next 7 days)
3. User can adjust assignments
4. User taps "Next" to proceed

#### Step 5: Generate Weekly Summary
1. Screen shows generated weekly plan summary:
   - Top 5 priorities
   - Assigned tasks (grouped by owner)
   - Resolved unknowns
   - Key decisions made
2. Summary is copyable text (select all, copy)
3. User can:
   - Copy summary
   - Share via system share sheet
   - Start new review
   - Go back to edit
4. All changes from review are saved and synced

#### Complete Weekly Review
1. After generating summary, user taps "Complete Review"
2. All changes saved:
   - Top 5 tasks pinned
   - Unknowns resolved/converted
   - Tasks unblocked and assigned
   - Dates set
3. User returns to Today view
4. All changes sync in real-time

---

## Cross-Screen Flows

### Persona Switching
1. User taps persona indicator (Me/Wife) in header
2. Dropdown/selector appears
3. User selects new persona
4. Saved to localStorage
5. Views update to show persona-specific filters/badges
6. No sync needed (local only)

### Space Sharing
1. User opens app with `?space=<id>` in URL
2. App loads space data from Firestore
3. If space doesn't exist, create new space
4. Space ID persists in URL
5. User can copy URL to share with partner
6. Both users see same data in real-time

### Real-time Sync
- All screens update automatically when other user makes changes
- No manual refresh needed
- Visual indicator (subtle) when data updates
- Conflict resolution: last write wins (simple for MVP)

---

## Data Flow Summary

### Reading Data
- All screens read from Firestore collections:
  - `spaces/{spaceId}/tasks`
  - `spaces/{spaceId}/unknowns`
  - `spaces/{spaceId}/decisions`
- Real-time listeners attached on screen mount
- Filters applied client-side for performance

### Writing Data
- All writes go directly to Firestore
- Optimistic updates for better UX
- Error handling: show toast/alert if write fails
- Retry logic for network issues

### Local Storage
- Persona selection (Me/Wife)
- Filter preferences
- UI preferences (grouping, sorting)

---

## UI/UX Considerations

### Mobile-First Design
- Bottom navigation on mobile
- Swipe gestures where appropriate
- Touch-friendly targets (min 44x44px)
- Responsive layouts for tablet/desktop

### Loading States
- Skeleton loaders for initial data load
- Optimistic updates for actions
- Subtle loading indicators for sync

### Empty States
- Helpful messages when no items
- Quick add prompts
- Onboarding hints for first-time users

### Accessibility
- Keyboard navigation support
- Screen reader labels
- High contrast mode support
- Focus indicators

---

## Technical Implementation Notes

### Screen Components
- Each screen is a Next.js page/route
- Shared components: TaskCard, UnknownCard, DecisionCard
- Reusable filters component
- Modal/dialog components for forms

### State Management
- Firestore real-time listeners for data
- Local state for UI (filters, modals, form inputs)
- URL params for space ID
- localStorage for persona and preferences

### Performance
- Pagination or virtual scrolling for large lists
- Debounced search/filter inputs
- Lazy loading for images (if any)
- Optimize Firestore queries with indexes

