import { Hono } from 'hono'

type Bindings = { DB: D1Database }
const app = new Hono<{ Bindings: Bindings }>()

// LIST campaigns
app.get('/', async (c) => {
  const status = c.req.query('status')
  const client_id = c.req.query('client_id')
  let sql = `SELECT ca.*, c.name as client_name FROM campaigns ca LEFT JOIN clients c ON ca.client_id=c.id WHERE 1=1`
  const params: any[] = []
  if (status && status!=='All') { sql+=` AND ca.status=?`; params.push(status) }
  if (client_id) { sql+=` AND ca.client_id=?`; params.push(client_id) }
  sql += ` ORDER BY ca.created_at DESC`
  const rows = await c.env.DB.prepare(sql).bind(...params).all()
  return c.json(rows.results)
})

// GET single campaign
app.get('/:id', async (c) => {
  const id = c.req.param('id')
  const campaign = await c.env.DB.prepare(`SELECT ca.*, c.name as client_name FROM campaigns ca LEFT JOIN clients c ON ca.client_id=c.id WHERE ca.id=?`).bind(id).first()
  if (!campaign) return c.json({ error: 'Not found' }, 404)
  const posts = await c.env.DB.prepare(`SELECT cp.*, a.name as asset_name FROM campaign_posts cp LEFT JOIN assets a ON cp.asset_id=a.id WHERE cp.campaign_id=? ORDER BY cp.scheduled_at ASC`).bind(id).all()
  return c.json({ ...campaign, posts: posts.results })
})

// CREATE campaign
app.post('/', async (c) => {
  const b = await c.req.json()
  const r = await c.env.DB.prepare(`
    INSERT INTO campaigns (name,client_id,platform,status,budget,spent,start_date,end_date)
    VALUES (?,?,?,?,?,?,?,?)`)
    .bind(b.name,b.client_id||null,b.platform||'Meta',b.status||'Draft',b.budget||0,0,b.start_date||null,b.end_date||null).run()
  await c.env.DB.prepare(`INSERT INTO activity_log (user_id,entity_type,entity_id,action,description) VALUES (?,?,?,?,?)`)
    .bind(1,'campaign',r.meta.last_row_id,'created',`Campaign "${b.name}" created`).run()
  const campaign = await c.env.DB.prepare(`SELECT * FROM campaigns WHERE id=?`).bind(r.meta.last_row_id).first()
  return c.json(campaign, 201)
})

// UPDATE campaign stats
app.put('/:id', async (c) => {
  const b = await c.req.json()
  const id = c.req.param('id')
  await c.env.DB.prepare(`
    UPDATE campaigns SET name=?,platform=?,status=?,budget=?,spent=?,impressions=?,clicks=?,conversions=?,ctr=?,roas=?,start_date=?,end_date=?,updated_at=CURRENT_TIMESTAMP
    WHERE id=?`).bind(b.name,b.platform||'Meta',b.status||'Draft',b.budget||0,b.spent||0,b.impressions||0,b.clicks||0,b.conversions||0,b.ctr||0,b.roas||0,b.start_date||null,b.end_date||null,id).run()
  const campaign = await c.env.DB.prepare(`SELECT ca.*,c.name as client_name FROM campaigns ca LEFT JOIN clients c ON ca.client_id=c.id WHERE ca.id=?`).bind(id).first()
  return c.json(campaign)
})

// DELETE campaign
app.delete('/:id', async (c) => {
  await c.env.DB.prepare(`DELETE FROM campaigns WHERE id=?`).bind(c.req.param('id')).run()
  return c.json({ success: true })
})

// CONTENT CALENDAR - campaign posts
app.get('/:id/posts', async (c) => {
  const rows = await c.env.DB.prepare(`SELECT cp.*,a.name as asset_name FROM campaign_posts cp LEFT JOIN assets a ON cp.asset_id=a.id WHERE cp.campaign_id=? ORDER BY cp.scheduled_at ASC`).bind(c.req.param('id')).all()
  return c.json(rows.results)
})

app.post('/:id/posts', async (c) => {
  const b = await c.req.json()
  const r = await c.env.DB.prepare(`INSERT INTO campaign_posts (campaign_id,client_id,platform,caption,hashtags,asset_id,scheduled_at,status) VALUES (?,?,?,?,?,?,?,?)`)
    .bind(c.req.param('id'),b.client_id||null,b.platform||'Meta',b.caption||'',b.hashtags||'',b.asset_id||null,b.scheduled_at||null,b.status||'Draft').run()
  const post = await c.env.DB.prepare(`SELECT * FROM campaign_posts WHERE id=?`).bind(r.meta.last_row_id).first()
  return c.json(post, 201)
})

// All calendar posts (across campaigns)
app.get('/calendar/all', async (c) => {
  const month = c.req.query('month')
  let sql = `SELECT cp.*, ca.name as campaign_name, c.name as client_name FROM campaign_posts cp LEFT JOIN campaigns ca ON cp.campaign_id=ca.id LEFT JOIN clients c ON cp.client_id=c.id WHERE 1=1`
  const params: any[] = []
  if (month) { sql+=` AND cp.scheduled_at LIKE ?`; params.push(`${month}%`) }
  sql += ` ORDER BY cp.scheduled_at ASC`
  const rows = await c.env.DB.prepare(sql).bind(...params).all()
  return c.json(rows.results)
})

export default app
