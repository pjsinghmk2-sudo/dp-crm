import { Hono } from 'hono'

type Bindings = { DB: D1Database }
const app = new Hono<{ Bindings: Bindings }>()

// LIST leads with optional filter
app.get('/', async (c) => {
  const status = c.req.query('status')
  const search = c.req.query('search')
  let sql = `SELECT l.*, u.name as assigned_name FROM leads l LEFT JOIN users u ON l.assigned_to=u.id WHERE 1=1`
  const params: string[] = []
  if (status && status !== 'All') { sql += ` AND l.status=?`; params.push(status) }
  if (search) { sql += ` AND (l.name LIKE ? OR l.company LIKE ? OR l.email LIKE ?)`; params.push(`%${search}%`,`%${search}%`,`%${search}%`) }
  sql += ` ORDER BY l.created_at DESC`
  const rows = await c.env.DB.prepare(sql).bind(...params).all()
  return c.json(rows.results)
})

// GET single lead
app.get('/:id', async (c) => {
  const row = await c.env.DB.prepare(`SELECT l.*, u.name as assigned_name FROM leads l LEFT JOIN users u ON l.assigned_to=u.id WHERE l.id=?`).bind(c.req.param('id')).first()
  if (!row) return c.json({ error: 'Not found' }, 404)
  const notesList = await c.env.DB.prepare(`SELECT ln.*, u.name as author FROM lead_notes ln LEFT JOIN users u ON ln.user_id=u.id WHERE ln.lead_id=? ORDER BY ln.created_at DESC`).bind(c.req.param('id')).all()
  return c.json({ ...row, lead_notes: notesList.results })
})

// CREATE lead
app.post('/', async (c) => {
  const b = await c.req.json()
  const r = await c.env.DB.prepare(`
    INSERT INTO leads (name,company,email,phone,service,source,budget,status,notes,assigned_to)
    VALUES (?,?,?,?,?,?,?,?,?,?)`)
    .bind(b.name,b.company||'',b.email||'',b.phone||'',b.service||'',b.source||'Website',b.budget||0,b.status||'New Lead',b.notes||'',b.assigned_to||1)
    .run()
  await c.env.DB.prepare(`INSERT INTO activity_log (user_id,entity_type,entity_id,action,description) VALUES (?,?,?,?,?)`)
    .bind(1,'lead',r.meta.last_row_id,'created',`New lead ${b.name} from ${b.company||'—'} added`).run()
  const lead = await c.env.DB.prepare(`SELECT * FROM leads WHERE id=?`).bind(r.meta.last_row_id).first()
  return c.json(lead, 201)
})

// UPDATE lead
app.put('/:id', async (c) => {
  const b = await c.req.json()
  const id = c.req.param('id')
  const old = await c.env.DB.prepare(`SELECT * FROM leads WHERE id=?`).bind(id).first<{status:string,name:string}>()
  await c.env.DB.prepare(`
    UPDATE leads SET name=?,company=?,email=?,phone=?,service=?,source=?,budget=?,status=?,notes=?,assigned_to=?,updated_at=CURRENT_TIMESTAMP
    WHERE id=?`).bind(b.name,b.company||'',b.email||'',b.phone||'',b.service||'',b.source||'Website',b.budget||0,b.status||'New Lead',b.notes||'',b.assigned_to||1,id).run()

  // Auto-convert to client if Won
  if (b.status === 'Won' && old?.status !== 'Won') {
    const existing = await c.env.DB.prepare(`SELECT id FROM clients WHERE email=?`).bind(b.email).first<{id:number}>()
    if (!existing && b.email) {
      const cr = await c.env.DB.prepare(`INSERT INTO clients (name,contact_person,email,phone,services,status,monthly_value,avatar) VALUES (?,?,?,?,?,?,?,?)`)
        .bind(b.company||b.name,b.name,b.email||'',b.phone||'',JSON.stringify([b.service||'General']),'Active',b.budget||0,(b.company||b.name).substring(0,2).toUpperCase()).run()
      await c.env.DB.prepare(`UPDATE leads SET client_id=? WHERE id=?`).bind(cr.meta.last_row_id, id).run()
    }
    await c.env.DB.prepare(`INSERT INTO activity_log (user_id,entity_type,entity_id,action,description) VALUES (?,?,?,?,?)`)
      .bind(1,'lead',Number(id),'won',`Lead ${old?.name} marked as Won — client created`).run()
  }

  await c.env.DB.prepare(`INSERT INTO activity_log (user_id,entity_type,entity_id,action,description) VALUES (?,?,?,?,?)`)
    .bind(1,'lead',Number(id),'updated',`Lead ${b.name} status updated to ${b.status}`).run()
  const lead = await c.env.DB.prepare(`SELECT * FROM leads WHERE id=?`).bind(id).first()
  return c.json(lead)
})

// DELETE lead
app.delete('/:id', async (c) => {
  const id = c.req.param('id')
  await c.env.DB.prepare(`DELETE FROM leads WHERE id=?`).bind(id).run()
  return c.json({ success: true })
})

// ADD NOTE to lead
app.post('/:id/notes', async (c) => {
  const b = await c.req.json()
  const r = await c.env.DB.prepare(`INSERT INTO lead_notes (lead_id,user_id,body) VALUES (?,?,?)`)
    .bind(c.req.param('id'), b.user_id||1, b.body).run()
  const note = await c.env.DB.prepare(`SELECT ln.*,u.name as author FROM lead_notes ln LEFT JOIN users u ON ln.user_id=u.id WHERE ln.id=?`).bind(r.meta.last_row_id).first()
  return c.json(note, 201)
})

// PIPELINE summary
app.get('/stats/pipeline', async (c) => {
  const rows = await c.env.DB.prepare(`
    SELECT status, COUNT(*) as count, COALESCE(SUM(budget),0) as value
    FROM leads GROUP BY status`).all()
  return c.json(rows.results)
})

export default app
