import { Hono } from 'hono'

type Bindings = { DB: D1Database }
const app = new Hono<{ Bindings: Bindings }>()

// LIST projects
app.get('/', async (c) => {
  const status = c.req.query('status')
  const client_id = c.req.query('client_id')
  let sql = `SELECT p.*, c.name as client_name,
    (SELECT COUNT(*) FROM tasks t WHERE t.project_id=p.id) as task_count,
    (SELECT COUNT(*) FROM tasks t WHERE t.project_id=p.id AND t.status='Done') as tasks_done,
    (SELECT COALESCE(SUM(te.hours),0) FROM time_entries te WHERE te.project_id=p.id) as hours_logged
    FROM projects p LEFT JOIN clients c ON p.client_id=c.id WHERE 1=1`
  const params: any[] = []
  if (status && status!=='All') { sql+=` AND p.status=?`; params.push(status) }
  if (client_id) { sql+=` AND p.client_id=?`; params.push(client_id) }
  sql += ` ORDER BY p.created_at DESC`
  const rows = await c.env.DB.prepare(sql).bind(...params).all()

  // Attach team members
  const projects = await Promise.all(rows.results.map(async (p: any) => {
    const members = await c.env.DB.prepare(`SELECT u.id,u.name,u.avatar,u.color FROM project_members pm JOIN users u ON pm.user_id=u.id WHERE pm.project_id=?`).bind(p.id).all()
    return { ...p, team: members.results }
  }))
  return c.json(projects)
})

// GET single project
app.get('/:id', async (c) => {
  const id = c.req.param('id')
  const project = await c.env.DB.prepare(`SELECT p.*, c.name as client_name FROM projects p LEFT JOIN clients c ON p.client_id=c.id WHERE p.id=?`).bind(id).first()
  if (!project) return c.json({ error: 'Not found' }, 404)
  const [tasks, members, timeEntries] = await Promise.all([
    c.env.DB.prepare(`SELECT t.*, u.name as assignee_name, u.avatar as assignee_avatar, u.color as assignee_color, (SELECT COUNT(*) FROM task_comments tc WHERE tc.task_id=t.id) as comments FROM tasks t LEFT JOIN users u ON t.assignee_id=u.id WHERE t.project_id=? ORDER BY t.created_at DESC`).bind(id).all(),
    c.env.DB.prepare(`SELECT u.id,u.name,u.avatar,u.color,u.role FROM project_members pm JOIN users u ON pm.user_id=u.id WHERE pm.project_id=?`).bind(id).all(),
    c.env.DB.prepare(`SELECT te.*, u.name as user_name FROM time_entries te LEFT JOIN users u ON te.user_id=u.id WHERE te.project_id=? ORDER BY te.date DESC LIMIT 20`).bind(id).all(),
  ])
  return c.json({ ...project, tasks: tasks.results, team: members.results, timeEntries: timeEntries.results })
})

// CREATE project
app.post('/', async (c) => {
  const b = await c.req.json()
  const r = await c.env.DB.prepare(`
    INSERT INTO projects (name,client_id,description,type,status,progress,priority,budget,deadline)
    VALUES (?,?,?,?,?,?,?,?,?)`)
    .bind(b.name,b.client_id||null,b.description||'',b.type||'General',b.status||'Planning',b.progress||0,b.priority||'Medium',b.budget||0,b.deadline||null)
    .run()
  if (b.team?.length) {
    for (const uid of b.team) {
      await c.env.DB.prepare(`INSERT OR IGNORE INTO project_members (project_id,user_id) VALUES (?,?)`).bind(r.meta.last_row_id, uid).run()
    }
  }
  await c.env.DB.prepare(`INSERT INTO activity_log (user_id,entity_type,entity_id,action,description) VALUES (?,?,?,?,?)`)
    .bind(1,'project',r.meta.last_row_id,'created',`Project "${b.name}" created`).run()
  const project = await c.env.DB.prepare(`SELECT p.*,c.name as client_name FROM projects p LEFT JOIN clients c ON p.client_id=c.id WHERE p.id=?`).bind(r.meta.last_row_id).first()
  return c.json(project, 201)
})

// UPDATE project
app.put('/:id', async (c) => {
  const b = await c.req.json()
  const id = c.req.param('id')
  await c.env.DB.prepare(`
    UPDATE projects SET name=?,client_id=?,description=?,type=?,status=?,progress=?,priority=?,budget=?,deadline=?,updated_at=CURRENT_TIMESTAMP
    WHERE id=?`).bind(b.name,b.client_id||null,b.description||'',b.type||'General',b.status||'Planning',b.progress||0,b.priority||'Medium',b.budget||0,b.deadline||null,id).run()
  const project = await c.env.DB.prepare(`SELECT p.*,c.name as client_name FROM projects p LEFT JOIN clients c ON p.client_id=c.id WHERE p.id=?`).bind(id).first()
  return c.json(project)
})

// DELETE project
app.delete('/:id', async (c) => {
  await c.env.DB.prepare(`DELETE FROM projects WHERE id=?`).bind(c.req.param('id')).run()
  return c.json({ success: true })
})

// ---- TASKS ----

// LIST tasks (with optional project filter)
app.get('/:id/tasks', async (c) => {
  const rows = await c.env.DB.prepare(`
    SELECT t.*, u.name as assignee_name, u.avatar as assignee_avatar, u.color as assignee_color,
    (SELECT COUNT(*) FROM task_comments tc WHERE tc.task_id=t.id) as comments
    FROM tasks t LEFT JOIN users u ON t.assignee_id=u.id WHERE t.project_id=? ORDER BY
    CASE t.priority WHEN 'Critical' THEN 1 WHEN 'High' THEN 2 WHEN 'Medium' THEN 3 ELSE 4 END, t.deadline ASC`).bind(c.req.param('id')).all()
  return c.json(rows.results)
})

export default app
