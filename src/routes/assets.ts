import { Hono } from 'hono'

type Bindings = { DB: D1Database }
const app = new Hono<{ Bindings: Bindings }>()

// LIST assets
app.get('/', async (c) => {
  const type = c.req.query('type')
  const client_id = c.req.query('client_id')
  const search = c.req.query('search')
  let sql = `SELECT a.*, c.name as client_name, p.name as project_name
    FROM assets a LEFT JOIN clients c ON a.client_id=c.id LEFT JOIN projects p ON a.project_id=p.id WHERE 1=1`
  const params: any[] = []
  if (type && type!=='all') { sql+=` AND a.type=?`; params.push(type) }
  if (client_id) { sql+=` AND a.client_id=?`; params.push(client_id) }
  if (search) { sql+=` AND (a.name LIKE ? OR a.tags LIKE ?)`; params.push(`%${search}%`,`%${search}%`) }
  sql += ` ORDER BY a.created_at DESC`
  const rows = await c.env.DB.prepare(sql).bind(...params).all()
  return c.json(rows.results.map((r: any) => ({ ...r, tags: JSON.parse(r.tags || '[]') })))
})

// GET single asset
app.get('/:id', async (c) => {
  const row = await c.env.DB.prepare(`SELECT a.*, c.name as client_name, p.name as project_name FROM assets a LEFT JOIN clients c ON a.client_id=c.id LEFT JOIN projects p ON a.project_id=p.id WHERE a.id=?`).bind(c.req.param('id')).first()
  if (!row) return c.json({ error: 'Not found' }, 404)
  return c.json({ ...(row as any), tags: JSON.parse((row as any).tags || '[]') })
})

// CREATE asset
app.post('/', async (c) => {
  const b = await c.req.json()
  const r = await c.env.DB.prepare(`
    INSERT INTO assets (name,type,client_id,project_id,file_url,thumbnail_url,size_bytes,size_label,tags,status,uploaded_by)
    VALUES (?,?,?,?,?,?,?,?,?,?,?)`)
    .bind(b.name,b.type||'file',b.client_id||null,b.project_id||null,b.file_url||'',b.thumbnail_url||'',b.size_bytes||0,b.size_label||'0 KB',JSON.stringify(b.tags||[]),b.status||'Draft',b.uploaded_by||1).run()
  const asset = await c.env.DB.prepare(`SELECT * FROM assets WHERE id=?`).bind(r.meta.last_row_id).first()
  return c.json({ ...(asset as any), tags: JSON.parse((asset as any).tags||'[]') }, 201)
})

// UPDATE asset
app.put('/:id', async (c) => {
  const b = await c.req.json()
  await c.env.DB.prepare(`UPDATE assets SET name=?,type=?,client_id=?,project_id=?,tags=?,status=? WHERE id=?`)
    .bind(b.name,b.type||'file',b.client_id||null,b.project_id||null,JSON.stringify(b.tags||[]),b.status||'Draft',c.req.param('id')).run()
  const asset = await c.env.DB.prepare(`SELECT * FROM assets WHERE id=?`).bind(c.req.param('id')).first()
  return c.json({ ...(asset as any), tags: JSON.parse((asset as any).tags||'[]') })
})

// DELETE asset
app.delete('/:id', async (c) => {
  await c.env.DB.prepare(`DELETE FROM assets WHERE id=?`).bind(c.req.param('id')).run()
  return c.json({ success: true })
})

export default app
