# Laundry Management System - Design Guidelines

## Design Approach

**Selected Framework**: Modern Business Application Design (inspired by Linear, Stripe Dashboard, and Notion)
**Rationale**: Utility-focused productivity tool requiring efficient data management, clear information hierarchy, and streamlined workflows for daily business operations.

## Core Design Principles

1. **Efficiency First**: Minimize clicks to complete tasks, prioritize scannable layouts
2. **Clear Hierarchy**: Distinct visual weight for primary actions vs. secondary information
3. **Data Clarity**: Tables, cards, and lists designed for quick comprehension
4. **Role-Appropriate Views**: Tailored interfaces for Admin, Staff, and Customer roles

---

## Typography System

**Font Stack**: Inter (primary), system-ui (fallback) via Google Fonts CDN

**Hierarchy**:
- Page Titles: text-2xl font-semibold (32px)
- Section Headers: text-xl font-semibold (24px)
- Card/Component Titles: text-lg font-medium (18px)
- Body Text: text-base font-normal (16px)
- Labels/Metadata: text-sm font-medium (14px)
- Captions/Helper Text: text-xs (12px)

---

## Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16**
- Tight spacing: p-2, gap-2 (8px)
- Standard spacing: p-4, gap-4 (16px)
- Section spacing: p-6, py-8 (24px, 32px)
- Page margins: p-8, p-12 (32px, 48px)

**Grid Structure**:
- Dashboard: 12-column responsive grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Content areas: max-w-7xl container with px-4 md:px-8
- Forms: max-w-2xl for optimal readability

---

## Application Structure

### Navigation
**Sidebar Navigation** (Desktop):
- Fixed left sidebar (w-64), full height
- Logo/brand at top (h-16)
- Main navigation items with icons (Heroicons via CDN)
- User profile/settings at bottom
- Collapsible on tablet (hamburger menu)

**Top Bar**:
- Search functionality (prominent, max-w-md)
- Quick action button (e.g., "New Order")
- Notifications icon
- User avatar with dropdown

**Mobile**: Bottom navigation bar with 4-5 key actions

### Dashboard Layout
**Metrics Cards** (Top Section):
- 4-column grid on desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-4)
- Each card: p-6, rounded-lg, border
- Large number (text-3xl font-bold) with label below
- Small trend indicator (text-sm with arrow icon)

**Activity Sections**:
- Recent Orders table
- Revenue chart (use Chart.js or Recharts)
- Pending tasks list
- Quick stats

---

## Component Library

### Tables
- Striped rows for easier scanning
- Sticky header (position-sticky top-0)
- Column headers: text-xs font-semibold uppercase tracking-wide
- Row height: py-4 for comfortable touch targets
- Action buttons in last column (icon buttons, space-x-2)
- Pagination at bottom

### Cards
- Standard card: rounded-lg border p-6
- Card header: flex justify-between items-start mb-4
- Card body: space-y-4
- Hover state: subtle shadow transition

### Forms
- Input fields: h-10, px-3, rounded-md, border
- Labels: text-sm font-medium mb-2
- Field groups: space-y-6
- Two-column layouts for related fields (grid-cols-2 gap-6)
- Action buttons at bottom right (space-x-3)

### Status Badges
- Rounded-full px-3 py-1 text-xs font-medium
- Different styles for: Received, In Progress, Ready, Delivered, Paid, Pending

### Buttons
**Primary**: Solid fill, px-6 py-2.5, rounded-md, font-medium
**Secondary**: Border style, same padding
**Icon Buttons**: Square (h-10 w-10), rounded-md, centered icon

---

## Key Pages Structure

### Order Management
- **List View**: Filterable table with status, customer, service, date columns
- **Detail View**: Two-column layout (order info left, timeline/actions right)
- **Create Order**: Multi-step form (customer selection → services → schedule → review)

### Customer Management
- **Card Grid**: Customer cards with name, contact, order count, last visit
- **Profile View**: Header card with details, tabs for order history and preferences

### Services & Pricing
- **Service Cards**: Grid layout showing service name, base price, duration
- **Pricing Editor**: Inline editing with save/cancel actions

### Staff Management
- **Staff List**: Table with name, role, active orders, performance metrics
- **Assignment View**: Drag-and-drop interface for order assignments

---

## Icons
**Library**: Heroicons (outline style primary, solid for active states)
**Common Icons**: 
- Orders: ClipboardDocumentListIcon
- Customers: UsersIcon
- Services: SparklesIcon
- Staff: UserGroupIcon
- Dashboard: ChartBarIcon
- Settings: CogIcon

---

## Responsive Behavior
- **Desktop (lg:)**: Full sidebar, multi-column layouts, expanded tables
- **Tablet (md:)**: Collapsible sidebar, 2-column grids
- **Mobile (base)**: Bottom nav, single column, simplified tables (card-style rows)

---

## Images
**No hero images** - This is a business application focusing on functionality. Use:
- Logo/brand mark in navigation
- User avatars throughout (circular, w-10 h-10)
- Empty state illustrations for "No orders" scenarios (simple line drawings)
- Optional: Service type icons (wash, iron, dry clean) as small visual identifiers

---

**Design Priority**: Clean, efficient, and professional interface that reduces cognitive load and accelerates daily operations for laundry business staff.