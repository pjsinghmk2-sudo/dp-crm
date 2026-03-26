/* ============================================================
   DIGITAL PAAJI CRM — Complete Frontend v2
   ============================================================ */

// ── API LAYER ──────────────────────────────────────────────
const API = {
  async get(path) {
    const r = await fetch('/api' + path);
    if (!r.ok) throw new Error(`HTTP ${r.status}: ${path}`);
    return r.json();
  },
  async post(path, body) {
    const r = await fetch('/api' + path, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body) });
    if (!r.ok) { const e = await r.json().catch(()=>{}); throw new Error(e?.error || `HTTP ${r.status}`); }
    return r.json();
  },
  async put(path, body) {
    const r = await fetch('/api' + path, { method:'PUT', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body) });
    if (!r.ok) { const e = await r.json().catch(()=>{}); throw new Error(e?.error || `HTTP ${r.status}`); }
    return r.json();
  },
  async patch(path, body={}) {
    const r = await fetch('/api' + path, { method:'PATCH', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body) });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return r.json();
  },
  async del(path) {
    const r = await fetch('/api' + path, { method:'DELETE' });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return r.json();
  }
};

// ── GLOBAL STATE ────────────────────────────────────────────
let STATE = { clients:[], projects:[], users:[], currentPage:'dashboard' };

async function loadBaseState() {
  try {
    const [clients, projects, users] = await Promise.all([
      API.get('/clients'), API.get('/projects'), API.get('/settings/users')
    ]);
    STATE.clients = clients || [];
    STATE.projects = projects || [];
    STATE.users = users || [];
  } catch(e) { console.warn('Base state load failed', e); }
}

// ── HELPERS ─────────────────────────────────────────────────
function formatCurrency(n) {
  if (!n && n !== 0) return '₹0';
  const num = parseFloat(n);
  if (num >= 10000000) return '₹' + (num/10000000).toFixed(1) + 'Cr';
  if (num >= 100000) return '₹' + (num/100000).toFixed(1) + 'L';
  if (num >= 1000) return '₹' + (num/1000).toFixed(1) + 'K';
  return '₹' + num.toLocaleString('en-IN');
}
function formatNumber(n) {
  if (!n) return '0';
  if (n >= 1000000) return (n/1000000).toFixed(1)+'M';
  if (n >= 1000) return (n/1000).toFixed(1)+'K';
  return String(n);
}
function timeAgo(dt) {
  if (!dt) return '';
  const diff = Date.now() - new Date(dt).getTime();
  const m = Math.floor(diff/60000), h = Math.floor(diff/3600000), d = Math.floor(diff/86400000);
  if (m < 1) return 'Just now';
  if (m < 60) return `${m}m ago`;
  if (h < 24) return `${h}h ago`;
  return `${d}d ago`;
}
function fmtDate(d) {
  if (!d) return '—';
  try { return new Date(d).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' }); }
  catch(e) { return d; }
}
function initials(name) {
  if (!name) return '??';
  return name.split(' ').map(w=>w[0]).join('').substring(0,2).toUpperCase();
}

function getStatusBadge(s) {
  const map = {
    'Active':'badge-success','Won':'badge-success','Paid':'badge-success','Done':'badge-success','Completed':'badge-success','Approved':'badge-success',
    'In Progress':'badge-info','Contacted':'badge-info','Review':'badge-info','Scheduled':'badge-info',
    'Pending':'badge-warning','New Lead':'badge-warning','Planning':'badge-warning','Qualified':'badge-warning','Proposal Sent':'badge-warning','Draft':'badge-warning',
    'Overdue':'badge-danger','Lost':'badge-danger','Cancelled':'badge-danger','On Hold':'badge-danger','Paused':'badge-danger','Inactive':'badge-danger',
    'Negotiation':'badge-purple','Prospect':'badge-purple'
  };
  return 'badge ' + (map[s] || 'badge-secondary');
}
function getPriorityBadge(p) {
  const map = { 'Critical':'badge-danger','High':'badge-warning','Medium':'badge-info','Low':'badge-secondary' };
  return 'badge ' + (map[p] || 'badge-secondary');
}
function getPlatformIcon(p) {
  const icons = { 'Meta':'fa-brands fa-facebook','Google':'fa-brands fa-google','Instagram':'fa-brands fa-instagram','LinkedIn':'fa-brands fa-linkedin','Twitter':'fa-brands fa-twitter','YouTube':'fa-brands fa-youtube' };
  return icons[p] || 'fa-solid fa-globe';
}
function avatar(name, color, size=32) {
  const bg = color || '#3b82f6';
  const r = size >= 40 ? '10px' : size >= 36 ? '9px' : '8px';
  const fs = size >= 40 ? '13px' : size >= 36 ? '12px' : '10px';
  return `<div style="width:${size}px;height:${size}px;border-radius:${r};background:${bg};display:flex;align-items:center;justify-content:center;color:#fff;font-size:${fs};font-weight:700;flex-shrink:0;">${initials(name)}</div>`;
}

// ── LOADING & TOAST ─────────────────────────────────────────
function showLoading() {
  document.getElementById('pageContent').innerHTML = `<div class="loading-state"><div class="spinner"></div><p>Loading…</p></div>`;
}
function showToast(msg, type='success') {
  document.querySelectorAll('.toast').forEach(t=>t.remove());
  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  const icons = { success:'circle-check', error:'circle-xmark', info:'circle-info', warning:'triangle-exclamation' };
  t.innerHTML = `<i class="fa-solid fa-${icons[type]||'circle-check'}"></i> ${msg}`;
  document.body.appendChild(t);
  requestAnimationFrame(()=>{ t.classList.add('show'); });
  setTimeout(()=>{ t.classList.remove('show'); setTimeout(()=>t.remove(),320); }, 3200);
}

// ── MODAL ────────────────────────────────────────────────────
function showModal(title, body, width='580px') {
  document.querySelectorAll('.modal-overlay').forEach(m=>m.remove());
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal-card" style="max-width:${width};">
      <div class="modal-header">
        <h3 class="modal-title">${title}</h3>
        <button class="icon-btn" onclick="closeModal()" title="Close"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <div class="modal-body">${body}</div>
    </div>`;
  overlay.addEventListener('click', e => { if(e.target===overlay) closeModal(); });
  document.body.appendChild(overlay);
  requestAnimationFrame(()=>overlay.classList.add('show'));
}
function closeModal() {
  document.querySelectorAll('.modal-overlay').forEach(m=>{
    m.classList.remove('show');
    setTimeout(()=>m.remove(), 220);
  });
}

// ── ROUTER ───────────────────────────────────────────────────
const pages = {};
function navigate(page) {
  STATE.currentPage = page;
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.toggle('active', n.dataset.page===page));
  const titles = { dashboard:'Dashboard',leads:'Leads',clients:'Clients',projects:'Projects',assets:'Assets',campaigns:'Campaigns',time:'Time Tracking',invoices:'Invoices',reports:'Reports',automation:'Automation',ai:'AI Assistant',settings:'Settings' };
  document.getElementById('pageTitle').textContent = titles[page]||page;
  document.getElementById('breadcrumb').innerHTML = `<span>Digital Paaji</span><i class="fa-solid fa-chevron-right"></i><span>${titles[page]||page}</span>`;
  showLoading();
  if (pages[page]) pages[page]();
  else document.getElementById('pageContent').innerHTML = `<div class="empty-state"><i class="fa-solid fa-construction"></i><p>Page coming soon</p></div>`;
}

// ── DASHBOARD ────────────────────────────────────────────────
pages.dashboard = async function() {
  try {
    const [stats, activity, workload] = await Promise.all([
      API.get('/dashboard/stats'),
      API.get('/dashboard/activity?limit=8'),
      API.get('/dashboard/team-workload')
    ]);
    const convRate = stats.leadsThisMonth > 0 ? ((stats.leadsConverted/stats.leadsThisMonth)*100).toFixed(1) : '0.0';

    document.getElementById('pageContent').innerHTML = `
<div class="dashboard-grid">

  <!-- KPI ROW -->
  <div class="kpi-row">
    <div class="kpi-card glass-card stagger-1">
      <div class="kpi-icon" style="background:rgba(59,130,246,.12);color:#3b82f6;"><i class="fa-solid fa-funnel"></i></div>
      <div class="kpi-body"><div class="kpi-label">Leads This Month</div><div class="kpi-value">${stats.leadsThisMonth}</div></div>
    </div>
    <div class="kpi-card glass-card stagger-2">
      <div class="kpi-icon" style="background:rgba(16,185,129,.12);color:#10b981;"><i class="fa-solid fa-trophy"></i></div>
      <div class="kpi-body"><div class="kpi-label">Converted</div><div class="kpi-value">${stats.leadsConverted} <span class="kpi-sub">${convRate}%</span></div></div>
    </div>
    <div class="kpi-card glass-card stagger-3">
      <div class="kpi-icon" style="background:rgba(245,158,11,.12);color:#f59e0b;"><i class="fa-solid fa-folder-open"></i></div>
      <div class="kpi-body"><div class="kpi-label">Active Projects</div><div class="kpi-value">${stats.activeProjects}</div></div>
    </div>
    <div class="kpi-card glass-card stagger-4">
      <div class="kpi-icon" style="background:rgba(239,68,68,.12);color:#ef4444;"><i class="fa-solid fa-triangle-exclamation"></i></div>
      <div class="kpi-body"><div class="kpi-label">Overdue Tasks</div><div class="kpi-value">${stats.pendingApprovals}</div></div>
    </div>
    <div class="kpi-card glass-card stagger-5">
      <div class="kpi-icon" style="background:rgba(139,92,246,.12);color:#8b5cf6;"><i class="fa-solid fa-indian-rupee-sign"></i></div>
      <div class="kpi-body"><div class="kpi-label">Revenue (Month)</div><div class="kpi-value">${formatCurrency(stats.revenue)}</div></div>
    </div>
    <div class="kpi-card glass-card stagger-6">
      <div class="kpi-icon" style="background:rgba(236,72,153,.12);color:#ec4899;"><i class="fa-solid fa-clock"></i></div>
      <div class="kpi-body"><div class="kpi-label">Hours Billed</div><div class="kpi-value">${Math.round(stats.teamHoursBilled||0)}h</div></div>
    </div>
  </div>

  <!-- Activity + Workload -->
  <div class="dash-row-2">
    <div class="glass-card">
      <div class="card-header">
        <h3 class="card-title"><i class="fa-solid fa-bolt" style="color:#f59e0b;margin-right:6px;"></i>Recent Activity</h3>
        <button class="card-action" onclick="navigate('reports')">View All <i class="fa-solid fa-arrow-right"></i></button>
      </div>
      <div class="activity-list" style="padding:6px 20px 12px;">
        ${activity.length ? activity.map(a=>`
          <div class="activity-item">
            <div class="activity-dot"><i class="fa-solid fa-circle-dot" style="font-size:10px;color:#3b82f6;"></i></div>
            <div class="activity-body">
              <p class="activity-text">${a.description}</p>
              <span class="activity-time">${a.user_name||'System'} · ${timeAgo(a.created_at)}</span>
            </div>
          </div>`).join('') : '<p class="text-muted" style="padding:16px 0;text-align:center;font-size:13px;">No recent activity</p>'}
      </div>
    </div>
    <div class="glass-card">
      <div class="card-header"><h3 class="card-title"><i class="fa-solid fa-users" style="margin-right:6px;"></i>Team Workload</h3></div>
      <div class="workload-list">
        ${workload.length ? workload.map(u=>`
          <div class="workload-item">
            ${avatar(u.name, u.color, 32)}
            <div class="workload-body">
              <div class="workload-name">${u.name}</div>
              <div class="workload-bar-wrap"><div class="workload-bar" style="width:${Math.min(100,Math.round((u.hours/40)*100))}%;background:${u.color||'#3b82f6'};"></div></div>
              <div class="workload-meta">${u.tasks} tasks · ${Math.round(u.hours||0)}h</div>
            </div>
          </div>`).join('') : '<p class="text-muted" style="padding:16px 20px;font-size:13px;">No data</p>'}
      </div>
    </div>
  </div>

  <!-- Quick Actions -->
  <div class="glass-card">
    <div class="card-header"><h3 class="card-title"><i class="fa-solid fa-rocket" style="color:#3b82f6;margin-right:6px;"></i>Quick Actions</h3></div>
    <div class="card-body" style="display:flex;gap:10px;flex-wrap:wrap;">
      <button class="btn btn-primary" onclick="navigate('leads');setTimeout(showAddLeadModal,400)"><i class="fa-solid fa-plus"></i> New Lead</button>
      <button class="btn btn-primary" onclick="navigate('projects');setTimeout(showAddProjectModal,400)"><i class="fa-solid fa-folder-plus"></i> New Project</button>
      <button class="btn btn-primary" onclick="navigate('invoices');setTimeout(showAddInvoiceModal,400)"><i class="fa-solid fa-file-invoice"></i> New Invoice</button>
      <button class="btn btn-secondary" onclick="navigate('reports')"><i class="fa-solid fa-chart-bar"></i> Reports</button>
      <button class="btn btn-secondary" onclick="navigate('campaigns')"><i class="fa-solid fa-bullhorn"></i> Campaigns</button>
    </div>
  </div>

</div>`;
  } catch(e) {
    console.error(e);
    document.getElementById('pageContent').innerHTML = `<div class="empty-state"><i class="fa-solid fa-circle-exclamation"></i><p>Failed to load dashboard: ${e.message}</p></div>`;
  }
};

// ── LEADS PAGE ────────────────────────────────────────────────
pages.leads = async function(filter='All') {
  try {
    const [leads, pipeline] = await Promise.all([
      API.get(`/leads${filter!=='All'?'?status='+encodeURIComponent(filter):''}`),
      API.get('/leads/stats/pipeline')
    ]);
    const total = pipeline.reduce((s,r)=>s+r.count,0);
    const stages = ['New Lead','Contacted','Qualified','Proposal Sent','Negotiation','Won','Lost'];
    const stageColors={'New Lead':'#3b82f6','Contacted':'#06b6d4','Qualified':'#8b5cf6','Proposal Sent':'#f59e0b','Negotiation':'#f97316','Won':'#10b981','Lost':'#ef4444'};

    document.getElementById('pageContent').innerHTML = `
<div class="page-actions">
  <div class="filter-chips">
    ${['All',...stages].map(s=>`<button class="filter-chip${filter===s?' active':''}" onclick="pages.leads('${s}')">${s}</button>`).join('')}
  </div>
  <button class="btn btn-primary" onclick="showAddLeadModal()"><i class="fa-solid fa-plus"></i> Add Lead</button>
</div>

<!-- Pipeline Bar -->
<div class="glass-card pipeline-bar" style="margin-bottom:18px;">
  <div style="font-size:11px;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:.07em;margin-bottom:8px;">Pipeline Overview — ${total} total leads</div>
  <div style="display:flex;height:28px;border-radius:6px;overflow:hidden;gap:2px;">
    ${stages.map(s=>{
      const item = pipeline.find(p=>p.status===s)||{count:0,value:0};
      if(!item.count) return '';
      const pct = total>0?(item.count/total*100).toFixed(0):0;
      return `<div title="${s}: ${item.count} leads · ${formatCurrency(item.value)}" style="flex:${item.count};background:${stageColors[s]};display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:#fff;min-width:24px;transition:flex 0.5s ease;">${pct}%</div>`;
    }).join('')}
  </div>
  <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:8px;">
    ${stages.map(s=>{
      const item = pipeline.find(p=>p.status===s)||{count:0,value:0};
      return `<div style="display:flex;align-items:center;gap:5px;font-size:11px;"><div style="width:8px;height:8px;border-radius:50%;background:${stageColors[s]};"></div><span style="color:var(--text-muted);">${s}</span><span style="font-weight:700;">${item.count}</span></div>`;
    }).join('')}
  </div>
</div>

<!-- Leads Table -->
<div class="glass-card">
  <div class="card-header">
    <h3 class="card-title"><i class="fa-solid fa-funnel"></i> ${filter==='All'?'All Leads':filter} <span class="badge badge-secondary" style="margin-left:8px;">${leads.length}</span></h3>
    <div class="search-bar" style="min-width:0;width:240px;">
      <i class="fa-solid fa-search"></i>
      <input type="text" id="leadSearch" placeholder="Search leads…" oninput="searchLeads(this.value,'${filter}')" />
    </div>
  </div>
  <div class="table-wrap">
    <div class="table-head" style="display:grid;grid-template-columns:1.8fr 1.4fr 1fr 110px 100px 110px 80px;">
      <span>Lead</span><span>Company / Service</span><span>Budget</span><span>Source</span><span>Status</span><span>Date</span><span>Actions</span>
    </div>
    <div id="leadsTableBody">${renderLeadsRows(leads)}</div>
  </div>
</div>`;
  } catch(e) {
    document.getElementById('pageContent').innerHTML = `<div class="empty-state"><i class="fa-solid fa-circle-exclamation"></i><p>${e.message}</p></div>`;
  }
};

function renderLeadsRows(leads) {
  if (!leads.length) return `<div class="empty-state"><i class="fa-solid fa-funnel"></i><p>No leads found</p></div>`;
  return leads.map(l=>`
    <div class="table-row" style="display:grid;grid-template-columns:1.8fr 1.4fr 1fr 110px 100px 110px 80px;cursor:pointer;" onclick="showLeadDetail(${l.id})">
      <div style="display:flex;align-items:center;gap:9px;">
        ${avatar(l.name,'#3b82f6',30)}
        <div><div style="font-weight:600;font-size:13px;line-height:1.2;">${escHtml(l.name)}</div><div style="font-size:11px;color:var(--text-muted);">${l.email||'—'}</div></div>
      </div>
      <div><div style="font-weight:500;font-size:13px;">${escHtml(l.company||'—')}</div><div style="font-size:11px;color:var(--text-muted);">${l.service||'—'}</div></div>
      <div style="font-weight:700;color:#3b82f6;font-size:13px;">${formatCurrency(l.budget)}</div>
      <div><span class="badge badge-secondary" style="font-size:10px;">${l.source||'—'}</span></div>
      <div><span class="${getStatusBadge(l.status)}">${l.status}</span></div>
      <div style="font-size:11.5px;color:var(--text-muted);">${fmtDate(l.created_at)}</div>
      <div onclick="event.stopPropagation()" style="display:flex;gap:5px;">
        <button class="icon-btn" title="Edit" onclick="editLead(${l.id})"><i class="fa-solid fa-pen"></i></button>
        <button class="icon-btn" title="Delete" style="color:#ef4444;" onclick="deleteLead(${l.id})"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>`).join('');
}

async function searchLeads(q, filter) {
  if (q.length > 0 && q.length < 2) return;
  try {
    const leads = await API.get(`/leads?search=${encodeURIComponent(q)}${filter&&filter!=='All'?'&status='+encodeURIComponent(filter):''}`);
    const el = document.getElementById('leadsTableBody');
    if (el) el.innerHTML = renderLeadsRows(leads);
  } catch(e) {}
}

function showAddLeadModal(data={}) {
  const isEdit = !!data.id;
  showModal(isEdit?'Edit Lead':'Add New Lead', `
    <div class="form-grid">
      <div class="form-group"><label class="form-label">Full Name *</label><input class="form-control" id="lName" value="${escAttr(data.name||'')}" placeholder="Arjun Mehta" /></div>
      <div class="form-group"><label class="form-label">Company</label><input class="form-control" id="lCompany" value="${escAttr(data.company||'')}" placeholder="ZestBrand Pvt Ltd" /></div>
      <div class="form-group"><label class="form-label">Email</label><input class="form-control" id="lEmail" type="email" value="${escAttr(data.email||'')}" /></div>
      <div class="form-group"><label class="form-label">Phone</label><input class="form-control" id="lPhone" value="${escAttr(data.phone||'')}" /></div>
      <div class="form-group"><label class="form-label">Service Interested</label><input class="form-control" id="lService" value="${escAttr(data.service||'')}" placeholder="Social Media, Website…" /></div>
      <div class="form-group"><label class="form-label">Source</label>
        <select class="form-control" id="lSource">
          ${['Website','WhatsApp','Email','Referral','Instagram','LinkedIn','Cold Call','Event','Other'].map(s=>`<option${s===data.source?' selected':''}>${s}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Budget (₹)</label><input class="form-control" id="lBudget" type="number" value="${data.budget||''}" /></div>
      <div class="form-group"><label class="form-label">Status</label>
        <select class="form-control" id="lStatus">
          ${['New Lead','Contacted','Qualified','Proposal Sent','Negotiation','Won','Lost'].map(s=>`<option${s===data.status?' selected':''}>${s}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Assigned To</label>
        <select class="form-control" id="lAssigned">
          ${STATE.users.map(u=>`<option value="${u.id}"${u.id==data.assigned_to?' selected':''}>${escHtml(u.name)}</option>`).join('')}
        </select>
      </div>
    </div>
    <div class="form-group"><label class="form-label">Notes</label><textarea class="form-control" id="lNotes" rows="2" placeholder="Initial notes…">${escHtml(data.notes||'')}</textarea></div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="${isEdit?`submitEditLead(${data.id})`:'submitAddLead()'}">${isEdit?'Update Lead':'Add Lead'}</button>
    </div>`);
}

async function submitAddLead() {
  const body = buildLeadBody();
  if (!body.name) return showToast('Name is required','error');
  try { await API.post('/leads', body); showToast('Lead added!'); closeModal(); pages.leads(); } catch(e) { showToast(e.message,'error'); }
}

async function editLead(id) {
  try { const lead = await API.get(`/leads/${id}`); showAddLeadModal(lead); } catch(e) { showToast('Failed to load lead','error'); }
}

async function submitEditLead(id) {
  const body = buildLeadBody();
  if (!body.name) return showToast('Name is required','error');
  try { await API.put(`/leads/${id}`, body); showToast('Lead updated!'); closeModal(); pages.leads(); } catch(e) { showToast(e.message,'error'); }
}

function buildLeadBody() {
  return {
    name: document.getElementById('lName').value.trim(),
    company: document.getElementById('lCompany').value.trim(),
    email: document.getElementById('lEmail').value.trim(),
    phone: document.getElementById('lPhone').value.trim(),
    service: document.getElementById('lService').value.trim(),
    source: document.getElementById('lSource').value,
    budget: parseFloat(document.getElementById('lBudget').value)||0,
    status: document.getElementById('lStatus').value,
    notes: document.getElementById('lNotes').value.trim(),
    assigned_to: parseInt(document.getElementById('lAssigned').value)||1
  };
}

async function deleteLead(id) {
  if (!confirm('Delete this lead? This cannot be undone.')) return;
  try { await API.del(`/leads/${id}`); showToast('Lead deleted'); closeModal(); pages.leads(); } catch(e) { showToast('Delete failed','error'); }
}

async function showLeadDetail(id) {
  try {
    const lead = await API.get(`/leads/${id}`);
    const notes = lead.lead_notes || [];
    showModal(`Lead: ${escHtml(lead.name)}`, `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px;">
        <div><div class="form-label">Company</div><div style="font-weight:600;">${escHtml(lead.company||'—')}</div></div>
        <div><div class="form-label">Status</div><span class="${getStatusBadge(lead.status)}">${lead.status}</span></div>
        <div><div class="form-label">Email</div><div>${lead.email||'—'}</div></div>
        <div><div class="form-label">Phone</div><div>${lead.phone||'—'}</div></div>
        <div><div class="form-label">Service</div><div>${lead.service||'—'}</div></div>
        <div><div class="form-label">Budget</div><div style="font-weight:700;color:#3b82f6;">${formatCurrency(lead.budget)}</div></div>
        <div><div class="form-label">Source</div><div>${lead.source||'—'}</div></div>
        <div><div class="form-label">Assigned To</div><div>${lead.assigned_name||'—'}</div></div>
      </div>
      ${lead.notes?`<div class="form-group"><div class="form-label">Notes</div><p style="color:var(--text-muted);font-size:13px;line-height:1.5;">${escHtml(lead.notes)}</p></div>`:''}
      <div class="divider"></div>
      <div class="form-group">
        <label class="form-label">Add Note</label>
        <textarea class="form-control" id="leadNoteInput" rows="2" placeholder="Write a note…"></textarea>
      </div>
      ${notes.length?`
      <div>
        <div class="form-label" style="margin-bottom:8px;">Notes History (${notes.length})</div>
        ${notes.map(n=>`
          <div class="activity-item">
            <div class="activity-dot"><i class="fa-solid fa-note-sticky" style="font-size:10px;"></i></div>
            <div class="activity-body">
              <p class="activity-text">${escHtml(n.body)}</p>
              <span class="activity-time">${n.author||'Team'} · ${timeAgo(n.created_at)}</span>
            </div>
          </div>`).join('')}
      </div>`:''}
      <div class="modal-footer">
        <button class="btn" style="background:rgba(239,68,68,.1);color:#ef4444;border:1px solid rgba(239,68,68,.2);" onclick="deleteLead(${id})"><i class="fa-solid fa-trash"></i> Delete</button>
        <button class="btn btn-secondary" onclick="submitLeadNote(${id})"><i class="fa-solid fa-note-sticky"></i> Add Note</button>
        <button class="btn btn-primary" onclick="editLead(${id})"><i class="fa-solid fa-pen"></i> Edit</button>
      </div>`, '700px');
  } catch(e) { showToast('Failed to load lead','error'); }
}

async function submitLeadNote(leadId) {
  const body = document.getElementById('leadNoteInput')?.value.trim();
  if (!body) return showToast('Note is empty','error');
  try { await API.post(`/leads/${leadId}/notes`, { body, user_id:1 }); showToast('Note added!'); showLeadDetail(leadId); } catch(e) { showToast('Error','error'); }
}

// ── CLIENTS PAGE ──────────────────────────────────────────────
pages.clients = async function(filter='All') {
  try {
    const clients = await API.get(`/clients${filter!=='All'?'?status='+filter:''}`);
    document.getElementById('pageContent').innerHTML = `
<div class="page-actions">
  <div class="filter-chips">
    ${['All','Active','Inactive','Prospect'].map(s=>`<button class="filter-chip${filter===s?' active':''}" onclick="pages.clients('${s}')">${s}</button>`).join('')}
  </div>
  <button class="btn btn-primary" onclick="showAddClientModal()"><i class="fa-solid fa-plus"></i> Add Client</button>
</div>
<div class="cards-grid" id="clientsGrid">
  ${clients.map(c=>renderClientCard(c)).join('')}
  ${!clients.length?'<div class="empty-state" style="grid-column:1/-1"><i class="fa-solid fa-building"></i><p>No clients found</p></div>':''}
</div>`;
  } catch(e) { document.getElementById('pageContent').innerHTML=`<div class="empty-state"><i class="fa-solid fa-circle-exclamation"></i><p>${e.message}</p></div>`; }
};

function renderClientCard(c) {
  const services = Array.isArray(c.services) ? c.services : [];
  return `<div class="glass-card client-card" onclick="showClientDetail(${c.id})">
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
      <div style="width:44px;height:44px;border-radius:12px;background:#3b82f6;display:flex;align-items:center;justify-content:center;color:#fff;font-size:15px;font-weight:700;flex-shrink:0;">${c.avatar||initials(c.name)}</div>
      <div style="flex:1;min-width:0;">
        <div style="font-weight:700;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(c.name)}</div>
        <div style="font-size:12px;color:var(--text-muted);">${c.contact_person||'—'}</div>
      </div>
      <span class="${getStatusBadge(c.status)}">${c.status}</span>
    </div>
    <div style="font-size:12px;color:var(--text-muted);margin-bottom:10px;">${c.email||'—'} · ${c.phone||'—'}</div>
    <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:12px;">
      ${services.slice(0,4).map(s=>`<span class="badge badge-secondary" style="font-size:10px;">${s}</span>`).join('')}
      ${services.length>4?`<span class="badge badge-secondary" style="font-size:10px;">+${services.length-4}</span>`:''}
    </div>
    <div style="display:flex;justify-content:space-between;font-size:12px;padding-top:10px;border-top:1px solid var(--glass-border-subtle);">
      <div><span style="color:var(--text-muted);">Projects</span><span style="font-weight:700;margin-left:5px;">${c.project_count||0}</span></div>
      <div><span style="color:var(--text-muted);">Monthly</span><span style="font-weight:700;color:#3b82f6;margin-left:5px;">${formatCurrency(c.monthly_value)}</span></div>
      <div><span style="color:var(--text-muted);">Since</span><span style="margin-left:5px;">${c.since||'—'}</span></div>
    </div>
  </div>`;
}

async function showClientDetail(id) {
  try {
    const client = await API.get(`/clients/${id}`);
    const services = Array.isArray(client.services) ? client.services : [];
    window._clientData = client;
    showModal(`<i class="fa-solid fa-building"></i> ${escHtml(client.name)}`, `
      <div class="tab-bar" id="clientTabs">
        <button class="tab-btn active" onclick="switchClientTab('overview',${id})">Overview</button>
        <button class="tab-btn" onclick="switchClientTab('projects',${id})">Projects (${client.projects?.length||0})</button>
        <button class="tab-btn" onclick="switchClientTab('invoices',${id})">Invoices (${client.invoices?.length||0})</button>
        <button class="tab-btn" onclick="switchClientTab('campaigns',${id})">Campaigns (${client.campaigns?.length||0})</button>
      </div>
      <div id="clientTabContent">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          <div><div class="form-label">Contact</div><div>${client.contact_person||'—'}</div></div>
          <div><div class="form-label">Status</div><span class="${getStatusBadge(client.status)}">${client.status}</span></div>
          <div><div class="form-label">Email</div><div>${client.email||'—'}</div></div>
          <div><div class="form-label">Phone</div><div>${client.phone||'—'}</div></div>
          <div><div class="form-label">City</div><div>${client.city||'—'}</div></div>
          <div><div class="form-label">Monthly Value</div><div style="font-weight:700;color:#3b82f6;">${formatCurrency(client.monthly_value)}</div></div>
          <div style="grid-column:1/-1"><div class="form-label">Services</div><div style="display:flex;gap:6px;flex-wrap:wrap;">${services.map(s=>`<span class="badge badge-info">${s}</span>`).join('')}</div></div>
          ${client.notes?`<div style="grid-column:1/-1"><div class="form-label">Notes</div><p style="color:var(--text-muted);font-size:13px;">${escHtml(client.notes)}</p></div>`:''}
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn" style="background:rgba(239,68,68,.1);color:#ef4444;border:1px solid rgba(239,68,68,.2);" onclick="deleteClient(${id})"><i class="fa-solid fa-trash"></i> Delete</button>
        <button class="btn btn-primary" onclick="showAddClientModal(window._clientData)"><i class="fa-solid fa-pen"></i> Edit</button>
      </div>`, '720px');
  } catch(e) { showToast('Failed to load client','error'); }
}

function switchClientTab(tab, id) {
  document.querySelectorAll('#clientTabs .tab-btn').forEach(b=>b.classList.toggle('active',b.textContent.toLowerCase().startsWith(tab)));
  const client = window._clientData;
  const el = document.getElementById('clientTabContent');
  if (!el) return;
  if (tab==='projects') {
    el.innerHTML = client.projects?.length ? client.projects.map(p=>`
      <div class="table-row" style="display:flex;justify-content:space-between;align-items:center;">
        <div><div style="font-weight:600;">${escHtml(p.name)}</div><div style="font-size:11.5px;color:var(--text-muted);">${p.type||'—'} · Due ${fmtDate(p.deadline)}</div></div>
        <div style="display:flex;align-items:center;gap:10px;"><span class="${getStatusBadge(p.status)}">${p.status}</span><span style="font-size:12px;font-weight:600;">${p.progress||0}%</span></div>
      </div>`).join('') : '<p class="text-muted" style="padding:20px 0;text-align:center;">No projects yet</p>';
  } else if (tab==='invoices') {
    el.innerHTML = client.invoices?.length ? client.invoices.map(i=>`
      <div class="table-row" style="display:flex;justify-content:space-between;align-items:center;">
        <div><div style="font-weight:700;color:#3b82f6;">${i.invoice_number}</div><div style="font-size:11.5px;color:var(--text-muted);">Due: ${fmtDate(i.due_date)}</div></div>
        <div style="display:flex;align-items:center;gap:10px;"><span class="${getStatusBadge(i.status)}">${i.status}</span><div style="font-weight:700;">${formatCurrency(i.total)}</div></div>
      </div>`).join('') : '<p class="text-muted" style="padding:20px 0;text-align:center;">No invoices yet</p>';
  } else if (tab==='campaigns') {
    el.innerHTML = client.campaigns?.length ? client.campaigns.map(cam=>`
      <div class="table-row" style="display:flex;justify-content:space-between;align-items:center;">
        <div><div style="font-weight:600;">${escHtml(cam.name)}</div><div style="font-size:11.5px;color:var(--text-muted);">${cam.platform} · ${fmtDate(cam.start_date)}</div></div>
        <span class="${getStatusBadge(cam.status)}">${cam.status}</span>
      </div>`).join('') : '<p class="text-muted" style="padding:20px 0;text-align:center;">No campaigns yet</p>';
  } else {
    const services = Array.isArray(client.services) ? client.services : [];
    el.innerHTML = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
      <div><div class="form-label">Contact</div><div>${client.contact_person||'—'}</div></div>
      <div><div class="form-label">Status</div><span class="${getStatusBadge(client.status)}">${client.status}</span></div>
      <div><div class="form-label">Email</div><div>${client.email||'—'}</div></div>
      <div><div class="form-label">Phone</div><div>${client.phone||'—'}</div></div>
      <div><div class="form-label">City</div><div>${client.city||'—'}</div></div>
      <div><div class="form-label">Monthly Value</div><div style="font-weight:700;color:#3b82f6;">${formatCurrency(client.monthly_value)}</div></div>
      <div style="grid-column:1/-1"><div class="form-label">Services</div><div style="display:flex;gap:6px;flex-wrap:wrap;">${services.map(s=>`<span class="badge badge-info">${s}</span>`).join('')}</div></div>
    </div>`;
  }
}

function showAddClientModal(data={}) {
  if (!data) data = {};
  const isEdit = !!data.id;
  const svcs = Array.isArray(data.services) ? data.services.join(', ') : (data.services||'');
  showModal(isEdit?`Edit ${escHtml(data.name)}`:'Add New Client', `
    <div class="form-grid">
      <div class="form-group"><label class="form-label">Company Name *</label><input class="form-control" id="cName" value="${escAttr(data.name||'')}" placeholder="ZestBrand Pvt Ltd" /></div>
      <div class="form-group"><label class="form-label">Contact Person</label><input class="form-control" id="cContact" value="${escAttr(data.contact_person||'')}" /></div>
      <div class="form-group"><label class="form-label">Email</label><input class="form-control" id="cEmail" type="email" value="${escAttr(data.email||'')}" /></div>
      <div class="form-group"><label class="form-label">Phone</label><input class="form-control" id="cPhone" value="${escAttr(data.phone||'')}" /></div>
      <div class="form-group"><label class="form-label">City</label><input class="form-control" id="cCity" value="${escAttr(data.city||'')}" /></div>
      <div class="form-group"><label class="form-label">Monthly Value (₹)</label><input class="form-control" id="cMonthly" type="number" value="${data.monthly_value||''}" /></div>
      <div class="form-group"><label class="form-label">Status</label>
        <select class="form-control" id="cStatus">
          ${['Active','Inactive','Prospect'].map(s=>`<option${s===data.status?' selected':''}>${s}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Services (comma-separated)</label><input class="form-control" id="cServices" value="${escAttr(svcs)}" placeholder="SEO, Social Media, PPC" /></div>
    </div>
    <div class="form-group"><label class="form-label">Notes</label><textarea class="form-control" id="cNotes" rows="2">${escHtml(data.notes||'')}</textarea></div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="${isEdit?`submitEditClient(${data.id})`:'submitAddClient()'}">${isEdit?'Update':'Add Client'}</button>
    </div>`);
}

function buildClientBody() {
  return {
    name: document.getElementById('cName').value.trim(),
    contact_person: document.getElementById('cContact').value.trim(),
    email: document.getElementById('cEmail').value.trim(),
    phone: document.getElementById('cPhone').value.trim(),
    city: document.getElementById('cCity').value.trim(),
    monthly_value: parseFloat(document.getElementById('cMonthly').value)||0,
    status: document.getElementById('cStatus').value,
    services: document.getElementById('cServices').value.split(',').map(s=>s.trim()).filter(Boolean),
    notes: document.getElementById('cNotes').value.trim()
  };
}

async function submitAddClient() {
  const body = buildClientBody();
  if (!body.name) return showToast('Company name required','error');
  try { await API.post('/clients', body); showToast('Client added!'); closeModal(); pages.clients(); await loadBaseState(); } catch(e) { showToast(e.message,'error'); }
}
async function submitEditClient(id) {
  const body = buildClientBody();
  if (!body.name) return showToast('Company name required','error');
  try { await API.put(`/clients/${id}`, body); showToast('Client updated!'); closeModal(); pages.clients(); await loadBaseState(); } catch(e) { showToast(e.message,'error'); }
}
async function deleteClient(id) {
  if (!confirm('Delete this client? All related data may be affected.')) return;
  try { await API.del(`/clients/${id}`); showToast('Client deleted'); closeModal(); pages.clients(); await loadBaseState(); } catch(e) { showToast('Delete failed','error'); }
}

// ── PROJECTS PAGE ────────────────────────────────────────────
pages.projects = async function(view='kanban', filter='All') {
  try {
    const projects = await API.get(`/projects${filter!=='All'?'?status='+encodeURIComponent(filter):''}`);
    const statuses = ['Planning','In Progress','Review','Completed','On Hold'];
    document.getElementById('pageContent').innerHTML = `
<div class="page-actions">
  <div class="filter-chips">
    ${['All',...statuses].map(s=>`<button class="filter-chip${filter===s?' active':''}" onclick="pages.projects('${view}','${s}')">${s}</button>`).join('')}
  </div>
  <div style="display:flex;gap:8px;align-items:center;">
    <div style="display:flex;border:1px solid var(--glass-border-subtle);border-radius:8px;overflow:hidden;">
      <button class="icon-btn${view==='kanban'?' active':''}" title="Kanban View" style="border:none;border-radius:0;" onclick="pages.projects('kanban','${filter}')"><i class="fa-solid fa-table-columns"></i></button>
      <button class="icon-btn${view==='list'?' active':''}" title="List View" style="border:none;border-radius:0;border-left:1px solid var(--glass-border-subtle);" onclick="pages.projects('list','${filter}')"><i class="fa-solid fa-list"></i></button>
    </div>
    <button class="btn btn-primary" onclick="showAddProjectModal()"><i class="fa-solid fa-plus"></i> New Project</button>
  </div>
</div>
${view==='kanban' ? renderKanban(projects, statuses) : renderProjectList(projects)}`;
  } catch(e) { document.getElementById('pageContent').innerHTML=`<div class="empty-state"><i class="fa-solid fa-circle-exclamation"></i><p>${e.message}</p></div>`; }
};

function renderKanban(projects, statuses) {
  const colors = {'Planning':'#3b82f6','In Progress':'#f59e0b','Review':'#8b5cf6','Completed':'#10b981','On Hold':'#ef4444'};
  return `<div class="kanban-board">
    ${statuses.map(status=>{
      const cols = projects.filter(p=>p.status===status);
      return `<div class="kanban-col">
        <div class="kanban-col-header">
          <div class="kanban-col-dot" style="background:${colors[status]};"></div>
          <span class="kanban-col-title">${status}</span>
          <span class="badge badge-secondary">${cols.length}</span>
        </div>
        <div class="kanban-cards">
          ${cols.map(p=>renderKanbanCard(p)).join('')}
          ${!cols.length?`<div style="text-align:center;padding:24px;color:var(--text-muted);font-size:12px;">Drop here</div>`:''}
        </div>
      </div>`;
    }).join('')}
  </div>`;
}

function renderKanbanCard(p) {
  const team = p.team || [];
  const progressColor = p.progress >= 80 ? '#10b981' : p.progress >= 40 ? '#3b82f6' : '#f59e0b';
  return `<div class="kanban-card" onclick="showProjectDetail(${p.id})">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:6px;">
      <div style="font-weight:600;font-size:13px;flex:1;line-height:1.3;">${escHtml(p.name)}</div>
      <span class="${getPriorityBadge(p.priority)}" style="font-size:9.5px;margin-left:7px;">${p.priority}</span>
    </div>
    <div style="font-size:11.5px;color:var(--text-muted);margin-bottom:9px;">${escHtml(p.client_name||'Internal')} · ${p.type||'—'}</div>
    <div style="margin-bottom:8px;">
      <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:3px;"><span>Progress</span><span style="font-weight:600;color:${progressColor};">${p.progress||0}%</span></div>
      <div class="progress-bar"><div class="progress-fill" style="width:${p.progress||0}%;background:${progressColor};"></div></div>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <div style="display:flex;gap:3px;">
        ${team.slice(0,4).map(u=>`<div title="${u.name}" style="width:22px;height:22px;border-radius:50%;background:${u.color||'#3b82f6'};display:flex;align-items:center;justify-content:center;font-size:8px;font-weight:700;color:#fff;border:2px solid white;margin-left:-4px;flex-shrink:0;">${initials(u.name)}</div>`).join('')}
      </div>
      ${p.deadline?`<div style="font-size:10.5px;color:var(--text-muted);">${fmtDate(p.deadline)}</div>`:''}
    </div>
  </div>`;
}

function renderProjectList(projects) {
  if (!projects.length) return `<div class="glass-card"><div class="empty-state"><i class="fa-solid fa-folder-open"></i><p>No projects found</p></div></div>`;
  return `<div class="glass-card">
    <div class="table-head" style="display:grid;grid-template-columns:2fr 1.2fr 1fr 90px 120px 100px 70px;">
      <span>Project</span><span>Client</span><span>Team</span><span>Progress</span><span>Status</span><span>Deadline</span><span>Actions</span>
    </div>
    ${projects.map(p=>`
      <div class="table-row" style="display:grid;grid-template-columns:2fr 1.2fr 1fr 90px 120px 100px 70px;cursor:pointer;" onclick="showProjectDetail(${p.id})">
        <div><div style="font-weight:600;font-size:13px;">${escHtml(p.name)}</div><div style="font-size:11px;color:var(--text-muted);">${p.type||'—'}</div></div>
        <div style="font-size:13px;">${escHtml(p.client_name||'Internal')}</div>
        <div style="display:flex;gap:2px;">
          ${(p.team||[]).slice(0,3).map(u=>`<div title="${u.name}" style="width:24px;height:24px;border-radius:50%;background:${u.color||'#3b82f6'};display:flex;align-items:center;justify-content:center;font-size:9px;color:#fff;font-weight:700;border:2px solid white;margin-left:-4px;">${initials(u.name)}</div>`).join('')}
        </div>
        <div style="font-size:13px;font-weight:700;color:#3b82f6;">${p.progress||0}%</div>
        <div><span class="${getStatusBadge(p.status)}">${p.status}</span></div>
        <div style="font-size:12px;color:var(--text-muted);">${fmtDate(p.deadline)}</div>
        <div onclick="event.stopPropagation()" style="display:flex;gap:4px;">
          <button class="icon-btn" title="Edit" onclick="editProject(${p.id})"><i class="fa-solid fa-pen"></i></button>
          <button class="icon-btn" title="Delete" style="color:#ef4444;" onclick="deleteProject(${p.id})"><i class="fa-solid fa-trash"></i></button>
        </div>
      </div>`).join('')}
  </div>`;
}

async function showProjectDetail(id) {
  try {
    const p = await API.get(`/projects/${id}`);
    window._projectData = p;
    const tasksByStatus = { 'Todo':[], 'In Progress':[], 'Review':[], 'Done':[] };
    (p.tasks||[]).forEach(t => { (tasksByStatus[t.status]||tasksByStatus['Todo']).push(t); });
    const doneCount = (p.tasks||[]).filter(t=>t.status==='Done').length;
    showModal(`<i class="fa-solid fa-folder-open"></i> ${escHtml(p.name)}`, `
      <div style="display:flex;gap:10px;align-items:center;margin-bottom:14px;flex-wrap:wrap;">
        <span class="${getStatusBadge(p.status)}">${p.status}</span>
        <span class="${getPriorityBadge(p.priority)}">${p.priority}</span>
        <span style="font-size:12px;color:var(--text-muted);"><i class="fa-solid fa-building" style="margin-right:4px;"></i>${escHtml(p.client_name||'Internal')}</span>
        <span style="font-size:12px;color:var(--text-muted);"><i class="fa-solid fa-calendar" style="margin-right:4px;"></i>${fmtDate(p.deadline)}</span>
        <span style="font-size:12px;color:var(--text-muted);"><i class="fa-solid fa-indian-rupee-sign" style="margin-right:4px;"></i>${formatCurrency(p.budget)}</span>
      </div>
      <div style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;"><span>Progress</span><span style="font-weight:700;">${p.progress||0}%</span></div>
        <div class="progress-bar" style="height:8px;"><div class="progress-fill" style="width:${p.progress||0}%;background:linear-gradient(90deg,#3b82f6,#06b6d4);"></div></div>
        <div style="font-size:11px;color:var(--text-muted);margin-top:3px;">${doneCount} of ${(p.tasks||[]).length} tasks done</div>
      </div>
      <div class="tab-bar" id="projTabs">
        <button class="tab-btn active" onclick="switchProjTab('tasks',${id})">Tasks (${(p.tasks||[]).length})</button>
        <button class="tab-btn" onclick="switchProjTab('team',${id})">Team (${(p.team||[]).length})</button>
        <button class="tab-btn" onclick="switchProjTab('time',${id})">Time Log</button>
      </div>
      <div id="projTabContent" style="max-height:300px;overflow-y:auto;">${renderTasksByStatus(tasksByStatus, id)}</div>
      <div class="modal-footer">
        <button class="btn" style="background:rgba(239,68,68,.1);color:#ef4444;border:1px solid rgba(239,68,68,.2);" onclick="deleteProject(${id})"><i class="fa-solid fa-trash"></i></button>
        <button class="btn btn-secondary" onclick="editProject(${id})"><i class="fa-solid fa-pen"></i> Edit</button>
        <button class="btn btn-primary" onclick="showAddTaskModal(${id})"><i class="fa-solid fa-plus"></i> Add Task</button>
      </div>`, '800px');
  } catch(e) { showToast('Failed to load project','error'); }
}

function renderTasksByStatus(tasksByStatus, projectId) {
  const cols = ['Todo','In Progress','Review','Done'];
  const colors = {'Todo':'#6b7280','In Progress':'#f59e0b','Review':'#8b5cf6','Done':'#10b981'};
  return cols.map(status=>{
    const tasks = tasksByStatus[status]||[];
    if(!tasks.length && status==='Done') return '';
    return `<div style="margin-top:10px;">
      <div style="font-size:10.5px;font-weight:700;color:${colors[status]};text-transform:uppercase;letter-spacing:.07em;margin-bottom:5px;display:flex;align-items:center;gap:6px;">
        <div style="width:7px;height:7px;border-radius:50%;background:${colors[status]};"></div>${status} <span style="color:var(--text-muted);font-weight:500;">(${tasks.length})</span>
      </div>
      ${tasks.map(t=>`
        <div style="display:flex;align-items:center;gap:9px;padding:9px 12px;background:var(--glass-bg-subtle, rgba(248,250,252,0.6));border:1px solid var(--glass-border-subtle);border-radius:8px;margin-bottom:5px;">
          <input type="checkbox" ${t.status==='Done'?'checked':''} onchange="toggleTask(${t.id},${projectId},this.checked)" style="cursor:pointer;accent-color:#3b82f6;width:15px;height:15px;">
          <div style="flex:1;min-width:0;">
            <div style="font-size:13px;font-weight:500;${t.status==='Done'?'text-decoration:line-through;color:var(--text-muted);':''};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(t.title)}</div>
            ${t.assignee_name?`<div style="font-size:11px;color:var(--text-muted);">${t.assignee_name}${t.deadline?' · '+fmtDate(t.deadline):''}</div>`:''}
          </div>
          <span class="${getPriorityBadge(t.priority)}" style="font-size:9.5px;">${t.priority}</span>
          <button class="icon-btn" style="width:28px;height:28px;font-size:11px;color:#ef4444;" onclick="deleteTask(${t.id},${projectId})" title="Delete task"><i class="fa-solid fa-xmark"></i></button>
        </div>`).join('')}
      ${!tasks.length?`<div style="font-size:12px;color:var(--text-muted);padding:4px 12px;">No tasks</div>`:''}
    </div>`;
  }).join('');
}

async function switchProjTab(tab, projectId) {
  document.querySelectorAll('#projTabs .tab-btn').forEach(b=>b.classList.toggle('active',b.textContent.toLowerCase().startsWith(tab)));
  const p = window._projectData;
  const el = document.getElementById('projTabContent');
  if (!el) return;
  if (tab==='team') {
    el.innerHTML = (p.team||[]).length ? (p.team||[]).map(u=>`
      <div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--glass-border-subtle);">
        ${avatar(u.name,u.color,34)}
        <div><div style="font-weight:600;font-size:13px;">${escHtml(u.name)}</div><div style="font-size:11.5px;color:var(--text-muted);">${u.role||'—'}</div></div>
      </div>`).join('') : '<p class="text-muted" style="padding:16px 0;text-align:center;">No team members assigned</p>';
  } else if (tab==='time') {
    const entries = p.timeEntries||[];
    el.innerHTML = entries.length ? entries.map(e=>`
      <div style="display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--glass-border-subtle);font-size:13px;align-items:center;">
        <div><span style="font-weight:600;">${escHtml(e.user_name)}</span><span style="color:var(--text-muted);"> · ${e.description||'Work'}</span></div>
        <div style="display:flex;gap:12px;"><span style="color:var(--text-muted);font-size:12px;">${fmtDate(e.date)}</span><span style="font-weight:700;color:${e.billable?'#10b981':'var(--text-muted)'};">${e.hours}h</span></div>
      </div>`).join('') : '<p class="text-muted" style="padding:16px 0;text-align:center;">No time logged</p>';
  } else {
    const tasksByStatus = { 'Todo':[], 'In Progress':[], 'Review':[], 'Done':[] };
    (p.tasks||[]).forEach(t => (tasksByStatus[t.status]||tasksByStatus['Todo']).push(t));
    el.innerHTML = renderTasksByStatus(tasksByStatus, projectId);
  }
}

async function toggleTask(taskId, projectId, done) {
  const task = window._projectData?.tasks?.find(t=>t.id===taskId);
  if (!task) return;
  try {
    const updated = await API.put(`/tasks/${taskId}`, { ...task, status: done?'Done':'Todo', project_id:projectId });
    const idx = window._projectData.tasks.findIndex(t=>t.id===taskId);
    if (idx>=0) window._projectData.tasks[idx] = updated;
    if (done) showToast('Task completed! 🎉');
  } catch(e) { showToast('Update failed','error'); }
}

async function deleteTask(taskId, projectId) {
  if (!confirm('Delete this task?')) return;
  try {
    await API.del(`/tasks/${taskId}`);
    window._projectData.tasks = window._projectData.tasks.filter(t=>t.id!==taskId);
    const tasksByStatus = { 'Todo':[], 'In Progress':[], 'Review':[], 'Done':[] };
    window._projectData.tasks.forEach(t => (tasksByStatus[t.status]||tasksByStatus['Todo']).push(t));
    const el = document.getElementById('projTabContent');
    if (el) el.innerHTML = renderTasksByStatus(tasksByStatus, projectId);
    showToast('Task deleted');
  } catch(e) { showToast('Delete failed','error'); }
}

function showAddTaskModal(projectId) {
  showModal('Add Task', `
    <div class="form-group"><label class="form-label">Title *</label><input class="form-control" id="tTitle" placeholder="Describe the task…" autofocus /></div>
    <div class="form-group"><label class="form-label">Description</label><textarea class="form-control" id="tDesc" rows="2" placeholder="Optional details…"></textarea></div>
    <div class="form-grid">
      <div class="form-group"><label class="form-label">Assignee</label>
        <select class="form-control" id="tAssignee">
          <option value="">Unassigned</option>
          ${STATE.users.map(u=>`<option value="${u.id}">${escHtml(u.name)}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Priority</label>
        <select class="form-control" id="tPriority"><option>Medium</option><option>High</option><option>Critical</option><option>Low</option></select>
      </div>
      <div class="form-group"><label class="form-label">Status</label>
        <select class="form-control" id="tStatus"><option>Todo</option><option>In Progress</option><option>Review</option><option>Done</option></select>
      </div>
      <div class="form-group"><label class="form-label">Deadline</label><input class="form-control" id="tDeadline" type="date" /></div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="submitAddTask(${projectId})"><i class="fa-solid fa-plus"></i> Add Task</button>
    </div>`);
}

async function submitAddTask(projectId) {
  const body = {
    title: document.getElementById('tTitle').value.trim(),
    description: document.getElementById('tDesc').value.trim(),
    project_id: projectId,
    assignee_id: parseInt(document.getElementById('tAssignee').value)||null,
    priority: document.getElementById('tPriority').value,
    status: document.getElementById('tStatus').value,
    deadline: document.getElementById('tDeadline').value||null
  };
  if (!body.title) return showToast('Title required','error');
  try { await API.post('/tasks', body); showToast('Task added!'); closeModal(); showProjectDetail(projectId); } catch(e) { showToast(e.message,'error'); }
}

function showAddProjectModal(data={}) {
  if (!data) data = {};
  const isEdit = !!data.id;
  showModal(isEdit?'Edit Project':'New Project', `
    <div class="form-grid">
      <div class="form-group"><label class="form-label">Project Name *</label><input class="form-control" id="pName" value="${escAttr(data.name||'')}" placeholder="Website Redesign" /></div>
      <div class="form-group"><label class="form-label">Client</label>
        <select class="form-control" id="pClient">
          <option value="">Internal / No Client</option>
          ${STATE.clients.map(c=>`<option value="${c.id}"${c.id==data.client_id?' selected':''}>${escHtml(c.name)}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Type</label><input class="form-control" id="pType" value="${escAttr(data.type||'')}" placeholder="Website, Social Media…" /></div>
      <div class="form-group"><label class="form-label">Status</label>
        <select class="form-control" id="pStatus">
          ${['Planning','In Progress','Review','Completed','On Hold'].map(s=>`<option${s===data.status?' selected':''}>${s}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Priority</label>
        <select class="form-control" id="pPriority">
          ${['Medium','High','Critical','Low'].map(s=>`<option${s===data.priority?' selected':''}>${s}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Budget (₹)</label><input class="form-control" id="pBudget" type="number" value="${data.budget||''}" /></div>
      <div class="form-group"><label class="form-label">Progress %</label><input class="form-control" id="pProgress" type="number" min="0" max="100" value="${data.progress||0}" /></div>
      <div class="form-group"><label class="form-label">Deadline</label><input class="form-control" id="pDeadline" type="date" value="${data.deadline||''}" /></div>
    </div>
    <div class="form-group"><label class="form-label">Description</label><textarea class="form-control" id="pDesc" rows="2">${escHtml(data.description||'')}</textarea></div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="${isEdit?`submitEditProject(${data.id})`:'submitAddProject()'}">${isEdit?'Update Project':'Create Project'}</button>
    </div>`);
}

function buildProjectBody() {
  return {
    name: document.getElementById('pName').value.trim(),
    client_id: parseInt(document.getElementById('pClient').value)||null,
    type: document.getElementById('pType').value.trim(),
    status: document.getElementById('pStatus').value,
    priority: document.getElementById('pPriority').value,
    budget: parseFloat(document.getElementById('pBudget').value)||0,
    progress: parseInt(document.getElementById('pProgress').value)||0,
    deadline: document.getElementById('pDeadline').value||null,
    description: document.getElementById('pDesc').value.trim()
  };
}

async function submitAddProject() {
  const body = buildProjectBody();
  if (!body.name) return showToast('Project name required','error');
  try { await API.post('/projects', body); showToast('Project created!'); closeModal(); pages.projects(); await loadBaseState(); } catch(e) { showToast(e.message,'error'); }
}
async function editProject(id) {
  try { const p = await API.get(`/projects/${id}`); closeModal(); showAddProjectModal(p); } catch(e) { showToast('Failed to load project','error'); }
}
async function submitEditProject(id) {
  const body = buildProjectBody();
  if (!body.name) return showToast('Project name required','error');
  try { await API.put(`/projects/${id}`, body); showToast('Project updated!'); closeModal(); pages.projects(); await loadBaseState(); } catch(e) { showToast(e.message,'error'); }
}
async function deleteProject(id) {
  if (!confirm('Delete this project? Tasks and members will also be removed.')) return;
  try { await API.del(`/projects/${id}`); showToast('Project deleted'); closeModal(); pages.projects(); await loadBaseState(); } catch(e) { showToast('Delete failed','error'); }
}

// ── ASSETS PAGE ──────────────────────────────────────────────
pages.assets = async function(typeFilter='all') {
  try {
    const param = typeFilter === 'all' ? '' : `?type=${typeFilter}`;
    const assets = await API.get(`/assets${param}`);
    const typeIcons = { image:'fa-image',video:'fa-film',design:'fa-pen-nib',document:'fa-file-lines',file:'fa-file',doc:'fa-file-word' };
    const typeColors = { image:'#3b82f6',video:'#8b5cf6',design:'#ec4899',document:'#f59e0b',file:'#6b7280',doc:'#f59e0b' };

    document.getElementById('pageContent').innerHTML = `
<div class="page-actions">
  <div class="filter-chips">
    ${['all','image','video','design','document'].map(t=>`<button class="filter-chip${typeFilter===t?' active':''}" onclick="pages.assets('${t}')">${t==='all'?'All':t.charAt(0).toUpperCase()+t.slice(1)}</button>`).join('')}
  </div>
  <div style="display:flex;gap:8px;">
    <div class="search-bar" style="min-width:0;width:220px;"><i class="fa-solid fa-search"></i><input type="text" placeholder="Search assets…" oninput="searchAssets(this.value,'${typeFilter}')" /></div>
    <button class="btn btn-primary" onclick="showAddAssetModal()"><i class="fa-solid fa-upload"></i> Add Asset</button>
  </div>
</div>

<div class="glass-card">
  <div class="card-header">
    <h3 class="card-title"><i class="fa-solid fa-photo-film"></i> Asset Library <span class="badge badge-secondary" style="margin-left:8px;">${assets.length}</span></h3>
  </div>
  <div id="assetsGrid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:14px;padding:16px;">
    ${renderAssetCards(assets, typeIcons, typeColors)}
  </div>
</div>`;
  } catch(e) { document.getElementById('pageContent').innerHTML=`<div class="empty-state"><i class="fa-solid fa-circle-exclamation"></i><p>${e.message}</p></div>`; }
};

function renderAssetCards(assets, typeIcons, typeColors) {
  if (!assets.length) return '<div class="empty-state" style="grid-column:1/-1"><i class="fa-solid fa-photo-film"></i><p>No assets found</p></div>';
  const ti = typeIcons || { image:'fa-image',video:'fa-film',design:'fa-pen-nib',document:'fa-file-lines',file:'fa-file' };
  const tc = typeColors || { image:'#3b82f6',video:'#8b5cf6',design:'#ec4899',document:'#f59e0b',file:'#6b7280' };
  return assets.map(a=>`
    <div class="glass-card" style="padding:0;cursor:pointer;overflow:hidden;" onclick="showAssetDetail(${a.id})">
      <div style="height:90px;background:${tc[a.type]||'#6b7280'}18;display:flex;align-items:center;justify-content:center;font-size:2.2rem;color:${tc[a.type]||'#6b7280'};">
        <i class="fa-solid ${ti[a.type]||'fa-file'}"></i>
      </div>
      <div style="padding:12px;">
        <div style="font-weight:600;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:3px;">${escHtml(a.name)}</div>
        <div style="font-size:11px;color:var(--text-muted);margin-bottom:7px;">${escHtml(a.client_name||'Internal')} · ${a.size_label||'—'}</div>
        <div style="display:flex;gap:3px;flex-wrap:wrap;margin-bottom:7px;">
          ${(a.tags||[]).slice(0,3).map(tag=>`<span class="badge badge-secondary" style="font-size:9.5px;">${tag}</span>`).join('')}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="${getStatusBadge(a.status)}" style="font-size:9.5px;">${a.status}</span>
          <div onclick="event.stopPropagation()" style="display:flex;gap:3px;">
            <button class="icon-btn" style="width:26px;height:26px;font-size:11px;" onclick="editAsset(${a.id})" title="Edit"><i class="fa-solid fa-pen"></i></button>
            <button class="icon-btn" style="width:26px;height:26px;font-size:11px;color:#ef4444;" onclick="deleteAsset(${a.id})" title="Delete"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
      </div>
    </div>`).join('');
}

async function searchAssets(q, type) {
  try {
    const param = type === 'all' ? '' : `?type=${type}`;
    const assets = await API.get(`/assets${param}${param?'&':'?'}search=${encodeURIComponent(q)}`);
    const el = document.getElementById('assetsGrid');
    if (el) el.innerHTML = renderAssetCards(assets);
  } catch(e) {}
}

async function showAssetDetail(id) {
  try {
    const a = await API.get(`/assets/${id}`);
    const typeIcons = { image:'fa-image',video:'fa-film',design:'fa-pen-nib',document:'fa-file-lines',file:'fa-file' };
    showModal(`Asset: ${escHtml(a.name)}`, `
      <div style="text-align:center;padding:20px;font-size:3.5rem;color:#3b82f6;"><i class="fa-solid ${typeIcons[a.type]||'fa-file'}"></i></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
        <div><div class="form-label">Type</div><div style="text-transform:capitalize;">${a.type}</div></div>
        <div><div class="form-label">Status</div><span class="${getStatusBadge(a.status)}">${a.status}</span></div>
        <div><div class="form-label">Client</div><div>${escHtml(a.client_name||'Internal')}</div></div>
        <div><div class="form-label">Project</div><div>${escHtml(a.project_name||'—')}</div></div>
        <div><div class="form-label">Size</div><div>${a.size_label||'—'}</div></div>
        <div><div class="form-label">Uploaded</div><div>${fmtDate(a.created_at)}</div></div>
        ${(a.tags||[]).length?`<div style="grid-column:1/-1"><div class="form-label">Tags</div><div style="display:flex;gap:5px;flex-wrap:wrap;">${(a.tags||[]).map(t=>`<span class="badge badge-info">${t}</span>`).join('')}</div></div>`:''}
      </div>
      <div class="modal-footer">
        <button class="btn" style="background:rgba(239,68,68,.1);color:#ef4444;border:1px solid rgba(239,68,68,.2);" onclick="deleteAsset(${id})"><i class="fa-solid fa-trash"></i> Delete</button>
        <button class="btn btn-primary" onclick="editAsset(${id})"><i class="fa-solid fa-pen"></i> Edit</button>
      </div>`);
  } catch(e) { showToast('Failed to load asset','error'); }
}

function showAddAssetModal(data={}) {
  if (!data) data = {};
  const isEdit = !!data.id;
  showModal(isEdit?'Edit Asset':'Add Asset', `
    <div class="form-group"><label class="form-label">Asset Name *</label><input class="form-control" id="aName" value="${escAttr(data.name||'')}" placeholder="Homepage Banner" /></div>
    <div class="form-grid">
      <div class="form-group"><label class="form-label">Type</label>
        <select class="form-control" id="aType">
          ${['image','video','design','document','file'].map(t=>`<option${t===data.type?' selected':''}>${t}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Status</label>
        <select class="form-control" id="aStatus">
          ${['Draft','Approved','Archived'].map(s=>`<option${s===data.status?' selected':''}>${s}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Client</label>
        <select class="form-control" id="aClient">
          <option value="">Internal</option>
          ${STATE.clients.map(c=>`<option value="${c.id}"${c.id==data.client_id?' selected':''}>${escHtml(c.name)}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Project</label>
        <select class="form-control" id="aProject">
          <option value="">None</option>
          ${STATE.projects.map(p=>`<option value="${p.id}"${p.id==data.project_id?' selected':''}>${escHtml(p.name)}</option>`).join('')}
        </select>
      </div>
    </div>
    <div class="form-group"><label class="form-label">Tags (comma-separated)</label><input class="form-control" id="aTags" value="${escAttr((data.tags||[]).join(', '))}" placeholder="social, banner, approved" /></div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="${isEdit?`submitEditAsset(${data.id})`:'submitAddAsset()'}">${isEdit?'Update':'Add'}</button>
    </div>`);
}

function buildAssetBody() {
  return {
    name: document.getElementById('aName').value.trim(),
    type: document.getElementById('aType').value,
    status: document.getElementById('aStatus').value,
    client_id: parseInt(document.getElementById('aClient').value)||null,
    project_id: parseInt(document.getElementById('aProject').value)||null,
    tags: document.getElementById('aTags').value.split(',').map(t=>t.trim()).filter(Boolean),
    size_label: '—'
  };
}

async function submitAddAsset() {
  const body = buildAssetBody();
  if (!body.name) return showToast('Name required','error');
  try { await API.post('/assets', body); showToast('Asset added!'); closeModal(); pages.assets(); } catch(e) { showToast(e.message,'error'); }
}
async function editAsset(id) {
  try { const a = await API.get(`/assets/${id}`); closeModal(); showAddAssetModal(a); } catch(e) { showToast('Failed to load asset','error'); }
}
async function submitEditAsset(id) {
  const body = buildAssetBody();
  if (!body.name) return showToast('Name required','error');
  try { await API.put(`/assets/${id}`, body); showToast('Asset updated!'); closeModal(); pages.assets(); } catch(e) { showToast(e.message,'error'); }
}
async function deleteAsset(id) {
  if (!confirm('Delete this asset?')) return;
  try { await API.del(`/assets/${id}`); showToast('Asset deleted'); closeModal(); pages.assets(); } catch(e) { showToast('Delete failed','error'); }
}

// ── CAMPAIGNS PAGE ────────────────────────────────────────────
pages.campaigns = async function(filter='All') {
  try {
    const campaigns = await API.get(`/campaigns${filter!=='All'?'?status='+filter:''}`);
    const totalBudget = campaigns.reduce((s,c)=>s+(c.budget||0),0);
    const totalSpent = campaigns.reduce((s,c)=>s+(c.spent||0),0);
    const totalImpressions = campaigns.reduce((s,c)=>s+(c.impressions||0),0);
    const totalConversions = campaigns.reduce((s,c)=>s+(c.conversions||0),0);
    const avgRoas = campaigns.filter(c=>c.roas>0).length ? (campaigns.reduce((s,c)=>s+(c.roas||0),0)/campaigns.filter(c=>c.roas>0).length).toFixed(1) : '0';

    document.getElementById('pageContent').innerHTML = `
<div class="page-actions">
  <div class="filter-chips">
    ${['All','Active','Paused','Completed','Draft'].map(s=>`<button class="filter-chip${filter===s?' active':''}" onclick="pages.campaigns('${s}')">${s}</button>`).join('')}
  </div>
  <button class="btn btn-primary" onclick="showAddCampaignModal()"><i class="fa-solid fa-plus"></i> New Campaign</button>
</div>

<div class="kpi-row" style="margin-bottom:18px;">
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(59,130,246,.12);color:#3b82f6;"><i class="fa-solid fa-indian-rupee-sign"></i></div><div class="kpi-body"><div class="kpi-label">Total Budget</div><div class="kpi-value">${formatCurrency(totalBudget)}</div></div></div>
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(245,158,11,.12);color:#f59e0b;"><i class="fa-solid fa-arrow-trend-up"></i></div><div class="kpi-body"><div class="kpi-label">Total Spent</div><div class="kpi-value">${formatCurrency(totalSpent)}</div></div></div>
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(16,185,129,.12);color:#10b981;"><i class="fa-solid fa-eye"></i></div><div class="kpi-body"><div class="kpi-label">Impressions</div><div class="kpi-value">${formatNumber(totalImpressions)}</div></div></div>
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(139,92,246,.12);color:#8b5cf6;"><i class="fa-solid fa-chart-line"></i></div><div class="kpi-body"><div class="kpi-label">Conversions</div><div class="kpi-value">${totalConversions}</div></div></div>
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(236,72,153,.12);color:#ec4899;"><i class="fa-solid fa-percent"></i></div><div class="kpi-body"><div class="kpi-label">Avg. ROAS</div><div class="kpi-value">${avgRoas}x</div></div></div>
</div>

<div class="glass-card">
  <div class="table-head" style="display:grid;grid-template-columns:2fr 1.2fr 100px 1fr 1fr 80px 80px 80px;">
    <span>Campaign</span><span>Client</span><span>Platform</span><span>Budget</span><span>Impressions</span><span>Conv.</span><span>ROAS</span><span>Actions</span>
  </div>
  ${campaigns.map(c=>`
    <div class="table-row" style="display:grid;grid-template-columns:2fr 1.2fr 100px 1fr 1fr 80px 80px 80px;cursor:pointer;" onclick="showCampaignDetail(${c.id})">
      <div>
        <div style="font-weight:600;font-size:13px;">${escHtml(c.name)}</div>
        <span class="${getStatusBadge(c.status)}" style="font-size:9.5px;">${c.status}</span>
      </div>
      <div style="font-size:13px;color:var(--text-muted);">${escHtml(c.client_name||'—')}</div>
      <div style="display:flex;align-items:center;gap:5px;font-size:12px;"><i class="${getPlatformIcon(c.platform)}" style="font-size:14px;"></i>${c.platform}</div>
      <div><div style="font-weight:600;font-size:13px;">${formatCurrency(c.budget)}</div><div style="font-size:11px;color:var(--text-muted);">Spent: ${formatCurrency(c.spent)}</div></div>
      <div style="font-size:13px;">${formatNumber(c.impressions)}</div>
      <div style="font-size:13px;font-weight:600;color:#10b981;">${c.conversions||0}</div>
      <div style="font-size:13px;font-weight:700;color:#10b981;">${c.roas||0}x</div>
      <div onclick="event.stopPropagation()" style="display:flex;gap:4px;">
        <button class="icon-btn" title="Edit" onclick="editCampaign(${c.id})"><i class="fa-solid fa-pen"></i></button>
        <button class="icon-btn" title="Delete" style="color:#ef4444;" onclick="deleteCampaign(${c.id})"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>`).join('')}
  ${!campaigns.length?`<div class="empty-state"><i class="fa-solid fa-bullhorn"></i><p>No campaigns found</p></div>`:''}
</div>`;
  } catch(e) { document.getElementById('pageContent').innerHTML=`<div class="empty-state"><i class="fa-solid fa-circle-exclamation"></i><p>${e.message}</p></div>`; }
};

async function showCampaignDetail(id) {
  try {
    const c = await API.get(`/campaigns/${id}`);
    const budgetPct = c.budget>0 ? Math.min(100,(c.spent/c.budget)*100).toFixed(0) : 0;
    showModal(`<i class="${getPlatformIcon(c.platform)}" style="margin-right:6px;"></i>${escHtml(c.name)}`, `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px;">
        <div><div class="form-label">Platform</div><div style="display:flex;align-items:center;gap:6px;"><i class="${getPlatformIcon(c.platform)}" style="font-size:15px;"></i>${c.platform}</div></div>
        <div><div class="form-label">Status</div><span class="${getStatusBadge(c.status)}">${c.status}</span></div>
        <div><div class="form-label">Client</div><div>${escHtml(c.client_name||'—')}</div></div>
        <div><div class="form-label">Budget</div><div style="font-weight:700;">${formatCurrency(c.budget)}</div></div>
        <div><div class="form-label">Impressions</div><div style="font-weight:600;">${formatNumber(c.impressions)}</div></div>
        <div><div class="form-label">Clicks (CTR)</div><div>${formatNumber(c.clicks)} <span style="color:var(--text-muted);">${c.ctr||0}%</span></div></div>
        <div><div class="form-label">Conversions</div><div style="font-weight:700;color:#10b981;">${c.conversions||0}</div></div>
        <div><div class="form-label">ROAS</div><div style="font-weight:700;font-size:18px;color:#10b981;">${c.roas||0}x</div></div>
        <div><div class="form-label">Start Date</div><div>${fmtDate(c.start_date)}</div></div>
        <div><div class="form-label">End Date</div><div>${fmtDate(c.end_date)}</div></div>
      </div>
      <div style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px;"><span>Budget Utilization</span><span style="font-weight:700;color:${Number(budgetPct)>80?'#ef4444':'#3b82f6'};">${budgetPct}% (${formatCurrency(c.spent)} of ${formatCurrency(c.budget)})</span></div>
        <div class="progress-bar" style="height:8px;"><div class="progress-fill ${Number(budgetPct)>80?'red':''}" style="width:${budgetPct}%;"></div></div>
      </div>
      <div class="modal-footer">
        <button class="btn" style="background:rgba(239,68,68,.1);color:#ef4444;border:1px solid rgba(239,68,68,.2);" onclick="deleteCampaign(${id})"><i class="fa-solid fa-trash"></i> Delete</button>
        <button class="btn btn-primary" onclick="editCampaign(${id})"><i class="fa-solid fa-pen"></i> Edit</button>
      </div>`, '700px');
  } catch(e) { showToast('Failed to load campaign','error'); }
}

function showAddCampaignModal(data={}) {
  if (!data) data = {};
  const isEdit = !!data.id;
  showModal(isEdit?'Edit Campaign':'New Campaign', `
    <div class="form-grid">
      <div class="form-group"><label class="form-label">Campaign Name *</label><input class="form-control" id="camName" value="${escAttr(data.name||'')}" /></div>
      <div class="form-group"><label class="form-label">Client</label>
        <select class="form-control" id="camClient">
          <option value="">Select client</option>
          ${STATE.clients.map(c=>`<option value="${c.id}"${c.id==data.client_id?' selected':''}>${escHtml(c.name)}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Platform</label>
        <select class="form-control" id="camPlatform">
          ${['Meta','Google','Instagram','LinkedIn','Twitter','YouTube'].map(p=>`<option${p===data.platform?' selected':''}>${p}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Status</label>
        <select class="form-control" id="camStatus">
          ${['Draft','Active','Paused','Completed'].map(s=>`<option${s===data.status?' selected':''}>${s}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Budget (₹)</label><input class="form-control" id="camBudget" type="number" value="${data.budget||''}" /></div>
      <div class="form-group"><label class="form-label">Spent (₹)</label><input class="form-control" id="camSpent" type="number" value="${data.spent||0}" /></div>
      <div class="form-group"><label class="form-label">Start Date</label><input class="form-control" id="camStart" type="date" value="${data.start_date||''}" /></div>
      <div class="form-group"><label class="form-label">End Date</label><input class="form-control" id="camEnd" type="date" value="${data.end_date||''}" /></div>
    </div>
    ${isEdit?`<div class="form-grid" style="margin-top:4px;">
      <div class="form-group"><label class="form-label">Impressions</label><input class="form-control" id="camImpressions" type="number" value="${data.impressions||0}" /></div>
      <div class="form-group"><label class="form-label">Clicks</label><input class="form-control" id="camClicks" type="number" value="${data.clicks||0}" /></div>
      <div class="form-group"><label class="form-label">Conversions</label><input class="form-control" id="camConversions" type="number" value="${data.conversions||0}" /></div>
      <div class="form-group"><label class="form-label">ROAS</label><input class="form-control" id="camRoas" type="number" step="0.1" value="${data.roas||0}" /></div>
    </div>`:`<div id="camMetrics"></div>`}
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="${isEdit?`submitEditCampaign(${data.id})`:'submitAddCampaign()'}">${isEdit?'Update':'Create Campaign'}</button>
    </div>`);
}

function buildCampaignBody(isEdit=false) {
  const body = {
    name: document.getElementById('camName').value.trim(),
    client_id: parseInt(document.getElementById('camClient').value)||null,
    platform: document.getElementById('camPlatform').value,
    status: document.getElementById('camStatus').value,
    budget: parseFloat(document.getElementById('camBudget').value)||0,
    spent: parseFloat(document.getElementById('camSpent').value)||0,
    start_date: document.getElementById('camStart').value||null,
    end_date: document.getElementById('camEnd').value||null
  };
  if (isEdit) {
    body.impressions = parseInt(document.getElementById('camImpressions')?.value)||0;
    body.clicks = parseInt(document.getElementById('camClicks')?.value)||0;
    body.conversions = parseInt(document.getElementById('camConversions')?.value)||0;
    body.roas = parseFloat(document.getElementById('camRoas')?.value)||0;
  }
  return body;
}

async function submitAddCampaign() {
  const body = buildCampaignBody(false);
  if (!body.name) return showToast('Name required','error');
  try { await API.post('/campaigns', body); showToast('Campaign created!'); closeModal(); pages.campaigns(); } catch(e) { showToast(e.message,'error'); }
}
async function editCampaign(id) {
  try { const c = await API.get(`/campaigns/${id}`); closeModal(); showAddCampaignModal(c); } catch(e) { showToast('Failed to load campaign','error'); }
}
async function submitEditCampaign(id) {
  const body = buildCampaignBody(true);
  if (!body.name) return showToast('Name required','error');
  try { await API.put(`/campaigns/${id}`, body); showToast('Campaign updated!'); closeModal(); pages.campaigns(); } catch(e) { showToast(e.message,'error'); }
}
async function deleteCampaign(id) {
  if (!confirm('Delete this campaign?')) return;
  try { await API.del(`/campaigns/${id}`); showToast('Campaign deleted'); closeModal(); pages.campaigns(); } catch(e) { showToast('Delete failed','error'); }
}

// ── TIME TRACKING PAGE ────────────────────────────────────────
pages.time = async function() {
  try {
    const today = new Date().toISOString().split('T')[0];
    const month = today.substring(0,7);
    const [entries, summary] = await Promise.all([
      API.get(`/time?from=${month}-01`),
      API.get(`/time/stats/summary?month=${month}`)
    ]);
    const billPct = summary.totalHours>0 ? Math.round((summary.billableHours/summary.totalHours)*100) : 0;

    document.getElementById('pageContent').innerHTML = `
<div class="page-actions">
  <h2 style="font-size:15px;font-weight:700;"><i class="fa-solid fa-clock" style="color:#3b82f6;margin-right:7px;"></i>Time Tracking — ${new Date().toLocaleDateString('en-IN',{month:'long',year:'numeric'})}</h2>
  <button class="btn btn-primary" onclick="showLogTimeModal()"><i class="fa-solid fa-plus"></i> Log Time</button>
</div>

<div class="kpi-row" style="margin-bottom:18px;">
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(59,130,246,.12);color:#3b82f6;"><i class="fa-solid fa-clock"></i></div><div class="kpi-body"><div class="kpi-label">Total Hours</div><div class="kpi-value">${Math.round(summary.totalHours||0)}h</div></div></div>
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(16,185,129,.12);color:#10b981;"><i class="fa-solid fa-indian-rupee-sign"></i></div><div class="kpi-body"><div class="kpi-label">Billable Hours</div><div class="kpi-value">${Math.round(summary.billableHours||0)}h</div></div></div>
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(139,92,246,.12);color:#8b5cf6;"><i class="fa-solid fa-percent"></i></div><div class="kpi-body"><div class="kpi-label">Billability</div><div class="kpi-value">${billPct}%</div></div></div>
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(245,158,11,.12);color:#f59e0b;"><i class="fa-solid fa-list-check"></i></div><div class="kpi-body"><div class="kpi-label">Entries</div><div class="kpi-value">${entries.length}</div></div></div>
</div>

<div style="display:grid;grid-template-columns:1.6fr 1fr;gap:18px;">
  <!-- Entries -->
  <div class="glass-card">
    <div class="card-header"><h3 class="card-title"><i class="fa-solid fa-list-check"></i> Time Entries</h3></div>
    <div class="table-head" style="display:grid;grid-template-columns:1.2fr 1fr 1.2fr 90px 80px;">
      <span>Member</span><span>Project</span><span>Description</span><span>Date</span><span>Hours</span>
    </div>
    ${entries.map(e=>`
      <div class="table-row" style="display:grid;grid-template-columns:1.2fr 1fr 1.2fr 90px 80px;font-size:13px;">
        <div style="display:flex;align-items:center;gap:7px;">${avatar(e.user_name,e.color,28)}<span style="font-weight:500;">${escHtml(e.user_name||'—')}</span></div>
        <div style="color:var(--text-muted);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(e.project_name||'—')}</div>
        <div style="color:var(--text-muted);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${e.description||'Work'}</div>
        <div style="color:var(--text-muted);font-size:12px;">${fmtDate(e.date)}</div>
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <span style="font-weight:700;color:${e.billable?'#10b981':'var(--text-muted)'};">${e.hours}h</span>
          <button class="icon-btn" style="width:26px;height:26px;font-size:11px;color:#ef4444;" onclick="deleteTimeEntry(${e.id})" title="Delete"><i class="fa-solid fa-trash"></i></button>
        </div>
      </div>`).join('')}
    ${!entries.length?`<div class="empty-state"><i class="fa-solid fa-clock"></i><p>No time entries this month</p></div>`:''}
  </div>

  <!-- By User + Project -->
  <div style="display:flex;flex-direction:column;gap:14px;">
    <div class="glass-card">
      <div class="card-header"><h3 class="card-title"><i class="fa-solid fa-users"></i> By Member</h3></div>
      ${(summary.byUser||[]).map(u=>`
        <div style="display:flex;align-items:center;gap:9px;padding:9px 16px;border-bottom:1px solid var(--glass-border-subtle);">
          ${avatar(u.name,u.color,28)}
          <div style="flex:1;">
            <div style="font-size:12.5px;font-weight:600;">${escHtml(u.name)}</div>
            <div class="progress-bar" style="margin-top:4px;"><div class="progress-fill" style="width:${Math.min(100,(u.hours/40)*100)}%;background:${u.color||'#3b82f6'};"></div></div>
          </div>
          <span style="font-weight:700;font-size:13px;">${Math.round(u.hours)}h</span>
        </div>`).join('') || '<p class="text-muted" style="padding:14px 16px;font-size:13px;">No data</p>'}
    </div>
    <div class="glass-card">
      <div class="card-header"><h3 class="card-title"><i class="fa-solid fa-folder-open"></i> Top Projects</h3></div>
      ${(summary.byProject||[]).slice(0,5).map(p=>`
        <div style="display:flex;justify-content:space-between;align-items:center;padding:9px 16px;border-bottom:1px solid var(--glass-border-subtle);font-size:13px;">
          <span style="flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding-right:8px;">${escHtml(p.name)}</span>
          <span style="font-weight:700;flex-shrink:0;">${Math.round(p.hours)}h</span>
        </div>`).join('') || '<p class="text-muted" style="padding:14px 16px;font-size:13px;">No data</p>'}
    </div>
  </div>
</div>`;
  } catch(e) { document.getElementById('pageContent').innerHTML=`<div class="empty-state"><i class="fa-solid fa-circle-exclamation"></i><p>${e.message}</p></div>`; }
};

function showLogTimeModal(data={}) {
  const today = new Date().toISOString().split('T')[0];
  showModal('Log Time', `
    <div class="form-grid">
      <div class="form-group"><label class="form-label">Team Member *</label>
        <select class="form-control" id="teUser">
          ${STATE.users.map(u=>`<option value="${u.id}"${u.id==data.user_id?' selected':''}>${escHtml(u.name)}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Project</label>
        <select class="form-control" id="teProject">
          <option value="">— None —</option>
          ${STATE.projects.map(p=>`<option value="${p.id}"${p.id==data.project_id?' selected':''}>${escHtml(p.name)}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Hours *</label><input class="form-control" id="teHours" type="number" step="0.25" min="0.25" max="24" value="${data.hours||''}" placeholder="2.5" /></div>
      <div class="form-group"><label class="form-label">Date</label><input class="form-control" id="teDate" type="date" value="${data.date||today}" /></div>
    </div>
    <div class="form-group"><label class="form-label">Description</label><input class="form-control" id="teDesc" value="${escAttr(data.description||'')}" placeholder="What did you work on?" /></div>
    <div class="form-group" style="display:flex;align-items:center;gap:8px;margin-bottom:0;">
      <input type="checkbox" id="teBillable" ${data.billable!==false?'checked':''} style="cursor:pointer;accent-color:#3b82f6;width:15px;height:15px;" />
      <label for="teBillable" class="form-label" style="margin:0;cursor:pointer;">Billable hours</label>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="submitLogTime()"><i class="fa-solid fa-clock"></i> Log Time</button>
    </div>`);
}

async function submitLogTime() {
  const body = {
    user_id: parseInt(document.getElementById('teUser').value)||1,
    project_id: parseInt(document.getElementById('teProject').value)||null,
    hours: parseFloat(document.getElementById('teHours').value)||0,
    date: document.getElementById('teDate').value,
    description: document.getElementById('teDesc').value.trim(),
    billable: document.getElementById('teBillable').checked
  };
  if (!body.hours || body.hours <= 0) return showToast('Hours required','error');
  if (!body.date) return showToast('Date required','error');
  try { await API.post('/time', body); showToast('Time logged!'); closeModal(); pages.time(); } catch(e) { showToast(e.message,'error'); }
}

async function deleteTimeEntry(id) {
  if (!confirm('Delete this time entry?')) return;
  try { await API.del(`/time/${id}`); showToast('Entry deleted'); pages.time(); } catch(e) { showToast('Delete failed','error'); }
}

// ── INVOICES PAGE ─────────────────────────────────────────────
pages.invoices = async function(filter='All') {
  try {
    const [invoices, summary] = await Promise.all([
      API.get(`/invoices${filter!=='All'?'?status='+filter:''}`),
      API.get('/invoices/stats/summary')
    ]);
    document.getElementById('pageContent').innerHTML = `
<div class="page-actions">
  <div class="filter-chips">
    ${['All','Pending','Paid','Overdue'].map(s=>`<button class="filter-chip${filter===s?' active':''}" onclick="pages.invoices('${s}')">${s}</button>`).join('')}
  </div>
  <button class="btn btn-primary" onclick="showAddInvoiceModal()"><i class="fa-solid fa-plus"></i> New Invoice</button>
</div>

<div class="kpi-row" style="margin-bottom:18px;">
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(59,130,246,.12);color:#3b82f6;"><i class="fa-solid fa-file-invoice-dollar"></i></div><div class="kpi-body"><div class="kpi-label">Total Billed</div><div class="kpi-value">${formatCurrency(summary.total)}</div></div></div>
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(16,185,129,.12);color:#10b981;"><i class="fa-solid fa-circle-check"></i></div><div class="kpi-body"><div class="kpi-label">Paid</div><div class="kpi-value">${formatCurrency(summary.paid)}</div></div></div>
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(245,158,11,.12);color:#f59e0b;"><i class="fa-solid fa-hourglass-half"></i></div><div class="kpi-body"><div class="kpi-label">Pending</div><div class="kpi-value">${formatCurrency(summary.pending)}</div></div></div>
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(239,68,68,.12);color:#ef4444;"><i class="fa-solid fa-circle-exclamation"></i></div><div class="kpi-body"><div class="kpi-label">Overdue</div><div class="kpi-value">${formatCurrency(summary.overdue)}</div></div></div>
</div>

<div class="glass-card">
  <div class="table-head" style="display:grid;grid-template-columns:140px 1.4fr 1fr 100px 130px 120px 130px;">
    <span>Invoice #</span><span>Client</span><span>Type</span><span>Status</span><span>Amount</span><span>Due Date</span><span>Actions</span>
  </div>
  ${invoices.map(i=>`
    <div class="table-row" style="display:grid;grid-template-columns:140px 1.4fr 1fr 100px 130px 120px 130px;cursor:pointer;" onclick="showInvoiceDetail(${i.id})">
      <div style="font-weight:700;font-family:monospace;color:#3b82f6;font-size:13px;">${i.invoice_number}</div>
      <div style="display:flex;align-items:center;gap:8px;">
        <div style="width:26px;height:26px;border-radius:50%;background:#3b82f6;display:flex;align-items:center;justify-content:center;color:#fff;font-size:9px;font-weight:700;flex-shrink:0;">${initials(i.client_name)}</div>
        <span style="font-size:13px;font-weight:500;">${escHtml(i.client_name||'—')}</span>
      </div>
      <div style="font-size:12px;color:var(--text-muted);">${i.type||'Fixed'}</div>
      <div><span class="${getStatusBadge(i.status)}">${i.status}</span></div>
      <div style="font-weight:700;color:#3b82f6;font-size:13px;">${formatCurrency(i.total)}</div>
      <div style="font-size:12px;${i.status==='Overdue'?'color:#ef4444;font-weight:600;':'color:var(--text-muted);'}">${fmtDate(i.due_date)}</div>
      <div onclick="event.stopPropagation()" style="display:flex;gap:4px;align-items:center;">
        ${i.status==='Pending'||i.status==='Overdue'?`<button class="btn btn-xs" style="background:rgba(16,185,129,.12);color:#10b981;border:1px solid rgba(16,185,129,.2);" onclick="markInvoicePaid(${i.id})"><i class="fa-solid fa-check"></i> Paid</button>`:''}
        <button class="icon-btn" title="Edit" onclick="editInvoice(${i.id})"><i class="fa-solid fa-pen"></i></button>
        <button class="icon-btn" title="Delete" style="color:#ef4444;" onclick="deleteInvoice(${i.id})"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>`).join('')}
  ${!invoices.length?`<div class="empty-state"><i class="fa-solid fa-file-invoice"></i><p>No invoices found</p></div>`:''}
</div>`;
  } catch(e) { document.getElementById('pageContent').innerHTML=`<div class="empty-state"><i class="fa-solid fa-circle-exclamation"></i><p>${e.message}</p></div>`; }
};

async function showInvoiceDetail(id) {
  try {
    const inv = await API.get(`/invoices/${id}`);
    const services = Array.isArray(inv.services) ? inv.services : [];
    showModal(`Invoice ${inv.invoice_number}`, `
      <div style="text-align:center;padding:10px 0 18px;">
        <div style="font-size:32px;font-weight:800;color:#3b82f6;">${formatCurrency(inv.total)}</div>
        <div style="margin-top:6px;"><span class="${getStatusBadge(inv.status)}">${inv.status}</span></div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px;">
        <div><div class="form-label">Client</div><div style="font-weight:600;">${escHtml(inv.client_name||'—')}</div></div>
        <div><div class="form-label">Invoice #</div><div style="font-weight:700;font-family:monospace;color:#3b82f6;">${inv.invoice_number}</div></div>
        <div><div class="form-label">Issued</div><div>${fmtDate(inv.issued_date)}</div></div>
        <div><div class="form-label">Due Date</div><div style="${inv.status==='Overdue'?'color:#ef4444;font-weight:600;':''}">${fmtDate(inv.due_date)}</div></div>
        <div><div class="form-label">Amount</div><div>${formatCurrency(inv.amount)}</div></div>
        <div><div class="form-label">Tax</div><div>${formatCurrency(inv.tax)}</div></div>
        <div><div class="form-label">Type</div><div>${inv.type||'Fixed'}</div></div>
        ${inv.paid_at?`<div><div class="form-label">Paid On</div><div style="color:#10b981;font-weight:600;">${fmtDate(inv.paid_at)}</div></div>`:'<div></div>'}
      </div>
      ${services.length?`<div class="form-group"><div class="form-label">Services</div><div style="display:flex;gap:5px;flex-wrap:wrap;">${services.map(s=>`<span class="badge badge-info">${typeof s==='object'?s.name:s}</span>`).join('')}</div></div>`:''}
      ${inv.notes?`<div class="form-group"><div class="form-label">Notes</div><p style="color:var(--text-muted);font-size:13px;">${escHtml(inv.notes)}</p></div>`:''}
      <div class="modal-footer">
        <button class="btn" style="background:rgba(239,68,68,.1);color:#ef4444;border:1px solid rgba(239,68,68,.2);" onclick="deleteInvoice(${id})"><i class="fa-solid fa-trash"></i></button>
        <button class="btn btn-secondary" onclick="editInvoice(${id})"><i class="fa-solid fa-pen"></i> Edit</button>
        ${inv.status!=='Paid'?`<button class="btn btn-primary" onclick="markInvoicePaid(${id})"><i class="fa-solid fa-check"></i> Mark Paid</button>`:''}
      </div>`);
  } catch(e) { showToast('Failed to load invoice','error'); }
}

function showAddInvoiceModal(data={}) {
  if (!data) data = {};
  const isEdit = !!data.id;
  const today = new Date().toISOString().split('T')[0];
  const due = new Date(Date.now()+15*864e5).toISOString().split('T')[0];
  const services = Array.isArray(data.services) ? data.services.map(s=>typeof s==='object'?s.name:s).join(', ') : '';
  showModal(isEdit?`Edit ${data.invoice_number}`:'New Invoice', `
    <div class="form-grid">
      <div class="form-group"><label class="form-label">Client *</label>
        <select class="form-control" id="invClient">
          <option value="">Select client</option>
          ${STATE.clients.map(c=>`<option value="${c.id}"${c.id==data.client_id?' selected':''}>${escHtml(c.name)}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Project</label>
        <select class="form-control" id="invProject">
          <option value="">None</option>
          ${STATE.projects.map(p=>`<option value="${p.id}"${p.id==data.project_id?' selected':''}>${escHtml(p.name)}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Type</label>
        <select class="form-control" id="invType">
          ${['Fixed','Hourly','Retainer'].map(t=>`<option${t===data.type?' selected':''}>${t}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Status</label>
        <select class="form-control" id="invStatus">
          ${['Pending','Paid','Overdue'].map(s=>`<option${s===data.status?' selected':''}>${s}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Amount (₹) *</label><input class="form-control" id="invAmount" type="number" value="${data.amount||''}" placeholder="50000" /></div>
      <div class="form-group"><label class="form-label">Tax (₹)</label><input class="form-control" id="invTax" type="number" value="${data.tax||0}" /></div>
      <div class="form-group"><label class="form-label">Issue Date</label><input class="form-control" id="invIssued" type="date" value="${data.issued_date||today}" /></div>
      <div class="form-group"><label class="form-label">Due Date</label><input class="form-control" id="invDue" type="date" value="${data.due_date||due}" /></div>
    </div>
    <div class="form-group"><label class="form-label">Services (comma-separated)</label><input class="form-control" id="invServices" value="${escAttr(services)}" placeholder="Website Design, SEO Setup, Social Media…" /></div>
    <div class="form-group"><label class="form-label">Notes</label><textarea class="form-control" id="invNotes" rows="2">${escHtml(data.notes||'')}</textarea></div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="${isEdit?`submitEditInvoice(${data.id})`:'submitAddInvoice()'}">${isEdit?'Update':'Create Invoice'}</button>
    </div>`);
}

function buildInvoiceBody() {
  return {
    client_id: parseInt(document.getElementById('invClient').value)||null,
    project_id: parseInt(document.getElementById('invProject').value)||null,
    type: document.getElementById('invType').value,
    status: document.getElementById('invStatus').value,
    amount: parseFloat(document.getElementById('invAmount').value)||0,
    tax: parseFloat(document.getElementById('invTax').value)||0,
    issued_date: document.getElementById('invIssued').value,
    due_date: document.getElementById('invDue').value,
    services: document.getElementById('invServices').value.split(',').map(s=>s.trim()).filter(Boolean),
    notes: document.getElementById('invNotes').value.trim()
  };
}

async function submitAddInvoice() {
  const body = buildInvoiceBody();
  if (!body.client_id) return showToast('Client required','error');
  if (!body.amount) return showToast('Amount required','error');
  try { await API.post('/invoices', body); showToast('Invoice created!'); closeModal(); pages.invoices(); } catch(e) { showToast(e.message,'error'); }
}
async function editInvoice(id) {
  try { const inv = await API.get(`/invoices/${id}`); closeModal(); showAddInvoiceModal(inv); } catch(e) { showToast('Failed to load invoice','error'); }
}
async function submitEditInvoice(id) {
  const body = buildInvoiceBody();
  try { await API.put(`/invoices/${id}`, body); showToast('Invoice updated!'); closeModal(); pages.invoices(); } catch(e) { showToast(e.message,'error'); }
}
async function markInvoicePaid(id) {
  try {
    const inv = await API.get(`/invoices/${id}`);
    const body = { ...inv, status:'Paid', services: Array.isArray(inv.services)?inv.services:[] };
    await API.put(`/invoices/${id}`, body);
    showToast('Invoice marked as Paid! ✓'); closeModal(); pages.invoices();
  } catch(e) { showToast(e.message,'error'); }
}
async function deleteInvoice(id) {
  if (!confirm('Delete this invoice?')) return;
  try { await API.del(`/invoices/${id}`); showToast('Invoice deleted'); closeModal(); pages.invoices(); } catch(e) { showToast('Delete failed','error'); }
}

// ── REPORTS PAGE ──────────────────────────────────────────────
pages.reports = async function() {
  try {
    const data = await API.get('/reports/overview');
    const funnel = data.leadFunnel || [];
    const maxCount = Math.max(...funnel.map(f=>f.count), 1);
    const totalRevenue = (data.revenueByClient||[]).reduce((s,c)=>s+c.revenue,0);
    const stageColors={'New Lead':'#3b82f6','Contacted':'#06b6d4','Qualified':'#8b5cf6','Proposal Sent':'#f59e0b','Negotiation':'#f97316','Won':'#10b981','Lost':'#ef4444'};

    document.getElementById('pageContent').innerHTML = `
<div class="kpi-row" style="margin-bottom:18px;">
  <div class="kpi-card glass-card stagger-1"><div class="kpi-icon" style="background:rgba(59,130,246,.12);color:#3b82f6;"><i class="fa-solid fa-percent"></i></div><div class="kpi-body"><div class="kpi-label">Lead Conversion</div><div class="kpi-value">${data.conversionRate||0}%</div></div></div>
  <div class="kpi-card glass-card stagger-2"><div class="kpi-icon" style="background:rgba(16,185,129,.12);color:#10b981;"><i class="fa-solid fa-indian-rupee-sign"></i></div><div class="kpi-body"><div class="kpi-label">Total Revenue</div><div class="kpi-value">${formatCurrency(totalRevenue)}</div></div></div>
  <div class="kpi-card glass-card stagger-3"><div class="kpi-icon" style="background:rgba(139,92,246,.12);color:#8b5cf6;"><i class="fa-solid fa-users-gear"></i></div><div class="kpi-body"><div class="kpi-label">Team Members</div><div class="kpi-value">${(data.teamProductivity||[]).length}</div></div></div>
  <div class="kpi-card glass-card stagger-4"><div class="kpi-icon" style="background:rgba(245,158,11,.12);color:#f59e0b;"><i class="fa-solid fa-bullhorn"></i></div><div class="kpi-body"><div class="kpi-label">Active Campaigns</div><div class="kpi-value">${(data.campaignPerformance||[]).length}</div></div></div>
</div>

<div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-bottom:18px;">

  <!-- Lead Funnel -->
  <div class="glass-card">
    <div class="card-header"><h3 class="card-title"><i class="fa-solid fa-funnel"></i> Lead Funnel</h3></div>
    <div style="padding:8px 4px;">
      ${funnel.map(f=>{
        const pct = Math.round((f.count/maxCount)*100);
        return `<div style="display:flex;align-items:center;gap:10px;padding:7px 16px;">
          <div style="width:100px;font-size:11.5px;color:var(--text-muted);text-align:right;flex-shrink:0;">${f.status}</div>
          <div style="flex:1;height:18px;background:var(--gray-100);border-radius:4px;overflow:hidden;">
            <div style="height:100%;width:${pct}%;background:${stageColors[f.status]||'#3b82f6'};border-radius:4px;display:flex;align-items:center;justify-content:flex-end;padding-right:5px;font-size:9.5px;color:#fff;font-weight:700;transition:width .5s;">${f.count}</div>
          </div>
          <div style="width:70px;font-size:11px;text-align:right;color:var(--text-muted);">${formatCurrency(f.value)}</div>
        </div>`;
      }).join('')}
    </div>
  </div>

  <!-- Revenue by Client -->
  <div class="glass-card">
    <div class="card-header"><h3 class="card-title"><i class="fa-solid fa-building"></i> Revenue by Client</h3></div>
    ${(data.revenueByClient||[]).length ? (data.revenueByClient||[]).map((c,i)=>`
      <div class="table-row" style="display:flex;align-items:center;gap:10px;">
        <span style="font-size:10.5px;font-weight:700;color:var(--text-muted);width:16px;">${i+1}</span>
        ${avatar(c.name,'#3b82f6',28)}
        <div style="flex:1;font-size:13px;font-weight:500;">${escHtml(c.name)}</div>
        <div style="font-weight:700;color:#10b981;">${formatCurrency(c.revenue)}</div>
      </div>`).join('') : '<div class="empty-state" style="padding:30px;"><p>No revenue data yet</p></div>'}
  </div>
</div>

<div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;">

  <!-- Team Productivity -->
  <div class="glass-card">
    <div class="card-header"><h3 class="card-title"><i class="fa-solid fa-users-gear"></i> Team Productivity</h3></div>
    <div class="table-head" style="display:grid;grid-template-columns:1.4fr 1.2fr 70px 70px;">
      <span>Member</span><span>Role</span><span>Tasks</span><span>Hours</span>
    </div>
    ${(data.teamProductivity||[]).map(u=>`
      <div class="table-row" style="display:grid;grid-template-columns:1.4fr 1.2fr 70px 70px;align-items:center;font-size:13px;">
        <div style="display:flex;align-items:center;gap:8px;">${avatar(u.name,u.color,28)}<span style="font-weight:500;">${escHtml(u.name)}</span></div>
        <div style="color:var(--text-muted);font-size:11.5px;">${u.role||'—'}</div>
        <div style="font-weight:600;text-align:center;">${u.tasks_done||0}</div>
        <div style="font-weight:700;color:#3b82f6;text-align:center;">${Math.round(u.hours||0)}h</div>
      </div>`).join('') || '<div class="empty-state" style="padding:24px;"><p>No data</p></div>'}
  </div>

  <!-- Campaign Performance -->
  <div class="glass-card">
    <div class="card-header"><h3 class="card-title"><i class="fa-solid fa-chart-bar"></i> Campaign Performance</h3></div>
    ${(data.campaignPerformance||[]).length ? `
    <div class="table-head" style="display:grid;grid-template-columns:1.4fr 90px 70px 70px;">
      <span>Campaign</span><span>Platform</span><span>Conv.</span><span>ROAS</span>
    </div>
    ${(data.campaignPerformance||[]).map(c=>`
      <div class="table-row" style="display:grid;grid-template-columns:1.4fr 90px 70px 70px;align-items:center;font-size:13px;">
        <div style="font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(c.name)}</div>
        <div style="font-size:12px;"><i class="${getPlatformIcon(c.platform)}" style="margin-right:3px;"></i>${c.platform}</div>
        <div style="font-weight:600;color:#10b981;text-align:center;">${c.conversions||0}</div>
        <div style="font-weight:700;text-align:center;">${c.roas||0}x</div>
      </div>`).join('')}` : '<div class="empty-state" style="padding:30px;"><p>No campaign data yet</p></div>'}
  </div>
</div>`;
  } catch(e) { document.getElementById('pageContent').innerHTML=`<div class="empty-state"><i class="fa-solid fa-circle-exclamation"></i><p>${e.message}</p></div>`; }
};

// ── AUTOMATION PAGE ───────────────────────────────────────────
pages.automation = async function() {
  try {
    const automations = await API.get('/automations');
    const triggerLabels = { 'lead_created':'New Lead Created','lead_won':'Lead Won','task_overdue':'Task Overdue','invoice_overdue':'Invoice Overdue','project_completed':'Project Completed' };
    const actionLabels = { 'assign_lead':'Auto-Assign Lead','create_project':'Create Project','send_notification':'Send Notification','create_invoice':'Create Invoice','send_email':'Send Email' };
    const activeCount = automations.filter(a=>a.active).length;

    document.getElementById('pageContent').innerHTML = `
<div class="page-actions">
  <div>
    <h2 style="font-size:15px;font-weight:700;"><i class="fa-solid fa-bolt" style="color:#f59e0b;margin-right:7px;"></i>Automation Engine</h2>
    <p style="font-size:12px;color:var(--text-muted);margin-top:2px;">${activeCount} active · ${automations.length - activeCount} paused</p>
  </div>
  <button class="btn btn-primary" onclick="showAddAutomationModal()"><i class="fa-solid fa-plus"></i> New Automation</button>
</div>

<div class="glass-card">
  <div class="card-header">
    <h3 class="card-title">All Automations</h3>
    <span class="badge badge-success"><i class="fa-solid fa-circle-check" style="margin-right:4px;"></i>${activeCount} Active</span>
  </div>
  ${automations.map(a=>`
    <div class="table-row" style="display:flex;align-items:center;gap:14px;padding:16px;">
      <div style="width:42px;height:42px;border-radius:12px;background:${a.active?'rgba(59,130,246,.12)':'var(--gray-100)'};display:flex;align-items:center;justify-content:center;color:${a.active?'#3b82f6':'var(--text-muted)'};font-size:17px;flex-shrink:0;transition:all .3s;">
        <i class="fa-solid fa-bolt"></i>
      </div>
      <div style="flex:1;min-width:0;">
        <div style="font-weight:600;font-size:13.5px;">${escHtml(a.name)}</div>
        <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
          <span style="background:rgba(59,130,246,.08);color:#3b82f6;padding:1px 7px;border-radius:4px;font-size:11px;font-weight:500;">${triggerLabels[a.trigger_event]||a.trigger_event}</span>
          <i class="fa-solid fa-arrow-right" style="font-size:9px;margin:0 5px;"></i>
          <span style="background:rgba(16,185,129,.08);color:#10b981;padding:1px 7px;border-radius:4px;font-size:11px;font-weight:500;">${actionLabels[a.action]||a.action}</span>
        </div>
        <div style="font-size:11px;color:var(--text-muted);margin-top:3px;">${a.description||''} · <strong>${a.runs||0}</strong> runs</div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;flex-shrink:0;">
        <label class="toggle-switch">
          <input type="checkbox" ${a.active?'checked':''} onchange="toggleAutomation(${a.id},this.checked)">
          <span class="toggle-slider"></span>
        </label>
        <button class="icon-btn" style="color:#ef4444;" title="Delete" onclick="deleteAutomation(${a.id})"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>`).join('')}
  ${!automations.length?`<div class="empty-state"><i class="fa-solid fa-bolt"></i><p>No automations yet. Create your first one!</p></div>`:''}
</div>`;
  } catch(e) { document.getElementById('pageContent').innerHTML=`<div class="empty-state"><i class="fa-solid fa-circle-exclamation"></i><p>${e.message}</p></div>`; }
};

function showAddAutomationModal() {
  showModal('New Automation', `
    <div class="form-group"><label class="form-label">Name *</label><input class="form-control" id="autoName" placeholder="Auto-assign new leads" autofocus /></div>
    <div class="form-group"><label class="form-label">Description</label><input class="form-control" id="autoDesc" placeholder="Brief description of what this does" /></div>
    <div class="form-grid">
      <div class="form-group"><label class="form-label">Trigger Event *</label>
        <select class="form-control" id="autoTrigger">
          <option value="lead_created">New Lead Created</option>
          <option value="lead_won">Lead Won</option>
          <option value="task_overdue">Task Overdue</option>
          <option value="invoice_overdue">Invoice Overdue</option>
          <option value="project_completed">Project Completed</option>
        </select>
      </div>
      <div class="form-group"><label class="form-label">Action *</label>
        <select class="form-control" id="autoAction">
          <option value="assign_lead">Auto-Assign Lead</option>
          <option value="create_project">Create Project</option>
          <option value="send_notification">Send Notification</option>
          <option value="create_invoice">Create Invoice</option>
          <option value="send_email">Send Email</option>
        </select>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="submitAddAutomation()"><i class="fa-solid fa-bolt"></i> Create Automation</button>
    </div>`);
}

async function submitAddAutomation() {
  const body = { name: document.getElementById('autoName').value.trim(), description: document.getElementById('autoDesc').value.trim(), trigger_event: document.getElementById('autoTrigger').value, action: document.getElementById('autoAction').value, active: true };
  if (!body.name) return showToast('Name required','error');
  try { await API.post('/automations', body); showToast('Automation created!'); closeModal(); pages.automation(); } catch(e) { showToast(e.message,'error'); }
}

async function toggleAutomation(id, active) {
  try { await API.patch(`/automations/${id}/toggle`); showToast(active ? 'Automation enabled' : 'Automation disabled'); } catch(e) { showToast('Update failed','error'); }
}

async function deleteAutomation(id) {
  if (!confirm('Delete this automation?')) return;
  try { await API.del(`/automations/${id}`); showToast('Automation deleted'); pages.automation(); } catch(e) { showToast('Delete failed','error'); }
}

// ── AI ASSISTANT PAGE ─────────────────────────────────────────
pages.ai = async function() {
  document.getElementById('pageContent').innerHTML = `
<div class="glass-card" style="max-width:760px;margin:0 auto;overflow:hidden;">
  <div class="card-header" style="background:linear-gradient(135deg,rgba(99,102,241,.08),rgba(168,85,247,.06));">
    <div style="display:flex;align-items:center;gap:10px;">
      <div style="width:36px;height:36px;border-radius:10px;background:linear-gradient(135deg,#6366f1,#a855f7);display:flex;align-items:center;justify-content:center;color:#fff;font-size:15px;">
        <i class="fa-solid fa-sparkles"></i>
      </div>
      <div>
        <h3 class="card-title">AI Assistant</h3>
        <div style="font-size:11px;color:var(--text-muted);">Powered by your CRM data</div>
      </div>
    </div>
    <span class="badge badge-success"><i class="fa-solid fa-circle" style="font-size:7px;"></i> Online</span>
  </div>
  <div id="aiChat" style="min-height:320px;max-height:440px;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:12px;">
    <div class="ai-bubble ai-bot">
      <div class="ai-icon"><i class="fa-solid fa-sparkles"></i></div>
      <div class="ai-text">👋 Hi! I'm your Digital Paaji AI Assistant.<br><br>Ask me anything about your CRM data — leads, campaigns, projects, revenue, or team performance. Try asking:<br><em>"How many leads this month?"</em> or <em>"Show overdue invoices"</em></div>
    </div>
  </div>
  <div style="padding:12px 16px 6px;display:flex;gap:6px;flex-wrap:wrap;border-top:1px solid var(--glass-border-subtle);">
    ${['Leads this month','Active projects','Overdue invoices','Revenue summary','Team hours','Campaign stats','Client overview'].map(q=>`<button class="filter-chip" style="font-size:11px;padding:4px 10px;" onclick="sendAIQuery('${q}')">${q}</button>`).join('')}
  </div>
  <div style="padding:12px 16px 16px;display:flex;gap:8px;">
    <input class="form-control" id="aiInput" placeholder="Ask anything about your CRM data…" style="flex:1;" onkeydown="if(event.key==='Enter')sendAIQuery()" />
    <button class="btn btn-primary" onclick="sendAIQuery()"><i class="fa-solid fa-paper-plane"></i></button>
  </div>
</div>`;
};

async function sendAIQuery(query) {
  const input = document.getElementById('aiInput');
  const q = query || (input ? input.value.trim() : '');
  if (!q) return;
  if (input) input.value = '';
  const chat = document.getElementById('aiChat');
  if (!chat) return;
  chat.innerHTML += `<div class="ai-bubble ai-user"><div class="ai-text">${escHtml(q)}</div></div>`;
  chat.innerHTML += `<div class="ai-bubble ai-bot" id="aiTyping"><div class="ai-icon"><i class="fa-solid fa-sparkles"></i></div><div class="ai-text"><span class="typing-dots">Thinking…</span></div></div>`;
  chat.scrollTop = chat.scrollHeight;

  try {
    const lower = q.toLowerCase();
    let answer = '';

    if (lower.includes('lead')) {
      const [leads, stats] = await Promise.all([API.get('/leads'), API.get('/dashboard/stats')]);
      const won = leads.filter(l=>l.status==='Won').length;
      const rate = leads.length > 0 ? ((won/leads.length)*100).toFixed(1) : 0;
      answer = `📊 <strong>Lead Summary</strong><br>• Total Leads: <strong>${leads.length}</strong><br>• This Month: <strong>${stats.leadsThisMonth}</strong><br>• Converted (Won): <strong>${won}</strong> (${rate}% rate)<br>• Latest: ${leads[0]?.name||'—'} from ${leads[0]?.company||'—'}`;
    } else if (lower.includes('invoice') || lower.includes('overdue')) {
      const [inv, overdue] = await Promise.all([API.get('/invoices/stats/summary'), API.get('/invoices?status=Overdue')]);
      answer = `💰 <strong>Invoice Summary</strong><br>• Total Billed: <strong>${formatCurrency(inv.total)}</strong><br>• Paid: <strong style="color:#10b981;">${formatCurrency(inv.paid)}</strong><br>• Pending: <strong style="color:#f59e0b;">${formatCurrency(inv.pending)}</strong><br>• Overdue: <strong style="color:#ef4444;">${formatCurrency(inv.overdue)}</strong> (${overdue.length} invoices)`;
    } else if (lower.includes('project')) {
      const projects = await API.get('/projects');
      answer = `📁 <strong>Project Summary</strong><br>• Total: <strong>${projects.length}</strong><br>• In Progress: <strong>${projects.filter(p=>p.status==='In Progress').length}</strong><br>• Completed: <strong style="color:#10b981;">${projects.filter(p=>p.status==='Completed').length}</strong><br>• Planning: ${projects.filter(p=>p.status==='Planning').length}<br>• On Hold: ${projects.filter(p=>p.status==='On Hold').length}`;
    } else if (lower.includes('revenue') || lower.includes('money') || lower.includes('rupee')) {
      const [stats, inv] = await Promise.all([API.get('/dashboard/stats'), API.get('/invoices/stats/summary')]);
      answer = `💵 <strong>Revenue Summary</strong><br>• This Month: <strong>${formatCurrency(stats.revenue)}</strong><br>• Total Collected: <strong style="color:#10b981;">${formatCurrency(inv.paid)}</strong><br>• Pending Collection: <strong style="color:#f59e0b;">${formatCurrency(inv.pending)}</strong><br>• Overdue: <strong style="color:#ef4444;">${formatCurrency(inv.overdue)}</strong>`;
    } else if (lower.includes('team') || lower.includes('hour') || lower.includes('workload')) {
      const workload = await API.get('/dashboard/team-workload');
      const totalH = workload.reduce((s,u)=>s+(u.hours||0),0);
      answer = `👥 <strong>Team Summary</strong><br>${workload.map(u=>`• ${u.name}: <strong>${Math.round(u.hours||0)}h</strong> (${u.tasks} tasks open)`).join('<br>')}<br><br>📊 Total this month: <strong>${Math.round(totalH)}h</strong>`;
    } else if (lower.includes('campaign')) {
      const cams = await API.get('/campaigns');
      const active = cams.filter(c=>c.status==='Active');
      answer = `📣 <strong>Campaign Summary</strong><br>• Total Campaigns: <strong>${cams.length}</strong><br>• Active: <strong style="color:#10b981;">${active.length}</strong><br>• Total Impressions: <strong>${formatNumber(cams.reduce((s,c)=>s+(c.impressions||0),0))}</strong><br>• Total Conversions: <strong>${cams.reduce((s,c)=>s+(c.conversions||0),0)}</strong>`;
    } else if (lower.includes('client')) {
      const clients = await API.get('/clients');
      const active = clients.filter(c=>c.status==='Active');
      answer = `🏢 <strong>Client Summary</strong><br>• Total Clients: <strong>${clients.length}</strong><br>• Active: <strong style="color:#10b981;">${active.length}</strong><br>• Monthly Recurring: <strong>${formatCurrency(active.reduce((s,c)=>s+(c.monthly_value||0),0))}</strong>`;
    } else {
      const stats = await API.get('/dashboard/stats');
      answer = `📊 <strong>CRM Overview</strong><br>• Leads This Month: <strong>${stats.leadsThisMonth}</strong><br>• Converted: <strong>${stats.leadsConverted}</strong><br>• Active Projects: <strong>${stats.activeProjects}</strong><br>• Revenue: <strong>${formatCurrency(stats.revenue)}</strong><br>• Team Hours: <strong>${Math.round(stats.teamHoursBilled||0)}h</strong><br><br>💡 Ask me about leads, projects, invoices, campaigns, revenue, or team hours!`;
    }

    const typingEl = document.getElementById('aiTyping');
    if (typingEl) typingEl.outerHTML = `<div class="ai-bubble ai-bot"><div class="ai-icon"><i class="fa-solid fa-sparkles"></i></div><div class="ai-text">${answer}</div></div>`;
    chat.scrollTop = chat.scrollHeight;
  } catch(e) {
    const typingEl = document.getElementById('aiTyping');
    if (typingEl) typingEl.outerHTML = `<div class="ai-bubble ai-bot"><div class="ai-icon"><i class="fa-solid fa-sparkles"></i></div><div class="ai-text">Sorry, I couldn't fetch that data right now. Please try again.</div></div>`;
  }
}

// ── SETTINGS PAGE ─────────────────────────────────────────────
pages.settings = async function(tab='users') {
  try {
    const users = await API.get('/settings/users');
    const roles = ['Super Admin','Admin','Relationship Manager','Project Manager','Designer','Ads Specialist','Content Manager','Finance','Client','Freelancer'];

    document.getElementById('pageContent').innerHTML = `
<div class="tab-bar" style="margin-bottom:20px;">
  <button class="tab-btn${tab==='users'?' active':''}" onclick="pages.settings('users')"><i class="fa-solid fa-users" style="margin-right:5px;"></i>Users & Roles</button>
  <button class="tab-btn${tab==='general'?' active':''}" onclick="pages.settings('general')"><i class="fa-solid fa-gear" style="margin-right:5px;"></i>General</button>
  <button class="tab-btn${tab==='integrations'?' active':''}" onclick="pages.settings('integrations')"><i class="fa-solid fa-plug" style="margin-right:5px;"></i>Integrations</button>
</div>

${tab==='users' ? `
<div class="page-actions" style="margin-bottom:16px;">
  <h3 style="font-size:14px;font-weight:700;">Team Members <span class="badge badge-secondary" style="margin-left:8px;">${users.length}</span></h3>
  <button class="btn btn-primary" onclick="showAddUserModal()"><i class="fa-solid fa-plus"></i> Add Member</button>
</div>
<div class="glass-card">
  <div class="table-head" style="display:grid;grid-template-columns:1fr 1.5fr 1.5fr 100px 80px 80px;">
    <span>Member</span><span>Email</span><span>Role</span><span>Status</span><span>Joined</span><span>Actions</span>
  </div>
  ${users.map(u=>`
    <div class="table-row" style="display:grid;grid-template-columns:1fr 1.5fr 1.5fr 100px 80px 80px;align-items:center;">
      <div style="display:flex;align-items:center;gap:9px;">${avatar(u.name,u.color,32)}<span style="font-weight:600;font-size:13px;">${escHtml(u.name)}</span></div>
      <div style="font-size:12.5px;color:var(--text-muted);">${u.email||'—'}</div>
      <div><span class="badge badge-info" style="font-size:10.5px;">${u.role||'—'}</span></div>
      <div><span class="${u.active!==false?'badge badge-success':'badge badge-secondary'}">${u.active!==false?'Active':'Inactive'}</span></div>
      <div style="font-size:11.5px;color:var(--text-muted);">${fmtDate(u.created_at)}</div>
      <div style="display:flex;gap:5px;">
        <button class="icon-btn" title="Edit" onclick='showEditUserModal(${JSON.stringify(u).replace(/'/g,"\\'")})'><i class="fa-solid fa-pen"></i></button>
        <button class="icon-btn" title="Delete" style="color:#ef4444;" onclick="deleteUser(${u.id})"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>`).join('')}
</div>` : tab==='general' ? `
<div class="glass-card">
  <div class="card-header"><h3 class="card-title"><i class="fa-solid fa-gear"></i> General Settings</h3></div>
  <div class="card-body" style="display:flex;flex-direction:column;gap:14px;max-width:480px;">
    <div class="form-group"><label class="form-label">Agency Name</label><input class="form-control" id="settName" value="Digital Paaji" /></div>
    <div class="form-group"><label class="form-label">Email</label><input class="form-control" id="settEmail" type="email" value="hello@digitalpaaji.com" /></div>
    <div class="form-group"><label class="form-label">Invoice Prefix</label><input class="form-control" id="settPrefix" value="INV-" style="max-width:180px;" /></div>
    <div class="form-group"><label class="form-label">Currency</label>
      <select class="form-control" style="max-width:180px;">
        <option selected>INR (₹)</option><option>USD ($)</option><option>EUR (€)</option>
      </select>
    </div>
    <div class="form-group"><label class="form-label">Timezone</label>
      <select class="form-control" style="max-width:240px;">
        <option selected>Asia/Kolkata (IST +5:30)</option><option>UTC</option><option>America/New_York</option>
      </select>
    </div>
    <button class="btn btn-primary" style="max-width:160px;" onclick="showToast('Settings saved! ✓')"><i class="fa-solid fa-save"></i> Save Settings</button>
  </div>
</div>` : `
<div class="glass-card">
  <div class="card-header"><h3 class="card-title"><i class="fa-solid fa-plug"></i> Integrations</h3></div>
  <div class="card-body" style="display:flex;flex-direction:column;gap:0;">
    ${[
      {name:'WhatsApp Business',icon:'fa-brands fa-whatsapp',color:'#25d366',desc:'Send automated messages to leads and clients'},
      {name:'Google Workspace',icon:'fa-brands fa-google',color:'#4285f4',desc:'Sync calendar events and documents'},
      {name:'Slack',icon:'fa-brands fa-slack',color:'#4a154b',desc:'Get CRM notifications in your team channels'},
      {name:'Razorpay',icon:'fa-solid fa-credit-card',color:'#528ff5',desc:'Accept payments and sync invoices'},
      {name:'Mailchimp',icon:'fa-solid fa-envelope',color:'#ffe01b',desc:'Email marketing campaigns for leads'},
      {name:'Google Analytics',icon:'fa-brands fa-google',color:'#e8710a',desc:'Track campaign performance and conversions'}
    ].map(int=>`
      <div class="table-row" style="display:flex;align-items:center;gap:14px;">
        <div style="width:40px;height:40px;border-radius:10px;background:${int.color}1a;display:flex;align-items:center;justify-content:center;color:${int.color};font-size:18px;flex-shrink:0;"><i class="${int.icon}"></i></div>
        <div style="flex:1;">
          <div style="font-weight:600;font-size:13.5px;">${int.name}</div>
          <div style="font-size:11.5px;color:var(--text-muted);">${int.desc}</div>
        </div>
        <button class="btn btn-secondary btn-sm" onclick="showToast('${int.name} integration coming soon!','info')">Connect</button>
      </div>`).join('')}
  </div>
</div>`}`;
  } catch(e) { document.getElementById('pageContent').innerHTML=`<div class="empty-state"><i class="fa-solid fa-circle-exclamation"></i><p>${e.message}</p></div>`; }
};

function showAddUserModal(data={}) {
  if (!data) data = {};
  const isEdit = !!data.id;
  const roles = ['Super Admin','Admin','Relationship Manager','Project Manager','Designer','Ads Specialist','Content Manager','Finance','Client','Freelancer'];
  showModal(isEdit?`Edit ${escHtml(data.name)}`:'Add Team Member', `
    <div class="form-grid">
      <div class="form-group"><label class="form-label">Full Name *</label><input class="form-control" id="uName" value="${escAttr(data.name||'')}" placeholder="Simran Kaur" autofocus /></div>
      <div class="form-group"><label class="form-label">Email *</label><input class="form-control" id="uEmail" type="email" value="${escAttr(data.email||'')}" /></div>
      <div class="form-group"><label class="form-label">Role</label>
        <select class="form-control" id="uRole">
          ${roles.map(r=>`<option${r===data.role?' selected':''}>${r}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Avatar Color</label>
        <div style="display:flex;align-items:center;gap:10px;">
          <input class="form-control" id="uColor" type="color" value="${data.color||'#3b82f6'}" style="width:60px;padding:4px;" />
          <span style="font-size:12px;color:var(--text-muted);">Pick a color for the avatar</span>
        </div>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="${isEdit?`submitEditUser(${data.id})`:'submitAddUser()'}">${isEdit?'Update Member':'Add Member'}</button>
    </div>`);
}

function showEditUserModal(data) {
  if (typeof data === 'string') { try { data = JSON.parse(data); } catch(e) {} }
  showAddUserModal(data);
}

function buildUserBody() {
  return {
    name: document.getElementById('uName').value.trim(),
    email: document.getElementById('uEmail').value.trim(),
    role: document.getElementById('uRole').value,
    color: document.getElementById('uColor').value
  };
}

async function submitAddUser() {
  const body = buildUserBody();
  if (!body.name || !body.email) return showToast('Name and email required','error');
  try { await API.post('/settings/users', body); showToast('Team member added!'); closeModal(); pages.settings('users'); await loadBaseState(); } catch(e) { showToast(e.message,'error'); }
}

async function submitEditUser(id) {
  const body = { ...buildUserBody(), active: true };
  if (!body.name || !body.email) return showToast('Name and email required','error');
  try { await API.put(`/settings/users/${id}`, body); showToast('Member updated!'); closeModal(); pages.settings('users'); await loadBaseState(); } catch(e) { showToast(e.message,'error'); }
}

async function deleteUser(id) {
  if (!confirm('Remove this team member?')) return;
  try { await API.del(`/settings/users/${id}`); showToast('Member removed'); pages.settings('users'); await loadBaseState(); } catch(e) { showToast('Delete failed','error'); }
}

// ── SECURITY HELPERS ─────────────────────────────────────────
function escHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}
function escAttr(str) {
  if (str === null || str === undefined) return '';
  return String(str).replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

// ── INITIALIZATION ────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', async () => {
  // Navigation click handlers
  document.querySelectorAll('.nav-item[data-page]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      navigate(link.dataset.page);
    });
  });

  // Sidebar collapse toggle
  const toggle = document.getElementById('sidebarToggle');
  const sidebar = document.getElementById('sidebar');
  const main = document.getElementById('mainContent');
  if (toggle && sidebar) {
    toggle.addEventListener('click', () => {
      sidebar.classList.toggle('collapsed');
      if (main) main.style.marginLeft = sidebar.classList.contains('collapsed') ? 'var(--sidebar-collapsed)' : 'var(--sidebar-width)';
    });
  }

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      document.getElementById('globalSearch')?.focus();
    }
    if (e.key === 'Escape') closeModal();
  });

  // Global search
  const globalSearch = document.getElementById('globalSearch');
  if (globalSearch) {
    let searchDebounce;
    globalSearch.addEventListener('input', e => {
      const q = e.target.value.trim();
      clearTimeout(searchDebounce);
      if (q.length < 2) return;
      searchDebounce = setTimeout(()=>{
        if (STATE.currentPage === 'leads') searchLeads(q, 'All');
      }, 300);
    });
  }

  // Load base state
  await loadBaseState();

  // Update nav badges
  try {
    const stats = await API.get('/dashboard/stats');
    const nbLeads = document.getElementById('nb-leads');
    const nbInv = document.getElementById('nb-invoices');
    if (nbLeads) nbLeads.textContent = stats.leadsThisMonth || '0';
    if (nbInv) {
      if (stats.overdueInvoices > 0) {
        nbInv.textContent = stats.overdueInvoices;
        nbInv.style.display = '';
      } else {
        nbInv.style.display = 'none';
      }
    }
  } catch(e) {}

  // Navigate to dashboard
  navigate('dashboard');
});
