# Study Planner Web App - Design Guidelines

## Design Approach

**Selected Approach:** Design System with Reference Inspiration

**Justification:** As a utility-focused productivity tool with information-dense content, this study planner requires exceptional usability and clear information hierarchy over visual flair. Drawing inspiration from **Notion**, **Todoist**, and **Linear** for their clean, functional approaches to task management.

**Core Principles:**
- Clarity over decoration - every element serves a functional purpose
- Scannable layouts with strong visual hierarchy
- Distraction-free work environment
- Organized dashboard pattern for quick access

---

## Layout System

**Spacing Units:** Use Tailwind units of **2, 3, 4, 6, 8, 12, and 16** consistently throughout (p-4, gap-6, mb-8, etc.)

**Primary Layout Structure:**
- Sidebar navigation (fixed, w-64 on desktop, collapsible on mobile)
- Main content area with max-w-6xl container
- Dashboard grid using 2-3 columns on desktop, single column on mobile

**Dashboard Layout:**
```
├── Header Bar (sticky top, px-6 py-4)
│   ├── Page title + breadcrumbs
│   └── Quick actions (Add Task, Add Note buttons)
├── Main Content Grid (p-6, gap-6)
│   ├── Upcoming Tasks Section (grid column span-2 on lg)
│   ├── Today's Reminders Card (grid column span-1)
│   └── Quick Notes Panel (grid column span-1)
```

---

## Typography

**Font Families:**
- Primary: Inter (via Google Fonts) - headings and UI elements
- Secondary: system-ui fallback for body text

**Hierarchy:**
- Page Titles: text-3xl, font-semibold
- Section Headers: text-xl, font-semibold
- Card Titles: text-lg, font-medium
- Task Names: text-base, font-medium
- Body Text: text-sm, font-normal
- Meta Info (dates, labels): text-xs, font-normal

---

## Component Library

### Navigation Sidebar
- Fixed left sidebar with logo/app name at top
- Icon + label navigation items
- Active state with subtle left border accent
- Sections: Dashboard, All Tasks, Notes, Calendar, Settings
- Collapse to icon-only on tablet/mobile

### Task Cards
- Compact card design with checkbox, title, due date
- Hover state reveals edit/delete actions
- Status indicators: overdue (subtle border treatment), completed (muted text with strikethrough)
- Tag chips for categories (inline, small, rounded)
- Quick expand for task description

### Task List Views
- Table-like rows with alternating subtle background
- Columns: Checkbox | Title | Due Date | Priority | Tags | Actions
- Sortable headers
- Bulk selection with floating action bar

### Reminder Notifications
- Floating toast notifications (top-right corner)
- Dismiss button with timestamp
- Click to view task details
- Queue multiple reminders with stacking

### Notes Section
- Masonry grid layout for note cards (2-3 columns on desktop)
- Each note card: title, preview text (2 lines), timestamp, edit icon
- Click to expand inline or modal view
- Rich text editor for note editing (toolbar with basic formatting)

### Quick Add Modals
- Centered overlay modal with backdrop blur
- Form fields with clear labels and validation
- Date picker with calendar interface
- Category/tag selector with chips
- Save and Cancel actions

### Empty States
- Illustration placeholder (can use simple icon)
- Encouraging message: "No tasks yet. Let's get started!"
- Prominent CTA button

### Dashboard Widgets
- Card containers with rounded corners, subtle shadow
- Header with icon + title
- Content area with appropriate padding (p-4 to p-6)
- Widget types: Stats overview (count badges), Upcoming list, Calendar preview

### Forms
- Stacked label above input
- Input fields with consistent padding (px-4 py-3)
- Focus states with border treatment
- Helper text below inputs (text-xs)
- Error states with inline messages

---

## Responsive Strategy

**Mobile (< 768px):**
- Hamburger menu for sidebar
- Single column layout throughout
- Floating action button for quick add
- Bottom navigation bar for primary actions

**Tablet (768px - 1024px):**
- Collapsible sidebar
- 2-column grid maximum
- Touch-friendly targets (min 44px)

**Desktop (> 1024px):**
- Full sidebar visible
- 3-column dashboard grid
- Hover interactions enabled
- Keyboard shortcuts displayed

---

## Animations & Interactions

**Minimal Animation Strategy:**
- Task completion: subtle fade with checkmark bounce
- Modal entry/exit: fade with slight scale
- Sidebar toggle: smooth slide transition
- NO scroll animations, parallax, or decorative motion
- Focus on instant feedback for user actions

**Interaction Patterns:**
- Inline editing: Click text to edit directly
- Drag-to-reorder for task priorities (desktop only)
- Swipe actions on mobile (swipe left to delete)
- Keyboard navigation support (Tab, Enter, Escape)

---

## Images

**No hero images required** - this is a functional productivity app, not a marketing page.

**Icon Usage:**
- Use **Heroicons** (outline style) via CDN
- Icons for: Tasks, Notes, Calendar, Settings, Add, Edit, Delete, Checkmark, Alert/Reminder
- Size: w-5 h-5 for inline, w-6 h-6 for buttons
- Consistent stroke width throughout

**Placeholder Elements:**
- User avatar circle (top-right corner, initials or profile icon)
- Empty state illustrations (simple, single-color line art)

---

## Key Screens Specification

**Dashboard View:**
- 3-section layout: Today's tasks (left 2/3) + Reminders & Quick Notes (right 1/3)
- Stats row at top: Total tasks, Completed today, Pending
- Recent activity timeline below

**All Tasks View:**
- Filterable list with sidebar filters (status, category, date range)
- Search bar at top
- Bulk actions toolbar when items selected

**Notes View:**
- Masonry grid of note cards
- Search and category filter at top
- Create new note button (sticky or prominent)

**Calendar View:**
- Month calendar with task dots on dates
- Sidebar with selected day's tasks
- Quick add from date selection

---

This design creates a clean, professional study planner that prioritizes usability and information clarity while remaining visually cohesive and modern.