import { Hono } from 'hono'

type Bindings = { DB: D1Database }
const app = new Hono<{ Bindings: Bindings }>()

// FULL REPORTS dashboard
app.get('/overview', async (c) => {
  const month = c.req.query('month') || `${new Date().getFullYear()}-${String(new Date().getMonth()+1).padStart(2,'0')}`

  const [leadFunnel, revenueByClient, campaignPerf, teamProd, monthlyRevenue] = await Promise.all([
    // Lead funnel
    c.env.DB.prepare(`SELECT status, COUNT(*) as count, COALESCE(SUM(budget),0) as value FROM leads GROUP BY status ORDER BY CASE status WHEN 'New Lead' THEN 1 WHEN 'Contacted' THEN 2 WHEN 'Qualified' THEN 3 WHEN 'Proposal Sent' THEN 4 WHEN 'Negotiation' THEN 5 WHEN 'Won' THEN 6 WHEN 'Lost' THEN 7 ELSE 8 END`).all(),
    // Revenue by client
    c.env.DB.prepare(`SELECT c.name, c.avatar, COALESCE(SUM(i.total),0) as revenue FROM invoices i JOIN clients c ON i.client_id=c.id WHERE i.status='Paid' GROUP BY c.id ORDER BY revenue DESC`).all(),
    // Campaign performance
    c.env.DB.prepare(`SELECT ca.name, ca.platform, ca.impressions, ca.clicks, ca.conversions, ca.spent, ca.roas, c.name as client_name FROM campaigns ca LEFT JOIN clients c ON ca.client_id=c.id WHERE ca.status='Active' OR ca.impressions>0 ORDER BY ca.impressions DESC LIMIT 5`).all(),
    // Team productivity
    c.env.DB.prepare(`SELECT u.name, u.avatar, u.color, u.role, COUNT(DISTINCT t.id) as tasks_done, COALESCE(SUM(te.hours),0) as hours FROM users u LEFT JOIN tasks t ON t.assignee_id=u.id AND t.status='Done' LEFT JOIN time_entries te ON te.user_id=u.id AND te.date LIKE ? WHERE u.active=1 GROUP BY u.id ORDER BY hours DESC`).bind(`${month}%`).all(),
    // Monthly revenue trend
    c.env.DB.prepare(`SELECT strftime('%Y-%m',issued_date) as month, COALESCE(SUM(total),0) as revenue FROM invoices WHERE status='Paid' AND issued_date >= date('now','-12 months') GROUP BY month ORDER BY month ASC`).all(),
  ])

  const totalLeads = (leadFunnel.results as any[]).reduce((s:number, r:any) => s+r.count, 0)
  const wonLeads = (leadFunnel.results as any[]).find((r:any) => r.status==='Won')?.count || 0
  const conversionRate = totalLeads > 0 ? ((wonLeads/totalLeads)*100).toFixed(1) : '0'

  return c.json({
    conversionRate,
    leadFunnel: leadFunnel.results,
    revenueByClient: revenueByClient.results,
    campaignPerformance: campaignPerf.results,
    teamProductivity: teamProd.results,
    monthlyRevenue: monthlyRevenue.results,
  })
})

export default app
