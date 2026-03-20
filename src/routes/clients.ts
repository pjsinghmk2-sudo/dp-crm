import { Hono } from 'hono'

type Bindings = { DB: D1Database }
const app = new Hono<{ Bindings: Bindings }>()

// LIST clients
app.get('/', async (c) => {
  const status = c.req.query('status')
  const search = c.req.query('search')
  let sql = `SELECT c.*,
    (SELECT COUNT(*) FROM projects p WHERE p.client_id=c.id) as project_count,
    (SELECT COUNT(*) FROM invoices i WHERE i.client_id=c.id AND i.status='Pending') as pending_invoices
    FROM clients c WHERE 1=1`
  const params: string[] = []
  if (status && status!=='All') { sql+=` AND c.status=?`; params.push(status) }
  if (search) { sql+=` AND (c.name LIKE ? OR c.email LIKE ? OR c.contact_person LIKE ?)`; params.push(`%${search}%`,`%${search}%`,`%${search}%`) }
  sql += ` ORDER BY c.created_at DESC`
  const rows = await c.env.DB.prepare(sql).bind(...params).all()
  return c.json(rows.results.map(r => ({ ...r, services: JSON.parse((r as any).services || '[]') })))
})

// GET client detail
app.get('/:id', async (c) => {
  const id = c.req.param('id')
  const client = await c.env.DB.prepare(`SELECT * FROM clients WHERE id=?`).bind(id).first()
  if (!client) return c.json({ error: 'Not found' }, 404)
  const [projects, invoices, campaigns, assets] = await Promise.all([
    c.env.DB.prepare(`SELECT * FROM projects WHERE client_id=? ORDER BY created_at DESC`).bind(id).all(),
    c.env.DB.prepare(`SELECT * FROM invoices WHERE client_id=? ORDER BY issued_date DESC`).bind(id).all(),
    c.env.DB.prepare(`SELECT * FROM campaigns WHERE client_id=? ORDER BY created_at DESC`).bind(id).all(),
    c.env.DB.prepare(`SELECT * FROM assets WHERE client_id=? ORDER BY created_at DESC LIMIT 10`).bind(id).all(),
  ])
  return c.json({
    ...(client as any),
    services: JSON.parse((client as any).services || '[]'),
    projects: projects.results,
    invoices: invoices.results,
    campaigns: campaigns.results,
    assets: assets.results.map(a => ({ ...a, tags: JSON.parse((a as any).tags || '[]') }))
  })
})

// CREATE client
app.post('/', async (c) => {
  const b = await c.req.json()
  const r = await c.env.DB.prepare(`
    INSERT INTO clients (name,contact_person,email,phone,address,city,services,status,since,monthly_value,avatar,notes)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`)
    .bind(b.name,b.contact_person||'',b.email||'',b.phone||'',b.address||'',b.city||'',JSON.stringify(b.services||[]),b.status||'Active',b.since||new Date().toLocaleDateString('en-US',{month:'short',year:'numeric'}),b.monthly_value||0,(b.name||'').substring(0,2).toUpperCase(),b.notes||'')
    .run()
  await c.env.DB.prepare(`INSERT INTO activity_log (user_id,entity_type,entity_id,action,description) VALUES (?,?,?,?,?)`)
    .bind(1,'client',r.meta.last_row_id,'created',`New client ${b.name} added`).run()
  const client = await c.env.DB.prepare(`SELECT * FROM clients WHERE id=?`).bind(r.meta.last_row_id).first()
  return c.json({ ...(client as any), services: JSON.parse((client as any).services||'[]') }, 201)
})

// UPDATE client
app.put('/:id', async (c) => {
  const b = await c.req.json()
  const id = c.req.param('id')
  await c.env.DB.prepare(`
    UPDATE clients SET name=?,contact_person=?,email=?,phone=?,address=?,city=?,services=?,status=?,monthly_value=?,notes=?,updated_at=CURRENT_TIMESTAMP
    WHERE id=?`).bind(b.name,b.contact_person||'',b.email||'',b.phone||'',b.address||'',b.city||'',JSON.stringify(b.services||[]),b.status||'Active',b.monthly_value||0,b.notes||'',id).run()
  const client = await c.env.DB.prepare(`SELECT * FROM clients WHERE id=?`).bind(id).first()
  return c.json({ ...(client as any), services: JSON.parse((client as any).services||'[]') })
})

// DELETE client
app.delete('/:id', async (c) => {
  await c.env.DB.prepare(`DELETE FROM clients WHERE id=?`).bind(c.req.param('id')).run()
  return c.json({ success: true })
})

export default app
