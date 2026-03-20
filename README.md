# Digital Paaji CRM

## Project Overview
- **Name**: Digital Paaji CRM
- **Goal**: Full-stack CRM platform for a digital marketing agency
- **Platform**: Hono (TypeScript) + Cloudflare Pages + D1 SQLite
- **Status**: ✅ Fully Functional

## Live URL
- **Local Dev**: http://localhost:3000
- **Public Sandbox**: https://3000-isbuv4r330gjr07ecu4y1-18e660f9.sandbox.novita.ai

## Features (All Implemented & Working)

### 📊 Dashboard
- KPI cards: Leads this month, Conversions, Active Projects, Overdue Tasks, Revenue, Hours Billed
- Recent activity feed from DB
- Team workload chart
- Quick action buttons

### 🎯 Leads (Full CRM Pipeline)
- Pipeline stages: New Lead → Contacted → Qualified → Proposal Sent → Negotiation → Won/Lost
- Visual pipeline bar chart
- Full CRUD (Create, Read, Update, Delete)
- Lead notes/history
- Auto-convert lead to client when marked "Won"
- Search & filter by status

### 🏢 Clients
- Client cards with service tags
- Detailed view with tabs: Overview, Projects, Invoices, Campaigns
- Full CRUD with service management (comma-separated)
- Computed fields: project count, pending invoices

### 📁 Projects (Kanban + List View)
- Kanban board with drag-style status columns
- Task management with status tracking (Todo, In Progress, Review, Done)
- Auto-progress calculation when tasks marked Done
- Team member assignment
- Time log per project

### ✅ Tasks
- Full CRUD
- Priority: Critical, High, Medium, Low
- Status: Todo, In Progress, Review, Done
- Auto-updates project progress when task completed
- Inline task toggle in project detail

### 🖼️ Assets
- Asset library (image, video, design, document, file)
- Filter by type, search by name/tags
- Client and project association
- Status: Draft, Approved, Archived

### 📣 Campaigns
- Platform tracking: Meta, Google, Instagram, LinkedIn, Twitter, YouTube
- KPI stats: Budget, Spent, Impressions, Conversions
- ROAS and CTR tracking
- Full CRUD with stats update
- Campaign posts / content calendar

### ⏰ Time Tracking
- Log time by team member and project
- Monthly summaries by user and project
- Billable vs non-billable tracking
- Billability rate calculation

### 💰 Invoices
- Auto-generated invoice numbers (INV-2026-XXX)
- Status: Pending, Paid, Overdue
- One-click "Mark Paid" button
- Summary stats: Total, Paid, Pending, Overdue
- Services list support

### 📈 Reports
- Lead funnel visualization
- Revenue by client
- Team productivity table
- Campaign performance table
- Conversion rate calculation

### ⚡ Automation Engine
- Create automations with trigger/action pairs
- Toggle active/inactive
- Run counter
- Built-in automations: Auto-assign leads, Lead won → create project, Overdue alerts

### 🤖 AI Assistant
- Smart query routing based on keywords
- Answers questions about leads, invoices, projects, campaigns, revenue, team
- Quick action chips

### ⚙️ Settings
- Team members (Users & Roles) - Full CRUD
- General settings (company name, invoice prefix, currency)
- Integrations panel (WhatsApp, Google Workspace, Slack, Razorpay, Mailchimp)

## API Endpoints (All 200 OK)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/health | Health check |
| GET | /api/dashboard/stats | KPI metrics |
| GET | /api/dashboard/activity | Recent activity |
| GET | /api/dashboard/team-workload | Team hours |
| GET/POST | /api/leads | List/Create leads |
| GET/PUT/DELETE | /api/leads/:id | Single lead CRUD |
| POST | /api/leads/:id/notes | Add lead note |
| GET | /api/leads/stats/pipeline | Pipeline summary |
| GET/POST | /api/clients | List/Create clients |
| GET/PUT/DELETE | /api/clients/:id | Single client CRUD |
| GET/POST | /api/projects | List/Create projects |
| GET/PUT/DELETE | /api/projects/:id | Single project CRUD |
| GET/POST | /api/tasks | List/Create tasks |
| GET/PUT/DELETE | /api/tasks/:id | Single task CRUD |
| GET/POST | /api/assets | List/Upload assets |
| GET/PUT/DELETE | /api/assets/:id | Single asset CRUD |
| GET/POST | /api/campaigns | List/Create campaigns |
| GET/PUT/DELETE | /api/campaigns/:id | Single campaign CRUD |
| GET | /api/campaigns/calendar/all | Content calendar |
| GET/POST | /api/time | List/Log time |
| DELETE | /api/time/:id | Delete time entry |
| GET | /api/time/stats/summary | Time summary stats |
| GET/POST | /api/invoices | List/Create invoices |
| GET/PUT/DELETE | /api/invoices/:id | Single invoice CRUD |
| GET | /api/invoices/stats/summary | Invoice summary |
| GET | /api/reports/overview | Full reports data |
| GET/POST | /api/automations | List/Create automations |
| PATCH | /api/automations/:id/toggle | Toggle automation |
| DELETE | /api/automations/:id | Delete automation |
| GET | /api/settings/users | List users |
| POST | /api/settings/users | Create user |
| PUT | /api/settings/users/:id | Update user |
| DELETE | /api/settings/users/:id | Delete user |
| GET | /api/settings/all | All settings |
| PUT | /api/settings/setting/:key | Update setting |

## Data Architecture
- **Database**: Cloudflare D1 (SQLite) — local dev via `--local` flag
- **Tables**: users, clients, leads, lead_notes, projects, project_members, tasks, task_comments, assets, campaigns, campaign_posts, time_entries, invoices, automations, activity_log, settings
- **Seed Data**: 5 users, 6 clients, 10 leads, 7 projects, 15 tasks, 5 campaigns, 7 invoices, 15 time entries, 6 automations

## Tech Stack
- **Backend**: Hono v4 (TypeScript) on Cloudflare Pages/Workers
- **Frontend**: Vanilla JS (ES2020) + Tailwind CSS via CDN + Font Awesome icons
- **Database**: Cloudflare D1 (SQLite)
- **Build**: Vite + @hono/vite-cloudflare-pages
- **Dev Server**: wrangler pages dev + PM2

## Development
```bash
# Install
npm install

# Migrate (first time)
npx wrangler d1 migrations apply digital-paaji-production --local
npx wrangler d1 execute digital-paaji-production --local --file=migrations/0002_seed.sql

# Build & Start
npm run build
pm2 start ecosystem.config.cjs

# Restart
pm2 restart digital-paaji-crm
```

## Last Updated: March 20, 2026
