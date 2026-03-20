import { Hono } from 'hono'

type Bindings = { DB: D1Database }
const app = new Hono<{ Bindings: Bindings }>()

// LIST automations
app.get('/', async (c) => {
  const rows = await c.env.DB.prepare(`SELECT * FROM automations ORDER BY id ASC`).all()
  return c.json(rows.results)
})

// CREATE automation
app.post('/', async (c) => {
  const b = await c.req.json()
  const r = await c.env.DB.prepare(`INSERT INTO automations (name,description,trigger_event,action,active,config) VALUES (?,?,?,?,?,?)`)
    .bind(b.name,b.description||'',b.trigger_event,b.action,b.active!==false?1:0,JSON.stringify(b.config||{})).run()
  const auto = await c.env.DB.prepare(`SELECT * FROM automations WHERE id=?`).bind(r.meta.last_row_id).first()
  return c.json(auto, 201)
})

// TOGGLE automation
app.patch('/:id/toggle', async (c) => {
  const id = c.req.param('id')
  const auto = await c.env.DB.prepare(`SELECT active FROM automations WHERE id=?`).bind(id).first<{active:number}>()
  const newState = auto?.active ? 0 : 1
  await c.env.DB.prepare(`UPDATE automations SET active=? WHERE id=?`).bind(newState, id).run()
  return c.json({ id: Number(id), active: newState === 1 })
})

// DELETE automation
app.delete('/:id', async (c) => {
  await c.env.DB.prepare(`DELETE FROM automations WHERE id=?`).bind(c.req.param('id')).run()
  return c.json({ success: true })
})

export default app
