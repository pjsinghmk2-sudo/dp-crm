import { Hono } from 'hono'

type Bindings = { DB: D1Database }
const app = new Hono<{ Bindings: Bindings }>()

// ---- DASHBOARD STATS ----
app.get('/stats', async (c) => {
  const db = c.env.DB
  const now = new Date()
  const monthStart = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-01`

  const [leads, converted, activeProjects, pendingTasks, revenue, teamHours, overdueInvoices, activeCampaigns] = await Promise.all([
    db.prepare(`SELECT COUNT(*) as n FROM leads WHERE created_at >= ?`).bind(monthStart).first<{n:number}>(),
    db.prepare(`SELECT COUNT(*) as n FROM leads WHERE status='Won' AND created_at >= ?`).bind(monthStart).first<{n:number}>(),
    db.prepare(`SELECT COUNT(*) as n FROM projects WHERE status IN ('In Progress','Review')`).first<{n:number}>(),
    db.prepare(`SELECT COUNT(*) as n FROM tasks WHERE status NOT IN ('Done','Cancelled') AND deadline < date('now')`).first<{n:number}>(),
    db.prepare(`SELECT COALESCE(SUM(total),0) as n FROM invoices WHERE status='Paid' AND issued_date >= ?`).bind(monthStart).first<{n:number}>(),
    db.prepare(`SELECT COALESCE(SUM(hours),0) as n FROM time_entries WHERE date >= ?`).bind(monthStart).first<{n:number}>(),
    db.prepare(`SELECT COUNT(*) as n FROM invoices WHERE status='Overdue'`).first<{n:number}>(),
    db.prepare(`SELECT COUNT(*) as n FROM campaigns WHERE status='Active'`).first<{n:number}>(),
  ])

  return c.json({
    leadsThisMonth: leads?.n ?? 0,
    leadsConverted: converted?.n ?? 0,
    activeProjects: activeProjects?.n ?? 0,
    pendingApprovals: pendingTasks?.n ?? 0,
    revenue: revenue?.n ?? 0,
    teamHoursBilled: teamHours?.n ?? 0,
    overdueInvoices: overdueInvoices?.n ?? 0,
    activeCampaigns: activeCampaigns?.n ?? 0,
  })
})

// ---- RECENT ACTIVITY ----
app.get('/activity', async (c) => {
  const limit = Number(c.req.query('limit') ?? 10)
  const rows = await c.env.DB.prepare(`
    SELECT a.*, u.name as user_name, u.avatar as user_avatar, u.color as user_color
    FROM activity_log a
    LEFT JOIN users u ON a.user_id = u.id
    ORDER BY a.created_at DESC LIMIT ?`).bind(limit).all()
  return c.json(rows.results)
})

// ---- TEAM WORKLOAD ----
app.get('/team-workload', async (c) => {
  const monthStart = `${new Date().getFullYear()}-${String(new Date().getMonth()+1).padStart(2,'0')}-01`
  const rows = await c.env.DB.prepare(`
    SELECT u.id, u.name, u.role, u.avatar, u.color,
      COUNT(DISTINCT t.id) as tasks,
      COALESCE(SUM(te.hours),0) as hours
    FROM users u
    LEFT JOIN tasks t ON t.assignee_id = u.id AND t.status NOT IN ('Done','Cancelled')
    LEFT JOIN time_entries te ON te.user_id = u.id AND te.date >= ?
    WHERE u.active=1
    GROUP BY u.id ORDER BY hours DESC`).bind(monthStart).all()
  return c.json(rows.results)
})

export default app
