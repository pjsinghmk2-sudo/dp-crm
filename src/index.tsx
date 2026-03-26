import { Hono } from 'hono'
import { cors } from 'hono/cors'
import dashboard from './routes/dashboard'
import leads from './routes/leads'
import clients from './routes/clients'
import projects from './routes/projects'
import tasks from './routes/tasks'
import assets from './routes/assets'
import campaigns from './routes/campaigns'
import time from './routes/time'
import invoices from './routes/invoices'
import reports from './routes/reports'
import automations from './routes/automations'
import settings from './routes/settings'

type Bindings = { DB: D1Database }
const app = new Hono<{ Bindings: Bindings }>()

// CORS for API
app.use('/api/*', cors())

// ---- API ROUTES ----
app.route('/api/dashboard', dashboard)
app.route('/api/leads', leads)
app.route('/api/clients', clients)
app.route('/api/projects', projects)
app.route('/api/tasks', tasks)
app.route('/api/assets', assets)
app.route('/api/campaigns', campaigns)
app.route('/api/time', time)
app.route('/api/invoices', invoices)
app.route('/api/reports', reports)
app.route('/api/automations', automations)
app.route('/api/settings', settings)

// Health check
app.get('/api/health', (c) => c.json({ status: 'ok', timestamp: new Date().toISOString() }))

// ---- FRONTEND (SPA shell) ----
app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0" />
<meta name="theme-color" content="#f0f4f8" />
<title>Digital Paaji CRM</title>
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚡</text></svg>" />
<link rel="stylesheet" href="/static/styles.css" />
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" crossorigin="anonymous" />
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
</head>
<body>
<div id="app">
  <aside class="sidebar" id="sidebar">
    <div class="sidebar-header">
      <div class="brand">
        <div class="brand-icon"><i class="fa-solid fa-bolt"></i></div>
        <div class="brand-text">
          <span class="brand-name">Digital Paaji</span>
          <span class="brand-sub">CRM Platform</span>
        </div>
      </div>
      <button class="sidebar-toggle" id="sidebarToggle"><i class="fa-solid fa-bars"></i></button>
    </div>
    <nav class="sidebar-nav">
      <div class="nav-section">
        <span class="nav-label">Overview</span>
        <a href="#" class="nav-item active" data-page="dashboard"><i class="fa-solid fa-chart-pie"></i><span>Dashboard</span></a>
      </div>
      <div class="nav-section">
        <span class="nav-label">Sales</span>
        <a href="#" class="nav-item" data-page="leads"><i class="fa-solid fa-funnel"></i><span>Leads</span><span class="nav-badge" id="nb-leads">—</span></a>
        <a href="#" class="nav-item" data-page="clients"><i class="fa-solid fa-building"></i><span>Clients</span></a>
      </div>
      <div class="nav-section">
        <span class="nav-label">Delivery</span>
        <a href="#" class="nav-item" data-page="projects"><i class="fa-solid fa-folder-open"></i><span>Projects</span></a>
        <a href="#" class="nav-item" data-page="assets"><i class="fa-solid fa-photo-film"></i><span>Assets</span></a>
        <a href="#" class="nav-item" data-page="campaigns"><i class="fa-solid fa-bullhorn"></i><span>Campaigns</span></a>
      </div>
      <div class="nav-section">
        <span class="nav-label">Finance</span>
        <a href="#" class="nav-item" data-page="time"><i class="fa-solid fa-clock"></i><span>Time Tracking</span></a>
        <a href="#" class="nav-item" data-page="invoices"><i class="fa-solid fa-file-invoice-dollar"></i><span>Invoices</span><span class="nav-badge badge-red" id="nb-invoices" style="display:none"></span></a>
        <a href="#" class="nav-item" data-page="reports"><i class="fa-solid fa-chart-line"></i><span>Reports</span></a>
      </div>
      <div class="nav-section">
        <span class="nav-label">Tools</span>
        <a href="#" class="nav-item" data-page="automation"><i class="fa-solid fa-bolt"></i><span>Automation</span></a>
        <a href="#" class="nav-item" data-page="ai"><i class="fa-solid fa-sparkles"></i><span>AI Assistant</span></a>
        <a href="#" class="nav-item" data-page="settings"><i class="fa-solid fa-gear"></i><span>Settings</span></a>
      </div>
    </nav>
    <div class="sidebar-footer">
      <div class="user-profile">
        <div class="user-avatar"><span>SK</span></div>
        <div class="user-info">
          <span class="user-name">Simran Kaur</span>
          <span class="user-role">Super Admin</span>
        </div>
        <button class="user-menu-btn"><i class="fa-solid fa-ellipsis-vertical"></i></button>
      </div>
    </div>
  </aside>

  <main class="main-content" id="mainContent">
    <header class="topbar">
      <div class="topbar-left">
        <h1 class="page-title" id="pageTitle">Dashboard</h1>
        <div class="breadcrumb" id="breadcrumb">
          <span>Digital Paaji</span><i class="fa-solid fa-chevron-right"></i><span>Dashboard</span>
        </div>
      </div>
      <div class="topbar-right">
        <div class="search-bar">
          <i class="fa-solid fa-search"></i>
          <input type="text" id="globalSearch" placeholder="Search anything..." />
          <kbd>Ctrl K</kbd>
        </div>
        <button class="icon-btn" title="Notifications" id="notifBtn">
          <i class="fa-solid fa-bell"></i>
          <span class="notification-dot" id="notifDot"></span>
        </button>
        <button class="icon-btn" title="Help"><i class="fa-solid fa-circle-question"></i></button>
      </div>
    </header>
    <div class="page-content" id="pageContent">
      <div class="loading-state"><div class="spinner"></div><p>Loading...</p></div>
    </div>
  </main>
</div>
<script src="/static/app.js"></script>
</body>
</html>`)
})

export default app
