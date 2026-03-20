import { Hono } from 'hono'

type Bindings = { DB: D1Database }
const app = new Hono<{ Bindings: Bindings }>()

// LIST all tasks (with filters)
app.get('/', async (c) => {
  const status = c.req.query('status')
  const assignee = c.req.query('assignee_id')
  const project = c.req.query('project_id')
  const priority = c.req.query('priority')
  let sql = `SELECT t.*, u.name as assignee_name, u.avatar as assignee_avatar, u.color as assignee_color,
    p.name as project_name, (SELECT COUNT(*) FROM task_comments tc WHERE tc.task_id=t.id) as comments
    FROM tasks t LEFT JOIN users u ON t.assignee_id=u.id LEFT JOIN projects p ON t.project_id=p.id WHERE 1=1`
  const params: any[] = []
  if (status && status!=='All') { sql+=` AND t.status=?`; params.push(status) }
  if (assignee) { sql+=` AND t.assignee_id=?`; params.push(assignee) }
  if (project) { sql+=` AND t.project_id=?`; params.push(project) }
  if (priority) { sql+=` AND t.priority=?`; params.push(priority) }
  sql += ` ORDER BY CASE t.priority WHEN 'Critical' THEN 1 WHEN 'High' THEN 2 WHEN 'Medium' THEN 3 ELSE 4 END, t.deadline ASC`
  const rows = await c.env.DB.prepare(sql).bind(...params).all()
  return c.json(rows.results)
})

// GET single task
app.get('/:id', async (c) => {
  const task = await c.env.DB.prepare(`SELECT t.*, u.name as assignee_name, p.name as project_name FROM tasks t LEFT JOIN users u ON t.assignee_id=u.id LEFT JOIN projects p ON t.project_id=p.id WHERE t.id=?`).bind(c.req.param('id')).first()
  if (!task) return c.json({ error: 'Not found' }, 404)
  const comments = await c.env.DB.prepare(`SELECT tc.*, u.name as author, u.avatar FROM task_comments tc LEFT JOIN users u ON tc.user_id=u.id WHERE tc.task_id=? ORDER BY tc.created_at ASC`).bind(c.req.param('id')).all()
  return c.json({ ...task, comments: comments.results })
})

// CREATE task
app.post('/', async (c) => {
  const b = await c.req.json()
  const r = await c.env.DB.prepare(`
    INSERT INTO tasks (title,description,project_id,assignee_id,status,priority,deadline)
    VALUES (?,?,?,?,?,?,?)`)
    .bind(b.title,b.description||'',b.project_id||null,b.assignee_id||null,b.status||'Todo',b.priority||'Medium',b.deadline||null).run()
  await c.env.DB.prepare(`INSERT INTO activity_log (user_id,entity_type,entity_id,action,description) VALUES (?,?,?,?,?)`)
    .bind(1,'task',r.meta.last_row_id,'created',`Task "${b.title}" created`).run()
  const task = await c.env.DB.prepare(`SELECT t.*,u.name as assignee_name,p.name as project_name FROM tasks t LEFT JOIN users u ON t.assignee_id=u.id LEFT JOIN projects p ON t.project_id=p.id WHERE t.id=?`).bind(r.meta.last_row_id).first()
  return c.json(task, 201)
})

// UPDATE task
app.put('/:id', async (c) => {
  const b = await c.req.json()
  const id = c.req.param('id')
  const old = await c.env.DB.prepare(`SELECT status,title FROM tasks WHERE id=?`).bind(id).first<{status:string,title:string}>()
  await c.env.DB.prepare(`
    UPDATE tasks SET title=?,description=?,project_id=?,assignee_id=?,status=?,priority=?,deadline=?,updated_at=CURRENT_TIMESTAMP
    WHERE id=?`).bind(b.title,b.description||'',b.project_id||null,b.assignee_id||null,b.status||'Todo',b.priority||'Medium',b.deadline||null,id).run()

  if (b.status === 'Done' && old?.status !== 'Done') {
    // Update project progress
    if (b.project_id) {
      const stats = await c.env.DB.prepare(`SELECT COUNT(*) as total, SUM(CASE WHEN status='Done' THEN 1 ELSE 0 END) as done FROM tasks WHERE project_id=?`).bind(b.project_id).first<{total:number,done:number}>()
      const progress = stats ? Math.round((stats.done/stats.total)*100) : 0
      await c.env.DB.prepare(`UPDATE projects SET progress=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(progress, b.project_id).run()
    }
    await c.env.DB.prepare(`INSERT INTO activity_log (user_id,entity_type,entity_id,action,description) VALUES (?,?,?,?,?)`)
      .bind(b.assignee_id||1,'task',Number(id),'completed',`Task completed: ${old?.title}`).run()
  }

  const task = await c.env.DB.prepare(`SELECT t.*,u.name as assignee_name,p.name as project_name FROM tasks t LEFT JOIN users u ON t.assignee_id=u.id LEFT JOIN projects p ON t.project_id=p.id WHERE t.id=?`).bind(id).first()
  return c.json(task)
})

// DELETE task
app.delete('/:id', async (c) => {
  await c.env.DB.prepare(`DELETE FROM tasks WHERE id=?`).bind(c.req.param('id')).run()
  return c.json({ success: true })
})

// ADD COMMENT
app.post('/:id/comments', async (c) => {
  const b = await c.req.json()
  const r = await c.env.DB.prepare(`INSERT INTO task_comments (task_id,user_id,body) VALUES (?,?,?)`).bind(c.req.param('id'),b.user_id||1,b.body).run()
  const comment = await c.env.DB.prepare(`SELECT tc.*,u.name as author,u.avatar FROM task_comments tc LEFT JOIN users u ON tc.user_id=u.id WHERE tc.id=?`).bind(r.meta.last_row_id).first()
  return c.json(comment, 201)
})

export default app
