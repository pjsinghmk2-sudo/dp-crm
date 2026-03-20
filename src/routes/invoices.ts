import { Hono } from 'hono'

type Bindings = { DB: D1Database }
const app = new Hono<{ Bindings: Bindings }>()

// LIST invoices
app.get('/', async (c) => {
  const status = c.req.query('status')
  const client_id = c.req.query('client_id')
  let sql = `SELECT i.*, c.name as client_name, c.avatar as client_avatar FROM invoices i LEFT JOIN clients c ON i.client_id=c.id WHERE 1=1`
  const params: any[] = []
  if (status && status!=='All') { sql+=` AND i.status=?`; params.push(status) }
  if (client_id) { sql+=` AND i.client_id=?`; params.push(client_id) }
  sql += ` ORDER BY i.issued_date DESC`
  const rows = await c.env.DB.prepare(sql).bind(...params).all()
  return c.json(rows.results.map((r:any) => ({ ...r, services: JSON.parse(r.services||'[]') })))
})

// GET single invoice
app.get('/:id', async (c) => {
  const row = await c.env.DB.prepare(`SELECT i.*, c.name as client_name, c.email as client_email, c.phone as client_phone FROM invoices i LEFT JOIN clients c ON i.client_id=c.id WHERE i.id=?`).bind(c.req.param('id')).first()
  if (!row) return c.json({ error: 'Not found' }, 404)
  return c.json({ ...(row as any), services: JSON.parse((row as any).services||'[]') })
})

// CREATE invoice
app.post('/', async (c) => {
  const b = await c.req.json()
  // Auto-generate invoice number
  const setting = await c.env.DB.prepare(`SELECT value FROM settings WHERE key='invoice_next_number'`).first<{value:string}>()
  const prefix = (await c.env.DB.prepare(`SELECT value FROM settings WHERE key='invoice_prefix'`).first<{value:string}>())?.value || 'INV-'
  const year = new Date().getFullYear()
  const num = setting?.value || '001'
  const invoice_number = `${prefix}${year}-${num.padStart(3,'0')}`
  await c.env.DB.prepare(`UPDATE settings SET value=?,updated_at=CURRENT_TIMESTAMP WHERE key='invoice_next_number'`).bind(String(Number(num)+1)).run()

  const total = (b.amount||0) + (b.tax||0)
  const r = await c.env.DB.prepare(`
    INSERT INTO invoices (invoice_number,client_id,project_id,amount,tax,total,status,type,services,notes,issued_date,due_date)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`)
    .bind(b.invoice_number||invoice_number,b.client_id,b.project_id||null,b.amount||0,b.tax||0,total,b.status||'Pending',b.type||'Fixed',JSON.stringify(b.services||[]),b.notes||'',b.issued_date||new Date().toISOString().split('T')[0],b.due_date||new Date(Date.now()+15*864e5).toISOString().split('T')[0]).run()

  await c.env.DB.prepare(`INSERT INTO activity_log (user_id,entity_type,entity_id,action,description) VALUES (?,?,?,?,?)`)
    .bind(1,'invoice',r.meta.last_row_id,'created',`Invoice ${invoice_number} created for client`).run()
  const invoice = await c.env.DB.prepare(`SELECT i.*,c.name as client_name FROM invoices i LEFT JOIN clients c ON i.client_id=c.id WHERE i.id=?`).bind(r.meta.last_row_id).first()
  return c.json({ ...(invoice as any), services: JSON.parse((invoice as any).services||'[]') }, 201)
})

// UPDATE invoice (status change, payment)
app.put('/:id', async (c) => {
  const b = await c.req.json()
  const id = c.req.param('id')
  const old = await c.env.DB.prepare(`SELECT * FROM invoices WHERE id=?`).bind(id).first<{status:string,invoice_number:string,total:number,client_id:number}>()
  const paid_date = b.status === 'Paid' ? (b.paid_date || new Date().toISOString().split('T')[0]) : null
  await c.env.DB.prepare(`
    UPDATE invoices SET status=?,amount=?,tax=?,total=?,services=?,notes=?,due_date=?,paid_date=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`)
    .bind(b.status||'Pending',b.amount||0,b.tax||0,(b.amount||0)+(b.tax||0),JSON.stringify(b.services||[]),b.notes||'',b.due_date,paid_date,id).run()

  if (b.status === 'Paid' && old?.status !== 'Paid') {
    await c.env.DB.prepare(`INSERT INTO activity_log (user_id,entity_type,entity_id,action,description) VALUES (?,?,?,?,?)`)
      .bind(1,'invoice',Number(id),'paid',`Invoice ${old?.invoice_number} marked as Paid — ₹${old?.total?.toLocaleString()}`).run()
  }
  const invoice = await c.env.DB.prepare(`SELECT i.*,c.name as client_name FROM invoices i LEFT JOIN clients c ON i.client_id=c.id WHERE i.id=?`).bind(id).first()
  return c.json({ ...(invoice as any), services: JSON.parse((invoice as any).services||'[]') })
})

// DELETE invoice
app.delete('/:id', async (c) => {
  await c.env.DB.prepare(`DELETE FROM invoices WHERE id=?`).bind(c.req.param('id')).run()
  return c.json({ success: true })
})

// SUMMARY
app.get('/stats/summary', async (c) => {
  const [total, paid, pending, overdue] = await Promise.all([
    c.env.DB.prepare(`SELECT COALESCE(SUM(total),0) as n FROM invoices`).first<{n:number}>(),
    c.env.DB.prepare(`SELECT COALESCE(SUM(total),0) as n FROM invoices WHERE status='Paid'`).first<{n:number}>(),
    c.env.DB.prepare(`SELECT COALESCE(SUM(total),0) as n FROM invoices WHERE status='Pending'`).first<{n:number}>(),
    c.env.DB.prepare(`SELECT COALESCE(SUM(total),0) as n FROM invoices WHERE status='Overdue'`).first<{n:number}>(),
  ])
  return c.json({ total: total?.n||0, paid: paid?.n||0, pending: pending?.n||0, overdue: overdue?.n||0 })
})

export default app
