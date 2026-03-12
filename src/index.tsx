import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Digital Paaji CRM</title>
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚡</text></svg>" />
<link rel="stylesheet" href="/static/styles.css" />
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
</head>
<body>
<div id="app">
  <!-- Sidebar -->
  <aside class="sidebar" id="sidebar">
    <div class="sidebar-header">
      <div class="brand">
        <div class="brand-icon">
          <i class="fa-solid fa-bolt"></i>
        </div>
        <div class="brand-text">
          <span class="brand-name">Digital Paaji</span>
          <span class="brand-sub">CRM Platform</span>
        </div>
      </div>
      <button class="sidebar-toggle" id="sidebarToggle">
        <i class="fa-solid fa-bars"></i>
      </button>
    </div>

    <nav class="sidebar-nav">
      <div class="nav-section">
        <span class="nav-label">Overview</span>
        <a href="#" class="nav-item active" data-page="dashboard">
          <i class="fa-solid fa-chart-pie"></i>
          <span>Dashboard</span>
        </a>
      </div>

      <div class="nav-section">
        <span class="nav-label">Sales</span>
        <a href="#" class="nav-item" data-page="leads">
          <i class="fa-solid fa-funnel"></i>
          <span>Leads</span>
          <span class="nav-badge">12</span>
        </a>
        <a href="#" class="nav-item" data-page="clients">
          <i class="fa-solid fa-building"></i>
          <span>Clients</span>
        </a>
      </div>

      <div class="nav-section">
        <span class="nav-label">Delivery</span>
        <a href="#" class="nav-item" data-page="projects">
          <i class="fa-solid fa-folder-open"></i>
          <span>Projects</span>
        </a>
        <a href="#" class="nav-item" data-page="assets">
          <i class="fa-solid fa-photo-film"></i>
          <span>Assets</span>
        </a>
        <a href="#" class="nav-item" data-page="campaigns">
          <i class="fa-solid fa-bullhorn"></i>
          <span>Campaigns</span>
        </a>
      </div>

      <div class="nav-section">
        <span class="nav-label">Finance</span>
        <a href="#" class="nav-item" data-page="time">
          <i class="fa-solid fa-clock"></i>
          <span>Time Tracking</span>
        </a>
        <a href="#" class="nav-item" data-page="invoices">
          <i class="fa-solid fa-file-invoice-dollar"></i>
          <span>Invoices</span>
        </a>
        <a href="#" class="nav-item" data-page="reports">
          <i class="fa-solid fa-chart-line"></i>
          <span>Reports</span>
        </a>
      </div>

      <div class="nav-section">
        <span class="nav-label">Tools</span>
        <a href="#" class="nav-item" data-page="automation">
          <i class="fa-solid fa-bolt"></i>
          <span>Automation</span>
        </a>
        <a href="#" class="nav-item" data-page="ai">
          <i class="fa-solid fa-sparkles"></i>
          <span>AI Assistant</span>
        </a>
        <a href="#" class="nav-item" data-page="settings">
          <i class="fa-solid fa-gear"></i>
          <span>Settings</span>
        </a>
      </div>
    </nav>

    <div class="sidebar-footer">
      <div class="user-profile">
        <div class="user-avatar">
          <span>SK</span>
        </div>
        <div class="user-info">
          <span class="user-name">Simran Kaur</span>
          <span class="user-role">Super Admin</span>
        </div>
        <button class="user-menu-btn">
          <i class="fa-solid fa-ellipsis-vertical"></i>
        </button>
      </div>
    </div>
  </aside>

  <!-- Main Content -->
  <main class="main-content" id="mainContent">
    <!-- Top Bar -->
    <header class="topbar">
      <div class="topbar-left">
        <h1 class="page-title" id="pageTitle">Dashboard</h1>
        <div class="breadcrumb" id="breadcrumb">
          <span>Digital Paaji</span>
          <i class="fa-solid fa-chevron-right"></i>
          <span>Dashboard</span>
        </div>
      </div>
      <div class="topbar-right">
        <div class="search-bar">
          <i class="fa-solid fa-search"></i>
          <input type="text" placeholder="Search anything..." />
          <kbd>Ctrl K</kbd>
        </div>
        <button class="icon-btn" title="Notifications">
          <i class="fa-solid fa-bell"></i>
          <span class="notification-dot"></span>
        </button>
        <button class="icon-btn" title="Help">
          <i class="fa-solid fa-circle-question"></i>
        </button>
      </div>
    </header>

    <!-- Page Content -->
    <div class="page-content" id="pageContent">
      <!-- Content injected by JS -->
    </div>
  </main>
</div>

<script src="/static/app.js"></script>
</body>
</html>`)
})

export default app
