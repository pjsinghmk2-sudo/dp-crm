import { Hono } from 'hono'

type Bindings = { DB: D1Database }
const app = new Hono<{ Bindings: Bindings }>()

// LIST time entries
app.get('/', async (c) => {
  const user_id = c.req.query('user_id')
  const project_id = c.req.query('project_id')
  const date_from = c.req.query('from')
  const date_to = c.req.query('to')
  let sql = `SELECT te.*, u.name as user_name, u.avatar, u.color, p.name as project_name
    FROM time_entries te LEFT JOIN users u ON te.user_id=u.id LEFT JOIN projects p ON te.project_id=p.id WHERE 1=1`
  const params: any[] = []
  if (user_id) { sql+=` AND te.user_id=?`; params.push(user_id) }
  if (project_id) { sql+=` AND te.project_id=?`; params.push(project_id) }
  if (date_from) { sql+=` AND te.date >= ?`; params.push(date_from) }
  if (date_to) { sql+=` AND te.date <= ?`; params.push(date_to) }
  sql += ` ORDER BY te.date DESC, te.id DESC`
  const rows = await c.env.DB.prepare(sql).bind(...params).all()
  return c.json(rows.results)
})

// LOG time entry
app.post('/', async (c) => {
  const b = await c.req.json()
  const r = await c.env.DB.prepare(`INSERT INTO time_entries (user_id,project_id,task_id,description,hours,date,billable) VALUES (?,?,?,?,?,?,?)`)
    .bind(b.user_id||1,b.project_id||null,b.task_id||null,b.description||'',b.hours||0,b.date||new Date().toISOString().split('T')[0],b.billable!==false?1:0).run()
  const entry = await c.env.DB.prepare(`SELECT te.*,u.name as user_name,p.name as project_name FROM time_entries te LEFT JOIN users u ON te.user_id=u.id LEFT JOIN projects p ON te.project_id=p.id WHERE te.id=?`).bind(r.meta.last_row_id).first()
  return c.json(entry, 201)
})

// UPDATE time entry
app.put('/:id', async (c) => {
  const b = await c.req.json()
  await c.env.DB.prepare(`UPDATE time_entries SET project_id=?,description=?,hours=?,date=?,billable=? WHERE id=?`)
    .bind(b.project_id||null,b.description||'',b.hours||0,b.date,b.billable!==false?1:0,c.req.param('id')).run()
  const entry = await c.env.DB.prepare(`SELECT * FROM time_entries WHERE id=?`).bind(c.req.param('id')).first()
  return c.json(entry)
})

// DELETE time entry
app.delete('/:id', async (c) => {
  await c.env.DB.prepare(`DELETE FROM time_entries WHERE id=?`).bind(c.req.param('id')).run()
  return c.json({ success: true })
})

// SUMMARY stats
app.get('/stats/summary', async (c) => {
  const month = c.req.query('month') || `${new Date().getFullYear()}-${String(new Date().getMonth()+1).padStart(2,'0')}`
  const [total, billable, byUser, byProject] = await Promise.all([
    c.env.DB.prepare(`SELECT COALESCE(SUM(hours),0) as n FROM time_entries WHERE date LIKE ?`).bind(`${month}%`).first<{n:number}>(),
    c.env.DB.prepare(`SELECT COALESCE(SUM(hours),0) as n FROM time_entries WHERE date LIKE ? AND billable=1`).bind(`${month}%`).first<{n:number}>(),
    c.env.DB.prepare(`SELECT u.name,u.avatar,u.color,COALESCE(SUM(te.hours),0) as hours FROM time_entries te JOIN users u ON te.user_id=u.id WHERE te.date LIKE ? GROUP BY u.id ORDER BY hours DESC`).bind(`${month}%`).all(),
    c.env.DB.prepare(`SELECT p.name,COALESCE(SUM(te.hours),0) as hours FROM time_entries te JOIN projects p ON te.project_id=p.id WHERE te.date LIKE ? GROUP BY p.id ORDER BY hours DESC LIMIT 5`).bind(`${month}%`).all(),
  ])
  return c.json({ totalHours: total?.n||0, billableHours: billable?.n||0, byUser: byUser.results, byProject: byProject.results })
})

export default app
