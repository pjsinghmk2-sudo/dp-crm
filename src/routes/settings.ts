import { Hono } from 'hono'

type Bindings = { DB: D1Database }
const app = new Hono<{ Bindings: Bindings }>()

// LIST users
app.get('/users', async (c) => {
  const rows = await c.env.DB.prepare(`SELECT id,name,email,role,avatar,color,active,created_at FROM users ORDER BY id ASC`).all()
  return c.json(rows.results)
})

// CREATE user
app.post('/users', async (c) => {
  const b = await c.req.json()
  const r = await c.env.DB.prepare(`INSERT INTO users (name,email,password_hash,role,avatar,color) VALUES (?,?,?,?,?,?)`)
    .bind(b.name,b.email,'hashed_placeholder',b.role||'staff',(b.name||'').substring(0,2).toUpperCase(),b.color||'#3b82f6').run()
  const user = await c.env.DB.prepare(`SELECT id,name,email,role,avatar,color,active FROM users WHERE id=?`).bind(r.meta.last_row_id).first()
  return c.json(user, 201)
})

// UPDATE user
app.put('/users/:id', async (c) => {
  const b = await c.req.json()
  await c.env.DB.prepare(`UPDATE users SET name=?,email=?,role=?,color=?,active=? WHERE id=?`)
    .bind(b.name,b.email,b.role||'staff',b.color||'#3b82f6',b.active!==false?1:0,c.req.param('id')).run()
  const user = await c.env.DB.prepare(`SELECT id,name,email,role,avatar,color,active FROM users WHERE id=?`).bind(c.req.param('id')).first()
  return c.json(user)
})

// DELETE user
app.delete('/users/:id', async (c) => {
  await c.env.DB.prepare(`DELETE FROM users WHERE id=?`).bind(c.req.param('id')).run()
  return c.json({ success: true })
})

// GET all settings
app.get('/all', async (c) => {
  const rows = await c.env.DB.prepare(`SELECT key,value FROM settings ORDER BY key ASC`).all()
  const settings: Record<string, string> = {}
  for (const r of rows.results as any[]) { settings[r.key] = r.value }
  return c.json(settings)
})

// UPDATE setting
app.put('/setting/:key', async (c) => {
  const b = await c.req.json()
  await c.env.DB.prepare(`INSERT OR REPLACE INTO settings (key,value,updated_at) VALUES (?,?,CURRENT_TIMESTAMP)`)
    .bind(c.req.param('key'), b.value).run()
  return c.json({ success: true, key: c.req.param('key'), value: b.value })
})

export default app
