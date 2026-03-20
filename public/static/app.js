/* ============================================================
   DIGITAL PAAJI CRM — Full API-driven Frontend
   ============================================================ */

// ── API LAYER ──────────────────────────────────────────────
const API = {
  async get(path) {
    const r = await fetch('/api' + path);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return r.json();
  },
  async post(path, body) {
    const r = await fetch('/api' + path, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body) });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return r.json();
  },
  async put(path, body) {
    const r = await fetch('/api' + path, { method:'PUT', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body) });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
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
  return new Date(d).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' });
}
function initials(name) {
  if (!name) return '??';
  return name.split(' ').map(w=>w[0]).join('').substring(0,2).toUpperCase();
}
function getStatusBadge(s) {
  const map = {
    'Active':'badge-success','Won':'badge-success','Paid':'badge-success','Done':'badge-success','Completed':'badge-success','Approved':'badge-success',
    'In Progress':'badge-info','Contacted':'badge-info','Review':'badge-info',
    'Pending':'badge-warning','New Lead':'badge-warning','Planning':'badge-warning','Qualified':'badge-warning','Proposal Sent':'badge-warning','Draft':'badge-warning','Scheduled':'badge-warning',
    'Overdue':'badge-danger','Lost':'badge-danger','Cancelled':'badge-danger','On Hold':'badge-danger','Paused':'badge-danger',
    'Negotiation':'badge-purple'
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
function avatar(name, color) {
  const bg = color || '#3b82f6';
  return `<div class="user-avatar" style="background:${bg};width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-size:11px;font-weight:700;flex-shrink:0;">${initials(name)}</div>`;
}
function showLoading() {
  document.getElementById('pageContent').innerHTML = `<div class="loading-state"><div class="spinner"></div><p>Loading...</p></div>`;
}
function showToast(msg, type='success') {
  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  t.innerHTML = `<i class="fa-solid fa-${type==='success'?'circle-check':type==='error'?'circle-xmark':'circle-info'}"></i> ${msg}`;
  document.body.appendChild(t);
  setTimeout(()=>t.classList.add('show'),10);
  setTimeout(()=>{ t.classList.remove('show'); setTimeout(()=>t.remove(),300); }, 3000);
}

// ── MODAL ────────────────────────────────────────────────────
function showModal(title, body, width='560px') {
  document.querySelectorAll('.modal-overlay').forEach(m=>m.remove());
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal-card" style="max-width:${width};width:100%;">
      <div class="modal-header">
        <h3 class="modal-title">${title}</h3>
        <button class="icon-btn" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <div class="modal-body">${body}</div>
    </div>`;
  overlay.addEventListener('click', e => { if(e.target===overlay) closeModal(); });
  document.body.appendChild(overlay);
  setTimeout(()=>overlay.classList.add('show'),10);
}
function closeModal() {
  document.querySelectorAll('.modal-overlay').forEach(m=>{ m.classList.remove('show'); setTimeout(()=>m.remove(),300); });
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
  if (pages[page]) pages[page](); else document.getElementById('pageContent').innerHTML = `<div class="empty-state"><i class="fa-solid fa-construction"></i><p>Coming soon</p></div>`;
}

// ── DASHBOARD ────────────────────────────────────────────────
pages.dashboard = async function() {
  try {
    const [stats, activity, workload] = await Promise.all([
      API.get('/dashboard/stats'),
      API.get('/dashboard/activity?limit=8'),
      API.get('/dashboard/team-workload')
    ]);
    const convRate = stats.leadsThisMonth > 0 ? ((stats.leadsConverted/stats.leadsThisMonth)*100).toFixed(1) : '0';
    document.getElementById('pageContent').innerHTML = `
<div class="dashboard-grid">

  <!-- ROW 1: KPI CARDS -->
  <div class="kpi-row">
    <div class="kpi-card glass-card">
      <div class="kpi-icon" style="background:rgba(59,130,246,.15);color:#3b82f6;"><i class="fa-solid fa-funnel"></i></div>
      <div class="kpi-body"><div class="kpi-label">Leads This Month</div><div class="kpi-value">${stats.leadsThisMonth}</div></div>
    </div>
    <div class="kpi-card glass-card">
      <div class="kpi-icon" style="background:rgba(16,185,129,.15);color:#10b981;"><i class="fa-solid fa-trophy"></i></div>
      <div class="kpi-body"><div class="kpi-label">Converted</div><div class="kpi-value">${stats.leadsConverted} <span class="kpi-sub">${convRate}%</span></div></div>
    </div>
    <div class="kpi-card glass-card">
      <div class="kpi-icon" style="background:rgba(245,158,11,.15);color:#f59e0b;"><i class="fa-solid fa-folder-open"></i></div>
      <div class="kpi-body"><div class="kpi-label">Active Projects</div><div class="kpi-value">${stats.activeProjects}</div></div>
    </div>
    <div class="kpi-card glass-card">
      <div class="kpi-icon" style="background:rgba(239,68,68,.15);color:#ef4444;"><i class="fa-solid fa-triangle-exclamation"></i></div>
      <div class="kpi-body"><div class="kpi-label">Overdue Tasks</div><div class="kpi-value">${stats.pendingApprovals}</div></div>
    </div>
    <div class="kpi-card glass-card">
      <div class="kpi-icon" style="background:rgba(139,92,246,.15);color:#8b5cf6;"><i class="fa-solid fa-indian-rupee-sign"></i></div>
      <div class="kpi-body"><div class="kpi-label">Revenue (Month)</div><div class="kpi-value">${formatCurrency(stats.revenue)}</div></div>
    </div>
    <div class="kpi-card glass-card">
      <div class="kpi-icon" style="background:rgba(236,72,153,.15);color:#ec4899;"><i class="fa-solid fa-clock"></i></div>
      <div class="kpi-body"><div class="kpi-label">Hours Billed</div><div class="kpi-value">${Math.round(stats.teamHoursBilled||0)}h</div></div>
    </div>
  </div>

  <!-- ROW 2: Activity + Workload -->
  <div class="dash-row-2">
    <div class="glass-card" style="flex:1.4;">
      <div class="card-header"><h3 class="card-title"><i class="fa-solid fa-bolt"></i> Recent Activity</h3></div>
      <div class="activity-list">
        ${activity.length ? activity.map(a=>`
          <div class="activity-item">
            <div class="activity-dot" style="background:#3b82f6;"></div>
            <div class="activity-body">
              <p class="activity-text">${a.description}</p>
              <span class="activity-time">${timeAgo(a.created_at)}</span>
            </div>
          </div>`).join('') : '<p class="text-muted" style="padding:16px;">No activity yet</p>'}
      </div>
    </div>
    <div class="glass-card" style="flex:1;">
      <div class="card-header"><h3 class="card-title"><i class="fa-solid fa-users"></i> Team Workload</h3></div>
      <div class="workload-list">
        ${workload.map(u=>`
          <div class="workload-item">
            ${avatar(u.name, u.color)}
            <div class="workload-body">
              <div class="workload-name">${u.name}</div>
              <div class="workload-bar-wrap"><div class="workload-bar" style="width:${Math.min(100,(u.hours/40)*100)}%;background:${u.color||'#3b82f6'};"></div></div>
              <div class="workload-meta">${u.tasks} tasks · ${Math.round(u.hours||0)}h</div>
            </div>
          </div>`).join('')}
      </div>
    </div>
  </div>

  <!-- ROW 3: Quick Actions -->
  <div class="glass-card">
    <div class="card-header"><h3 class="card-title"><i class="fa-solid fa-rocket"></i> Quick Actions</h3></div>
    <div style="display:flex;gap:12px;flex-wrap:wrap;padding:4px 0 8px;">
      <button class="btn btn-primary" onclick="navigate('leads');setTimeout(showAddLeadModal,400)"><i class="fa-solid fa-plus"></i> New Lead</button>
      <button class="btn btn-primary" onclick="navigate('projects');setTimeout(showAddProjectModal,400)"><i class="fa-solid fa-folder-plus"></i> New Project</button>
      <button class="btn btn-primary" onclick="navigate('invoices');setTimeout(showAddInvoiceModal,400)"><i class="fa-solid fa-file-invoice"></i> New Invoice</button>
      <button class="btn btn-secondary" onclick="navigate('reports')"><i class="fa-solid fa-chart-bar"></i> View Reports</button>
      <button class="btn btn-secondary" onclick="navigate('campaigns')"><i class="fa-solid fa-bullhorn"></i> Campaigns</button>
    </div>
  </div>

</div>`;
  } catch(e) { console.error(e); document.getElementById('pageContent').innerHTML = `<div class="empty-state"><i class="fa-solid fa-circle-exclamation"></i><p>Failed to load dashboard. ${e.message}</p></div>`; }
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
    document.getElementById('pageContent').innerHTML = `
<div class="page-actions">
  <div class="filter-chips">
    ${['All',...stages].map(s=>`<button class="filter-chip${filter===s?' active':''}" onclick="pages.leads('${s}')">${s}</button>`).join('')}
  </div>
  <button class="btn btn-primary" onclick="showAddLeadModal()"><i class="fa-solid fa-plus"></i> Add Lead</button>
</div>

<!-- Pipeline Summary -->
<div class="pipeline-bar glass-card" style="margin-bottom:20px;">
  <div class="pipeline-track">
    ${stages.map(s=>{
      const item = pipeline.find(p=>p.status===s)||{count:0,value:0};
      const pct = total>0?(item.count/total*100).toFixed(0):0;
      const colors={'New Lead':'#3b82f6','Contacted':'#06b6d4','Qualified':'#8b5cf6','Proposal Sent':'#f59e0b','Negotiation':'#f97316','Won':'#10b981','Lost':'#ef4444'};
      return `<div class="pipeline-stage" style="flex:${Math.max(1,item.count)};">
        <div class="pipeline-fill" style="background:${colors[s]||'#3b82f6'};"></div>
        <div class="pipeline-label">${s}</div>
        <div class="pipeline-count">${item.count}</div>
      </div>`;
    }).join('')}
  </div>
</div>

<!-- Leads Table -->
<div class="glass-card">
  <div class="card-header">
    <h3 class="card-title"><i class="fa-solid fa-funnel"></i> ${filter==='All'?'All Leads':filter} <span class="badge badge-secondary" style="margin-left:8px;">${leads.length}</span></h3>
    <div class="search-bar" style="width:240px;">
      <i class="fa-solid fa-search"></i>
      <input type="text" id="leadSearch" placeholder="Search leads..." oninput="searchLeads(this.value,'${filter}')" />
    </div>
  </div>
  <div class="table-wrap">
    <div class="table-head" style="display:grid;grid-template-columns:1.8fr 1.4fr 1fr 120px 100px 120px 90px;padding:10px 16px;font-size:11px;color:var(--text-muted);font-weight:600;text-transform:uppercase;letter-spacing:.06em;">
      <span>Lead</span><span>Company / Service</span><span>Budget</span><span>Source</span><span>Status</span><span>Date</span><span>Actions</span>
    </div>
    <div id="leadsTableBody">
      ${renderLeadsRows(leads)}
    </div>
  </div>
</div>`;
  } catch(e) { document.getElementById('pageContent').innerHTML = `<div class="empty-state"><i class="fa-solid fa-circle-exclamation"></i><p>${e.message}</p></div>`; }
};

function renderLeadsRows(leads) {
  if (!leads.length) return `<div class="empty-state"><i class="fa-solid fa-funnel"></i><p>No leads found</p></div>`;
  return leads.map(l=>`
    <div class="table-row" style="display:grid;grid-template-columns:1.8fr 1.4fr 1fr 120px 100px 120px 90px;padding:14px 16px;border-bottom:1px solid var(--glass-border-subtle);align-items:center;cursor:pointer;" onclick="showLeadDetail(${l.id})">
      <div style="display:flex;align-items:center;gap:10px;">
        ${avatar(l.name,'#3b82f6')}
        <div><div style="font-weight:600;font-size:13px;">${l.name}</div><div style="font-size:11px;color:var(--text-muted);">${l.email||'—'}</div></div>
      </div>
      <div><div style="font-weight:500;font-size:13px;">${l.company||'—'}</div><div style="font-size:11px;color:var(--text-muted);">${l.service||'—'}</div></div>
      <div style="font-weight:600;color:#3b82f6;">${formatCurrency(l.budget)}</div>
      <div><span class="badge badge-secondary" style="font-size:10px;">${l.source||'—'}</span></div>
      <div><span class="${getStatusBadge(l.status)}">${l.status}</span></div>
      <div style="font-size:12px;color:var(--text-muted);">${fmtDate(l.created_at)}</div>
      <div onclick="event.stopPropagation()" style="display:flex;gap:6px;">
        <button class="icon-btn" title="Edit" onclick="editLead(${l.id})"><i class="fa-solid fa-pen"></i></button>
        <button class="icon-btn" title="Delete" style="color:#ef4444;" onclick="deleteLead(${l.id})"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>`).join('');
}

async function searchLeads(q, filter) {
  const leads = await API.get(`/leads?search=${encodeURIComponent(q)}${filter&&filter!=='All'?'&status='+encodeURIComponent(filter):''}`);
  document.getElementById('leadsTableBody').innerHTML = renderLeadsRows(leads);
}

function showAddLeadModal(data={}) {
  const isEdit = !!data.id;
  const clients = STATE.clients;
  const users = STATE.users;
  showModal(isEdit?'Edit Lead':'Add New Lead', `
    <div class="form-grid">
      <div class="form-group"><label class="form-label">Full Name *</label><input class="form-control" id="lName" value="${data.name||''}" placeholder="Arjun Mehta" /></div>
      <div class="form-group"><label class="form-label">Company</label><input class="form-control" id="lCompany" value="${data.company||''}" placeholder="ZestBrand Pvt Ltd" /></div>
      <div class="form-group"><label class="form-label">Email</label><input class="form-control" id="lEmail" type="email" value="${data.email||''}" /></div>
      <div class="form-group"><label class="form-label">Phone</label><input class="form-control" id="lPhone" value="${data.phone||''}" /></div>
      <div class="form-group"><label class="form-label">Service Interested</label><input class="form-control" id="lService" value="${data.service||''}" placeholder="Social Media, Website..." /></div>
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
          ${users.map(u=>`<option value="${u.id}"${u.id===data.assigned_to?' selected':''}>${u.name}</option>`).join('')}
        </select>
      </div>
    </div>
    <div class="form-group"><label class="form-label">Notes</label><textarea class="form-control" id="lNotes" rows="3">${data.notes||''}</textarea></div>
    <div class="modal-footer">
      <button class="btn btn-primary" onclick="${isEdit?`submitEditLead(${data.id})`:'submitAddLead()'}">${isEdit?'Update Lead':'Add Lead'}</button>
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
    </div>`);
}

async function submitAddLead() {
  const body = { name:document.getElementById('lName').value.trim(), company:document.getElementById('lCompany').value.trim(), email:document.getElementById('lEmail').value.trim(), phone:document.getElementById('lPhone').value.trim(), service:document.getElementById('lService').value.trim(), source:document.getElementById('lSource').value, budget:parseFloat(document.getElementById('lBudget').value)||0, status:document.getElementById('lStatus').value, notes:document.getElementById('lNotes').value.trim(), assigned_to:parseInt(document.getElementById('lAssigned').value)||1 };
  if (!body.name) return showToast('Name is required','error');
  try { await API.post('/leads', body); showToast('Lead added!'); closeModal(); pages.leads(); } catch(e) { showToast('Error: '+e.message,'error'); }
}

async function editLead(id) {
  const lead = await API.get(`/leads/${id}`);
  showAddLeadModal(lead);
}

async function submitEditLead(id) {
  const body = { name:document.getElementById('lName').value.trim(), company:document.getElementById('lCompany').value.trim(), email:document.getElementById('lEmail').value.trim(), phone:document.getElementById('lPhone').value.trim(), service:document.getElementById('lService').value.trim(), source:document.getElementById('lSource').value, budget:parseFloat(document.getElementById('lBudget').value)||0, status:document.getElementById('lStatus').value, notes:document.getElementById('lNotes').value.trim(), assigned_to:parseInt(document.getElementById('lAssigned').value)||1 };
  if (!body.name) return showToast('Name is required','error');
  try { await API.put(`/leads/${id}`, body); showToast('Lead updated!'); closeModal(); pages.leads(); } catch(e) { showToast('Error','error'); }
}

async function deleteLead(id) {
  if (!confirm('Delete this lead?')) return;
  await API.del(`/leads/${id}`); showToast('Lead deleted'); pages.leads();
}

async function showLeadDetail(id) {
  const lead = await API.get(`/leads/${id}`);
  showModal(`Lead: ${lead.name}`, `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px;">
      <div><div class="form-label">Company</div><div style="font-weight:600;">${lead.company||'—'}</div></div>
      <div><div class="form-label">Status</div><span class="${getStatusBadge(lead.status)}">${lead.status}</span></div>
      <div><div class="form-label">Email</div><div>${lead.email||'—'}</div></div>
      <div><div class="form-label">Phone</div><div>${lead.phone||'—'}</div></div>
      <div><div class="form-label">Service</div><div>${lead.service||'—'}</div></div>
      <div><div class="form-label">Budget</div><div style="font-weight:600;color:#3b82f6;">${formatCurrency(lead.budget)}</div></div>
      <div><div class="form-label">Source</div><div>${lead.source||'—'}</div></div>
      <div><div class="form-label">Assigned</div><div>${lead.assigned_name||'—'}</div></div>
    </div>
    ${lead.notes?`<div class="form-group"><div class="form-label">Notes</div><p style="color:var(--text-muted);font-size:13px;">${lead.notes}</p></div>`:''}
    <hr style="border-color:var(--glass-border-subtle);margin:16px 0;">
    <div class="form-label">Add Note</div>
    <textarea class="form-control" id="leadNoteInput" rows="2" placeholder="Add a note..."></textarea>
    <div class="modal-footer" style="margin-top:12px;">
      <button class="btn btn-primary" onclick="editLead(${id})"><i class="fa-solid fa-pen"></i> Edit</button>
      <button class="btn btn-secondary" onclick="submitLeadNote(${id})"><i class="fa-solid fa-note-sticky"></i> Add Note</button>
      <button class="btn" style="background:rgba(239,68,68,.1);color:#ef4444;" onclick="deleteLead(${id})"><i class="fa-solid fa-trash"></i> Delete</button>
    </div>
    ${(lead.lead_notes&&lead.lead_notes.length)?`<div style="margin-top:12px;"><div class="form-label">Notes History</div>${lead.lead_notes.map(n=>`<div class="activity-item"><div class="activity-dot"></div><div class="activity-body"><p class="activity-text">${n.body}</p><span class="activity-time">${n.author||'Team'} &bull; ${timeAgo(n.created_at)}</span></div></div>`).join('')}</div>`:''}
  `, '680px');
}

async function submitLeadNote(leadId) {
  const body = document.getElementById('leadNoteInput').value.trim();
  if (!body) return showToast('Note is empty','error');
  await API.post(`/leads/${leadId}/notes`, { body, user_id:1 });
  showToast('Note added!'); showLeadDetail(leadId);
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
  } catch(e) { document.getElementById('pageContent').innerHTML=`<div class="empty-state"><p>${e.message}</p></div>`; }
};

function renderClientCard(c) {
  const services = Array.isArray(c.services) ? c.services : [];
  return `<div class="glass-card client-card" onclick="showClientDetail(${c.id})" style="cursor:pointer;">
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
      <div class="user-avatar" style="width:44px;height:44px;font-size:14px;background:#3b82f6;">${c.avatar||initials(c.name)}</div>
      <div><div style="font-weight:700;font-size:15px;">${c.name}</div><div style="font-size:12px;color:var(--text-muted);">${c.contact_person||'—'}</div></div>
      <span class="${getStatusBadge(c.status)}" style="margin-left:auto;">${c.status}</span>
    </div>
    <div style="font-size:12px;color:var(--text-muted);margin-bottom:8px;">${c.email||'—'} · ${c.phone||'—'}</div>
    <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:12px;">
      ${services.map(s=>`<span class="badge badge-secondary" style="font-size:10px;">${s}</span>`).join('')}
    </div>
    <div style="display:flex;justify-content:space-between;font-size:12px;">
      <div><span style="color:var(--text-muted);">Projects</span><span style="font-weight:700;margin-left:6px;">${c.project_count||0}</span></div>
      <div><span style="color:var(--text-muted);">Monthly</span><span style="font-weight:700;color:#3b82f6;margin-left:6px;">${formatCurrency(c.monthly_value)}</span></div>
      <div><span style="color:var(--text-muted);">Since</span><span style="margin-left:6px;">${c.since||'—'}</span></div>
    </div>
  </div>`;
}

async function showClientDetail(id) {
  const client = await API.get(`/clients/${id}`);
  const services = Array.isArray(client.services) ? client.services : [];
  showModal(`<i class="fa-solid fa-building"></i> ${client.name}`, `
    <div class="tab-bar" id="clientTabs">
      <button class="tab-btn active" onclick="switchClientTab('overview',${id})">Overview</button>
      <button class="tab-btn" onclick="switchClientTab('projects',${id})">Projects (${client.projects?.length||0})</button>
      <button class="tab-btn" onclick="switchClientTab('invoices',${id})">Invoices (${client.invoices?.length||0})</button>
      <button class="tab-btn" onclick="switchClientTab('campaigns',${id})">Campaigns (${client.campaigns?.length||0})</button>
    </div>
    <div id="clientTabContent">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px;">
        <div><div class="form-label">Contact</div><div>${client.contact_person||'—'}</div></div>
        <div><div class="form-label">Status</div><span class="${getStatusBadge(client.status)}">${client.status}</span></div>
        <div><div class="form-label">Email</div><div>${client.email||'—'}</div></div>
        <div><div class="form-label">Phone</div><div>${client.phone||'—'}</div></div>
        <div><div class="form-label">City</div><div>${client.city||'—'}</div></div>
        <div><div class="form-label">Monthly Value</div><div style="font-weight:700;color:#3b82f6;">${formatCurrency(client.monthly_value)}</div></div>
        <div style="grid-column:1/-1"><div class="form-label">Services</div><div style="display:flex;gap:6px;flex-wrap:wrap;">${services.map(s=>`<span class="badge badge-info">${s}</span>`).join('')}</div></div>
        ${client.notes?`<div style="grid-column:1/-1"><div class="form-label">Notes</div><p style="color:var(--text-muted);font-size:13px;">${client.notes}</p></div>`:''}
      </div>
    </div>
    <div class="modal-footer" style="margin-top:16px;">
      <button class="btn btn-primary" onclick="showAddClientModal(${JSON.stringify(client).replace(/"/g,'&quot;')})"><i class="fa-solid fa-pen"></i> Edit</button>
      <button class="btn" style="background:rgba(239,68,68,.1);color:#ef4444;" onclick="deleteClient(${id})"><i class="fa-solid fa-trash"></i> Delete</button>
    </div>`, '720px');
  window._clientData = client;
}

function switchClientTab(tab, id) {
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.toggle('active',b.textContent.toLowerCase().startsWith(tab)));
  const client = window._clientData;
  const el = document.getElementById('clientTabContent');
  if (tab==='projects') {
    el.innerHTML = client.projects?.length ? client.projects.map(p=>`
      <div class="table-row" style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--glass-border-subtle);">
        <div><div style="font-weight:600;">${p.name}</div><div style="font-size:12px;color:var(--text-muted);">${p.type||'—'} · Deadline: ${fmtDate(p.deadline)}</div></div>
        <div style="display:flex;align-items:center;gap:12px;"><span class="${getStatusBadge(p.status)}">${p.status}</span><div style="font-size:12px;">${p.progress||0}%</div></div>
      </div>`).join('') : '<p class="text-muted" style="padding:16px 0;">No projects yet</p>';
  } else if (tab==='invoices') {
    el.innerHTML = client.invoices?.length ? client.invoices.map(i=>`
      <div class="table-row" style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--glass-border-subtle);">
        <div><div style="font-weight:600;">${i.invoice_number}</div><div style="font-size:12px;color:var(--text-muted);">Due: ${fmtDate(i.due_date)}</div></div>
        <div style="display:flex;align-items:center;gap:12px;"><span class="${getStatusBadge(i.status)}">${i.status}</span><div style="font-weight:700;color:#3b82f6;">${formatCurrency(i.total)}</div></div>
      </div>`).join('') : '<p class="text-muted" style="padding:16px 0;">No invoices yet</p>';
  } else if (tab==='campaigns') {
    el.innerHTML = client.campaigns?.length ? client.campaigns.map(cam=>`
      <div class="table-row" style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--glass-border-subtle);">
        <div><div style="font-weight:600;">${cam.name}</div><div style="font-size:12px;color:var(--text-muted);">${cam.platform} · ${fmtDate(cam.start_date)}</div></div>
        <span class="${getStatusBadge(cam.status)}">${cam.status}</span>
      </div>`).join('') : '<p class="text-muted" style="padding:16px 0;">No campaigns yet</p>';
  } else {
    el.innerHTML = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px;">
      <div><div class="form-label">Contact</div><div>${client.contact_person||'—'}</div></div>
      <div><div class="form-label">Status</div><span class="${getStatusBadge(client.status)}">${client.status}</span></div>
      <div><div class="form-label">Email</div><div>${client.email||'—'}</div></div>
      <div><div class="form-label">Phone</div><div>${client.phone||'—'}</div></div>
      <div><div class="form-label">City</div><div>${client.city||'—'}</div></div>
      <div><div class="form-label">Monthly Value</div><div style="font-weight:700;color:#3b82f6;">${formatCurrency(client.monthly_value)}</div></div>
    </div>`;
  }
}

function showAddClientModal(data={}) {
  const isEdit = !!data.id;
  const svcs = Array.isArray(data.services) ? data.services.join(', ') : (data.services||'');
  showModal(isEdit?`Edit ${data.name}`:'Add New Client', `
    <div class="form-grid">
      <div class="form-group"><label class="form-label">Company Name *</label><input class="form-control" id="cName" value="${data.name||''}" placeholder="ZestBrand Pvt Ltd" /></div>
      <div class="form-group"><label class="form-label">Contact Person</label><input class="form-control" id="cContact" value="${data.contact_person||''}" /></div>
      <div class="form-group"><label class="form-label">Email</label><input class="form-control" id="cEmail" type="email" value="${data.email||''}" /></div>
      <div class="form-group"><label class="form-label">Phone</label><input class="form-control" id="cPhone" value="${data.phone||''}" /></div>
      <div class="form-group"><label class="form-label">City</label><input class="form-control" id="cCity" value="${data.city||''}" /></div>
      <div class="form-group"><label class="form-label">Monthly Value (₹)</label><input class="form-control" id="cMonthly" type="number" value="${data.monthly_value||''}" /></div>
      <div class="form-group"><label class="form-label">Status</label>
        <select class="form-control" id="cStatus">
          ${['Active','Inactive','Prospect'].map(s=>`<option${s===data.status?' selected':''}>${s}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Services (comma-separated)</label><input class="form-control" id="cServices" value="${svcs}" placeholder="SEO, Social Media, PPC" /></div>
    </div>
    <div class="form-group"><label class="form-label">Notes</label><textarea class="form-control" id="cNotes" rows="3">${data.notes||''}</textarea></div>
    <div class="modal-footer">
      <button class="btn btn-primary" onclick="${isEdit?`submitEditClient(${data.id})`:'submitAddClient()'}">${isEdit?'Update':'Add Client'}</button>
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
    </div>`);
}

async function submitAddClient() {
  const body = { name:document.getElementById('cName').value.trim(), contact_person:document.getElementById('cContact').value.trim(), email:document.getElementById('cEmail').value.trim(), phone:document.getElementById('cPhone').value.trim(), city:document.getElementById('cCity').value.trim(), monthly_value:parseFloat(document.getElementById('cMonthly').value)||0, status:document.getElementById('cStatus').value, services:document.getElementById('cServices').value.split(',').map(s=>s.trim()).filter(Boolean), notes:document.getElementById('cNotes').value.trim() };
  if (!body.name) return showToast('Name required','error');
  try { await API.post('/clients', body); showToast('Client added!'); closeModal(); pages.clients(); } catch(e) { showToast('Error','error'); }
}

async function submitEditClient(id) {
  const body = { name:document.getElementById('cName').value.trim(), contact_person:document.getElementById('cContact').value.trim(), email:document.getElementById('cEmail').value.trim(), phone:document.getElementById('cPhone').value.trim(), city:document.getElementById('cCity').value.trim(), monthly_value:parseFloat(document.getElementById('cMonthly').value)||0, status:document.getElementById('cStatus').value, services:document.getElementById('cServices').value.split(',').map(s=>s.trim()).filter(Boolean), notes:document.getElementById('cNotes').value.trim() };
  try { await API.put(`/clients/${id}`, body); showToast('Client updated!'); closeModal(); pages.clients(); } catch(e) { showToast('Error','error'); }
}

async function deleteClient(id) {
  if (!confirm('Delete this client? This cannot be undone.')) return;
  await API.del(`/clients/${id}`); showToast('Client deleted'); closeModal(); pages.clients();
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
  <div style="display:flex;gap:8px;">
    <button class="icon-btn${view==='kanban'?' active':''}" title="Kanban" onclick="pages.projects('kanban','${filter}')"><i class="fa-solid fa-table-columns"></i></button>
    <button class="icon-btn${view==='list'?' active':''}" title="List" onclick="pages.projects('list','${filter}')"><i class="fa-solid fa-list"></i></button>
    <button class="btn btn-primary" onclick="showAddProjectModal()"><i class="fa-solid fa-plus"></i> New Project</button>
  </div>
</div>
${view==='kanban' ? renderKanban(projects, statuses) : renderProjectList(projects)}`;
  } catch(e) { document.getElementById('pageContent').innerHTML=`<div class="empty-state"><p>${e.message}</p></div>`; }
};

function renderKanban(projects, statuses) {
  return `<div class="kanban-board">
    ${statuses.map(status=>{
      const cols = projects.filter(p=>p.status===status);
      const colors = {'Planning':'#3b82f6','In Progress':'#f59e0b','Review':'#8b5cf6','Completed':'#10b981','On Hold':'#ef4444'};
      return `<div class="kanban-col">
        <div class="kanban-col-header">
          <span class="kanban-col-dot" style="background:${colors[status]||'#3b82f6'};"></span>
          <span class="kanban-col-title">${status}</span>
          <span class="badge badge-secondary">${cols.length}</span>
        </div>
        <div class="kanban-cards">
          ${cols.map(p=>renderKanbanCard(p)).join('')}
          ${!cols.length?`<div style="text-align:center;padding:20px;color:var(--text-muted);font-size:12px;">No projects</div>`:''}
        </div>
      </div>`;
    }).join('')}
  </div>`;
}

function renderKanbanCard(p) {
  const team = p.team || [];
  return `<div class="kanban-card" onclick="showProjectDetail(${p.id})">
    <div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:8px;">
      <div style="font-weight:600;font-size:13px;flex:1;">${p.name}</div>
      <span class="${getPriorityBadge(p.priority)}" style="font-size:10px;margin-left:8px;">${p.priority}</span>
    </div>
    <div style="font-size:12px;color:var(--text-muted);margin-bottom:10px;">${p.client_name||'Internal'} · ${p.type||'—'}</div>
    <div style="margin-bottom:10px;">
      <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:4px;"><span>Progress</span><span>${p.progress||0}%</span></div>
      <div style="height:4px;background:var(--glass-border-subtle);border-radius:2px;"><div style="height:4px;border-radius:2px;background:#3b82f6;width:${p.progress||0}%;"></div></div>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <div style="display:flex;gap:4px;">${team.slice(0,4).map(u=>`<div style="width:24px;height:24px;border-radius:50%;background:${u.color||'#3b82f6'};display:flex;align-items:center;justify-content:center;font-size:9px;color:#fff;font-weight:700;">${initials(u.name)}</div>`).join('')}</div>
      ${p.deadline?`<div style="font-size:11px;color:var(--text-muted);">${fmtDate(p.deadline)}</div>`:''}
    </div>
  </div>`;
}

function renderProjectList(projects) {
  return `<div class="glass-card">
    <div class="table-head" style="display:grid;grid-template-columns:2fr 1.2fr 1fr 100px 120px 100px 80px;padding:10px 16px;font-size:11px;color:var(--text-muted);font-weight:600;text-transform:uppercase;letter-spacing:.06em;">
      <span>Project</span><span>Client</span><span>Team</span><span>Progress</span><span>Status</span><span>Deadline</span><span>Actions</span>
    </div>
    ${projects.map(p=>`
      <div class="table-row" style="display:grid;grid-template-columns:2fr 1.2fr 1fr 100px 120px 100px 80px;padding:14px 16px;border-bottom:1px solid var(--glass-border-subtle);align-items:center;cursor:pointer;" onclick="showProjectDetail(${p.id})">
        <div><div style="font-weight:600;">${p.name}</div><div style="font-size:11px;color:var(--text-muted);">${p.type||'—'}</div></div>
        <div style="font-size:13px;">${p.client_name||'Internal'}</div>
        <div style="display:flex;gap:3px;">${(p.team||[]).slice(0,3).map(u=>`<div style="width:24px;height:24px;border-radius:50%;background:${u.color||'#3b82f6'};display:flex;align-items:center;justify-content:center;font-size:9px;color:#fff;">${initials(u.name)}</div>`).join('')}</div>
        <div style="font-size:12px;font-weight:600;color:#3b82f6;">${p.progress||0}%</div>
        <div><span class="${getStatusBadge(p.status)}">${p.status}</span></div>
        <div style="font-size:12px;color:var(--text-muted);">${fmtDate(p.deadline)}</div>
        <div onclick="event.stopPropagation()" style="display:flex;gap:6px;">
          <button class="icon-btn" onclick="editProject(${p.id})"><i class="fa-solid fa-pen"></i></button>
          <button class="icon-btn" style="color:#ef4444;" onclick="deleteProject(${p.id})"><i class="fa-solid fa-trash"></i></button>
        </div>
      </div>`).join('')}
  </div>`;
}

async function showProjectDetail(id) {
  const p = await API.get(`/projects/${id}`);
  const tasksByStatus = { 'Todo':[], 'In Progress':[], 'Review':[], 'Done':[] };
  (p.tasks||[]).forEach(t => { (tasksByStatus[t.status]||tasksByStatus['Todo']).push(t); });
  showModal(`<i class="fa-solid fa-folder-open"></i> ${p.name}`, `
    <div style="display:flex;gap:12px;align-items:center;margin-bottom:16px;flex-wrap:wrap;">
      <span class="${getStatusBadge(p.status)}">${p.status}</span>
      <span class="${getPriorityBadge(p.priority)}">${p.priority}</span>
      <span style="font-size:12px;color:var(--text-muted);">Client: ${p.client_name||'Internal'}</span>
      <span style="font-size:12px;color:var(--text-muted);">Due: ${fmtDate(p.deadline)}</span>
      <span style="font-size:12px;color:var(--text-muted);">Budget: ${formatCurrency(p.budget)}</span>
    </div>
    <div style="margin-bottom:12px;">
      <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;"><span>Progress</span><span>${p.progress||0}%</span></div>
      <div style="height:8px;background:var(--glass-border-subtle);border-radius:4px;"><div style="height:8px;border-radius:4px;background:linear-gradient(90deg,#3b82f6,#06b6d4);width:${p.progress||0}%;transition:width .5s;"></div></div>
    </div>
    <div class="tab-bar" id="projTabs">
      <button class="tab-btn active" onclick="switchProjTab('tasks',${id})">Tasks (${p.tasks?.length||0})</button>
      <button class="tab-btn" onclick="switchProjTab('team',${id})">Team (${p.team?.length||0})</button>
      <button class="tab-btn" onclick="switchProjTab('time',${id})">Time Log</button>
    </div>
    <div id="projTabContent" style="max-height:320px;overflow-y:auto;">
      ${renderTasksByStatus(tasksByStatus, id)}
    </div>
    <div class="modal-footer" style="margin-top:12px;">
      <button class="btn btn-primary" onclick="showAddTaskModal(${id})"><i class="fa-solid fa-plus"></i> Add Task</button>
      <button class="btn btn-secondary" onclick="editProject(${id})"><i class="fa-solid fa-pen"></i> Edit Project</button>
      <button class="btn" style="background:rgba(239,68,68,.1);color:#ef4444;" onclick="deleteProject(${id})"><i class="fa-solid fa-trash"></i></button>
    </div>`, '780px');
  window._projectData = p;
}

function renderTasksByStatus(tasksByStatus, projectId) {
  const cols = ['Todo','In Progress','Review','Done'];
  const colors = {'Todo':'#6b7280','In Progress':'#f59e0b','Review':'#8b5cf6','Done':'#10b981'};
  return cols.map(status=>{
    const tasks = tasksByStatus[status]||[];
    return `<div style="margin-top:12px;">
      <div style="font-size:11px;font-weight:700;color:${colors[status]};text-transform:uppercase;letter-spacing:.08em;margin-bottom:6px;">${status} (${tasks.length})</div>
      ${tasks.map(t=>`
        <div style="display:flex;align-items:center;gap:10px;padding:10px 12px;background:var(--glass-bg-subtle);border-radius:8px;margin-bottom:6px;">
          <input type="checkbox" ${t.status==='Done'?'checked':''} onchange="toggleTask(${t.id},${projectId},this.checked)" style="cursor:pointer;">
          <div style="flex:1;">
            <div style="font-size:13px;font-weight:500;${t.status==='Done'?'text-decoration:line-through;color:var(--text-muted);':''}">${t.title}</div>
            ${t.assignee_name?`<div style="font-size:11px;color:var(--text-muted);">${t.assignee_name} · ${fmtDate(t.deadline)}</div>`:''}
          </div>
          <span class="${getPriorityBadge(t.priority)}" style="font-size:10px;">${t.priority}</span>
          <button class="icon-btn" style="font-size:11px;" onclick="deleteTask(${t.id},${projectId})"><i class="fa-solid fa-xmark"></i></button>
        </div>`).join('')}
      ${!tasks.length?`<div style="font-size:12px;color:var(--text-muted);padding:6px 12px;">No tasks</div>`:''}
    </div>`;
  }).join('');
}

async function switchProjTab(tab, projectId) {
  document.querySelectorAll('#projTabs .tab-btn').forEach(b=>b.classList.toggle('active',b.textContent.toLowerCase().startsWith(tab)));
  const p = window._projectData;
  const el = document.getElementById('projTabContent');
  if (tab==='team') {
    el.innerHTML = (p.team||[]).map(u=>`<div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--glass-border-subtle);">${avatar(u.name,u.color)}<div><div style="font-weight:600;">${u.name}</div><div style="font-size:12px;color:var(--text-muted);">${u.role}</div></div></div>`).join('') || '<p class="text-muted" style="padding:12px 0;">No team members</p>';
  } else if (tab==='time') {
    const entries = p.timeEntries||[];
    el.innerHTML = entries.length ? entries.map(e=>`<div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--glass-border-subtle);font-size:13px;"><div><span style="font-weight:600;">${e.user_name}</span> · ${e.description||'Work'}</div><div style="display:flex;gap:12px;"><span style="color:var(--text-muted);">${fmtDate(e.date)}</span><span style="font-weight:700;">${e.hours}h</span></div></div>`).join('') : '<p class="text-muted" style="padding:12px 0;">No time logged</p>';
  } else {
    const tasksByStatus = { 'Todo':[], 'In Progress':[], 'Review':[], 'Done':[] };
    (p.tasks||[]).forEach(t => (tasksByStatus[t.status]||tasksByStatus['Todo']).push(t));
    el.innerHTML = renderTasksByStatus(tasksByStatus, projectId);
  }
}

async function toggleTask(taskId, projectId, done) {
  const task = window._projectData.tasks?.find(t=>t.id===taskId);
  if (!task) return;
  const updated = await API.put(`/tasks/${taskId}`, { ...task, status: done?'Done':'Todo', project_id:projectId });
  const idx = window._projectData.tasks.findIndex(t=>t.id===taskId);
  if (idx>=0) window._projectData.tasks[idx] = updated;
}

async function deleteTask(taskId, projectId) {
  if (!confirm('Delete task?')) return;
  await API.del(`/tasks/${taskId}`);
  window._projectData.tasks = window._projectData.tasks.filter(t=>t.id!==taskId);
  const tasksByStatus = { 'Todo':[], 'In Progress':[], 'Review':[], 'Done':[] };
  window._projectData.tasks.forEach(t => (tasksByStatus[t.status]||tasksByStatus['Todo']).push(t));
  document.getElementById('projTabContent').innerHTML = renderTasksByStatus(tasksByStatus, projectId);
  showToast('Task deleted');
}

function showAddTaskModal(projectId) {
  showModal('Add Task', `
    <div class="form-group"><label class="form-label">Title *</label><input class="form-control" id="tTitle" placeholder="Task title" /></div>
    <div class="form-group"><label class="form-label">Description</label><textarea class="form-control" id="tDesc" rows="2"></textarea></div>
    <div class="form-grid">
      <div class="form-group"><label class="form-label">Assignee</label>
        <select class="form-control" id="tAssignee">
          <option value="">Unassigned</option>
          ${STATE.users.map(u=>`<option value="${u.id}">${u.name}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Priority</label>
        <select class="form-control" id="tPriority">
          <option>Medium</option><option>High</option><option>Critical</option><option>Low</option>
        </select>
      </div>
      <div class="form-group"><label class="form-label">Status</label>
        <select class="form-control" id="tStatus">
          <option>Todo</option><option>In Progress</option><option>Review</option><option>Done</option>
        </select>
      </div>
      <div class="form-group"><label class="form-label">Deadline</label><input class="form-control" id="tDeadline" type="date" /></div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-primary" onclick="submitAddTask(${projectId})">Add Task</button>
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
    </div>`);
}

async function submitAddTask(projectId) {
  const body = { title:document.getElementById('tTitle').value.trim(), description:document.getElementById('tDesc').value.trim(), project_id:projectId, assignee_id:parseInt(document.getElementById('tAssignee').value)||null, priority:document.getElementById('tPriority').value, status:document.getElementById('tStatus').value, deadline:document.getElementById('tDeadline').value||null };
  if (!body.title) return showToast('Title required','error');
  const task = await API.post('/tasks', body);
  showToast('Task added!'); closeModal(); showProjectDetail(projectId);
}

function showAddProjectModal(data={}) {
  const isEdit = !!data.id;
  const clients = STATE.clients;
  showModal(isEdit?'Edit Project':'New Project', `
    <div class="form-grid">
      <div class="form-group"><label class="form-label">Project Name *</label><input class="form-control" id="pName" value="${data.name||''}" /></div>
      <div class="form-group"><label class="form-label">Client</label>
        <select class="form-control" id="pClient">
          <option value="">Internal</option>
          ${clients.map(c=>`<option value="${c.id}"${c.id===data.client_id?' selected':''}>${c.name}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Type</label><input class="form-control" id="pType" value="${data.type||''}" placeholder="Website, Social Media..." /></div>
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
    <div class="form-group"><label class="form-label">Description</label><textarea class="form-control" id="pDesc" rows="3">${data.description||''}</textarea></div>
    <div class="modal-footer">
      <button class="btn btn-primary" onclick="${isEdit?`submitEditProject(${data.id})`:'submitAddProject()'}">${isEdit?'Update':'Create Project'}</button>
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
    </div>`);
}

async function submitAddProject() {
  const body = { name:document.getElementById('pName').value.trim(), client_id:parseInt(document.getElementById('pClient').value)||null, type:document.getElementById('pType').value.trim(), status:document.getElementById('pStatus').value, priority:document.getElementById('pPriority').value, budget:parseFloat(document.getElementById('pBudget').value)||0, progress:parseInt(document.getElementById('pProgress').value)||0, deadline:document.getElementById('pDeadline').value||null, description:document.getElementById('pDesc').value.trim() };
  if (!body.name) return showToast('Name required','error');
  await API.post('/projects', body); showToast('Project created!'); closeModal(); pages.projects();
}

async function editProject(id) {
  const p = await API.get(`/projects/${id}`); closeModal(); showAddProjectModal(p);
}

async function submitEditProject(id) {
  const body = { name:document.getElementById('pName').value.trim(), client_id:parseInt(document.getElementById('pClient').value)||null, type:document.getElementById('pType').value.trim(), status:document.getElementById('pStatus').value, priority:document.getElementById('pPriority').value, budget:parseFloat(document.getElementById('pBudget').value)||0, progress:parseInt(document.getElementById('pProgress').value)||0, deadline:document.getElementById('pDeadline').value||null, description:document.getElementById('pDesc').value.trim() };
  await API.put(`/projects/${id}`, body); showToast('Project updated!'); closeModal(); pages.projects();
}

async function deleteProject(id) {
  if (!confirm('Delete this project?')) return;
  await API.del(`/projects/${id}`); showToast('Project deleted'); closeModal(); pages.projects();
}

// ── ASSETS PAGE ──────────────────────────────────────────────
pages.assets = async function(typeFilter='all') {
  try {
    const assets = await API.get(`/assets?type=${typeFilter}`);
    const typeIcons = { image:'fa-image', video:'fa-film', design:'fa-pen-nib', document:'fa-file-lines', file:'fa-file' };
    document.getElementById('pageContent').innerHTML = `
<div class="page-actions">
  <div class="filter-chips">
    ${['all','image','video','design','document'].map(t=>`<button class="filter-chip${typeFilter===t?' active':''}" onclick="pages.assets('${t}')">${t.charAt(0).toUpperCase()+t.slice(1)}</button>`).join('')}
  </div>
  <button class="btn btn-primary" onclick="showAddAssetModal()"><i class="fa-solid fa-upload"></i> Upload Asset</button>
</div>
<div class="glass-card">
  <div class="card-header">
    <h3 class="card-title"><i class="fa-solid fa-photo-film"></i> Asset Library <span class="badge badge-secondary" style="margin-left:8px;">${assets.length}</span></h3>
    <div class="search-bar" style="width:240px;"><i class="fa-solid fa-search"></i><input type="text" placeholder="Search assets..." oninput="searchAssets(this.value,'${typeFilter}')" /></div>
  </div>
  <div id="assetsGrid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:16px;padding:16px;">
    ${assets.map(a=>`
      <div class="glass-card" style="padding:16px;cursor:pointer;" onclick="showAssetDetail(${a.id})">
        <div style="width:100%;height:100px;background:var(--glass-bg-subtle);border-radius:8px;display:flex;align-items:center;justify-content:center;margin-bottom:12px;font-size:2rem;color:#3b82f6;">
          <i class="fa-solid ${typeIcons[a.type]||'fa-file'}"></i>
        </div>
        <div style="font-weight:600;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${a.name}</div>
        <div style="font-size:11px;color:var(--text-muted);margin-top:4px;">${a.client_name||'Internal'} · ${a.size_label||'—'}</div>
        <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:8px;">
          ${(a.tags||[]).map(tag=>`<span class="badge badge-secondary" style="font-size:10px;">${tag}</span>`).join('')}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;">
          <span class="${getStatusBadge(a.status)}" style="font-size:10px;">${a.status}</span>
          <div onclick="event.stopPropagation()" style="display:flex;gap:4px;">
            <button class="icon-btn" style="font-size:11px;" onclick="editAsset(${a.id})"><i class="fa-solid fa-pen"></i></button>
            <button class="icon-btn" style="font-size:11px;color:#ef4444;" onclick="deleteAsset(${a.id})"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
      </div>`).join('')}
    ${!assets.length?'<div class="empty-state" style="grid-column:1/-1"><i class="fa-solid fa-photo-film"></i><p>No assets found</p></div>':''}
  </div>
</div>`;
  } catch(e) { document.getElementById('pageContent').innerHTML=`<div class="empty-state"><p>${e.message}</p></div>`; }
};

async function searchAssets(q, type) {
  const assets = await API.get(`/assets?type=${type}&search=${encodeURIComponent(q)}`);
  const typeIcons = { image:'fa-image', video:'fa-film', design:'fa-pen-nib', document:'fa-file-lines', file:'fa-file' };
  document.getElementById('assetsGrid').innerHTML = assets.map(a=>`
    <div class="glass-card" style="padding:16px;cursor:pointer;" onclick="showAssetDetail(${a.id})">
      <div style="width:100%;height:100px;background:var(--glass-bg-subtle);border-radius:8px;display:flex;align-items:center;justify-content:center;margin-bottom:12px;font-size:2rem;color:#3b82f6;"><i class="fa-solid ${typeIcons[a.type]||'fa-file'}"></i></div>
      <div style="font-weight:600;font-size:13px;">${a.name}</div>
      <div style="font-size:11px;color:var(--text-muted);margin-top:4px;">${a.client_name||'—'} · ${a.size_label||'—'}</div>
    </div>`).join('') || '<div class="empty-state" style="grid-column:1/-1"><p>No results</p></div>';
}

async function showAssetDetail(id) {
  const a = await API.get(`/assets/${id}`);
  const typeIcons = { image:'fa-image', video:'fa-film', design:'fa-pen-nib', document:'fa-file-lines', file:'fa-file' };
  showModal(`Asset: ${a.name}`, `
    <div style="text-align:center;padding:20px;font-size:4rem;color:#3b82f6;"><i class="fa-solid ${typeIcons[a.type]||'fa-file'}"></i></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
      <div><div class="form-label">Type</div><div>${a.type}</div></div>
      <div><div class="form-label">Status</div><span class="${getStatusBadge(a.status)}">${a.status}</span></div>
      <div><div class="form-label">Client</div><div>${a.client_name||'Internal'}</div></div>
      <div><div class="form-label">Project</div><div>${a.project_name||'—'}</div></div>
      <div><div class="form-label">Size</div><div>${a.size_label||'—'}</div></div>
      <div><div class="form-label">Uploaded</div><div>${fmtDate(a.created_at)}</div></div>
      <div style="grid-column:1/-1"><div class="form-label">Tags</div><div style="display:flex;gap:6px;flex-wrap:wrap;">${(a.tags||[]).map(t=>`<span class="badge badge-info">${t}</span>`).join('')}</div></div>
    </div>
    <div class="modal-footer" style="margin-top:16px;">
      <button class="btn btn-primary" onclick="editAsset(${id})"><i class="fa-solid fa-pen"></i> Edit</button>
      <button class="btn" style="background:rgba(239,68,68,.1);color:#ef4444;" onclick="deleteAsset(${id})"><i class="fa-solid fa-trash"></i> Delete</button>
    </div>`);
}

function showAddAssetModal(data={}) {
  const isEdit = !!data.id;
  showModal(isEdit?'Edit Asset':'Upload Asset', `
    <div class="form-group"><label class="form-label">Asset Name *</label><input class="form-control" id="aName" value="${data.name||''}" /></div>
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
          ${STATE.clients.map(c=>`<option value="${c.id}"${c.id===data.client_id?' selected':''}>${c.name}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Project</label>
        <select class="form-control" id="aProject">
          <option value="">None</option>
          ${STATE.projects.map(p=>`<option value="${p.id}"${p.id===data.project_id?' selected':''}>${p.name}</option>`).join('')}
        </select>
      </div>
    </div>
    <div class="form-group"><label class="form-label">Tags (comma-separated)</label><input class="form-control" id="aTags" value="${(data.tags||[]).join(', ')}" /></div>
    <div class="modal-footer">
      <button class="btn btn-primary" onclick="${isEdit?`submitEditAsset(${data.id})`:'submitAddAsset()'}">${isEdit?'Update':'Upload'}</button>
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
    </div>`);
}

async function submitAddAsset() {
  const body = { name:document.getElementById('aName').value.trim(), type:document.getElementById('aType').value, status:document.getElementById('aStatus').value, client_id:parseInt(document.getElementById('aClient').value)||null, project_id:parseInt(document.getElementById('aProject').value)||null, tags:document.getElementById('aTags').value.split(',').map(t=>t.trim()).filter(Boolean), size_label:'—' };
  if (!body.name) return showToast('Name required','error');
  await API.post('/assets', body); showToast('Asset added!'); closeModal(); pages.assets();
}

async function editAsset(id) {
  const a = await API.get(`/assets/${id}`); closeModal(); showAddAssetModal(a);
}

async function submitEditAsset(id) {
  const body = { name:document.getElementById('aName').value.trim(), type:document.getElementById('aType').value, status:document.getElementById('aStatus').value, client_id:parseInt(document.getElementById('aClient').value)||null, project_id:parseInt(document.getElementById('aProject').value)||null, tags:document.getElementById('aTags').value.split(',').map(t=>t.trim()).filter(Boolean) };
  await API.put(`/assets/${id}`, body); showToast('Asset updated!'); closeModal(); pages.assets();
}

async function deleteAsset(id) {
  if (!confirm('Delete this asset?')) return;
  await API.del(`/assets/${id}`); showToast('Asset deleted'); closeModal(); pages.assets();
}

// ── CAMPAIGNS PAGE ────────────────────────────────────────────
pages.campaigns = async function(filter='All') {
  try {
    const campaigns = await API.get(`/campaigns${filter!=='All'?'?status='+filter:''}`);
    const totalBudget = campaigns.reduce((s,c)=>s+(c.budget||0),0);
    const totalSpent = campaigns.reduce((s,c)=>s+(c.spent||0),0);
    const totalImpressions = campaigns.reduce((s,c)=>s+(c.impressions||0),0);
    const totalConversions = campaigns.reduce((s,c)=>s+(c.conversions||0),0);
    document.getElementById('pageContent').innerHTML = `
<div class="page-actions">
  <div class="filter-chips">
    ${['All','Active','Paused','Completed','Draft'].map(s=>`<button class="filter-chip${filter===s?' active':''}" onclick="pages.campaigns('${s}')">${s}</button>`).join('')}
  </div>
  <button class="btn btn-primary" onclick="showAddCampaignModal()"><i class="fa-solid fa-plus"></i> New Campaign</button>
</div>

<!-- Campaign Stats -->
<div class="kpi-row" style="margin-bottom:20px;">
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(59,130,246,.15);color:#3b82f6;"><i class="fa-solid fa-bullhorn"></i></div><div class="kpi-body"><div class="kpi-label">Total Budget</div><div class="kpi-value">${formatCurrency(totalBudget)}</div></div></div>
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(245,158,11,.15);color:#f59e0b;"><i class="fa-solid fa-money-bill"></i></div><div class="kpi-body"><div class="kpi-label">Total Spent</div><div class="kpi-value">${formatCurrency(totalSpent)}</div></div></div>
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(16,185,129,.15);color:#10b981;"><i class="fa-solid fa-eye"></i></div><div class="kpi-body"><div class="kpi-label">Impressions</div><div class="kpi-value">${formatNumber(totalImpressions)}</div></div></div>
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(139,92,246,.15);color:#8b5cf6;"><i class="fa-solid fa-chart-line"></i></div><div class="kpi-body"><div class="kpi-label">Conversions</div><div class="kpi-value">${totalConversions}</div></div></div>
</div>

<!-- Campaigns Table -->
<div class="glass-card">
  <div class="table-head" style="display:grid;grid-template-columns:2fr 1.2fr 100px 1fr 1fr 1fr 80px 80px;padding:10px 16px;font-size:11px;color:var(--text-muted);font-weight:600;text-transform:uppercase;letter-spacing:.06em;">
    <span>Campaign</span><span>Client</span><span>Platform</span><span>Budget</span><span>Impressions</span><span>Conversions</span><span>ROAS</span><span>Actions</span>
  </div>
  ${campaigns.map(c=>`
    <div class="table-row" style="display:grid;grid-template-columns:2fr 1.2fr 100px 1fr 1fr 1fr 80px 80px;padding:14px 16px;border-bottom:1px solid var(--glass-border-subtle);align-items:center;cursor:pointer;" onclick="showCampaignDetail(${c.id})">
      <div><div style="font-weight:600;">${c.name}</div><span class="${getStatusBadge(c.status)}" style="font-size:10px;">${c.status}</span></div>
      <div style="font-size:13px;">${c.client_name||'—'}</div>
      <div><i class="${getPlatformIcon(c.platform)}" style="margin-right:4px;"></i>${c.platform}</div>
      <div><div style="font-weight:600;">${formatCurrency(c.budget)}</div><div style="font-size:11px;color:var(--text-muted);">Spent: ${formatCurrency(c.spent)}</div></div>
      <div>${formatNumber(c.impressions)}</div>
      <div>${c.conversions||0}</div>
      <div style="font-weight:700;color:#10b981;">${c.roas||0}x</div>
      <div onclick="event.stopPropagation()" style="display:flex;gap:6px;">
        <button class="icon-btn" onclick="editCampaign(${c.id})"><i class="fa-solid fa-pen"></i></button>
        <button class="icon-btn" style="color:#ef4444;" onclick="deleteCampaign(${c.id})"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>`).join('')}
  ${!campaigns.length?`<div class="empty-state"><i class="fa-solid fa-bullhorn"></i><p>No campaigns</p></div>`:''}
</div>`;
  } catch(e) { document.getElementById('pageContent').innerHTML=`<div class="empty-state"><p>${e.message}</p></div>`; }
};

async function showCampaignDetail(id) {
  const c = await API.get(`/campaigns/${id}`);
  const budgetPct = c.budget>0 ? Math.min(100,(c.spent/c.budget)*100).toFixed(0) : 0;
  showModal(`<i class="${getPlatformIcon(c.platform)}"></i> ${c.name}`, `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px;">
      <div><div class="form-label">Platform</div><div><i class="${getPlatformIcon(c.platform)}" style="margin-right:4px;"></i>${c.platform}</div></div>
      <div><div class="form-label">Status</div><span class="${getStatusBadge(c.status)}">${c.status}</span></div>
      <div><div class="form-label">Client</div><div>${c.client_name||'—'}</div></div>
      <div><div class="form-label">Budget</div><div style="font-weight:700;">${formatCurrency(c.budget)}</div></div>
      <div><div class="form-label">Impressions</div><div style="font-weight:600;">${formatNumber(c.impressions)}</div></div>
      <div><div class="form-label">Clicks</div><div>${formatNumber(c.clicks)} (CTR: ${c.ctr||0}%)</div></div>
      <div><div class="form-label">Conversions</div><div style="font-weight:600;color:#10b981;">${c.conversions||0}</div></div>
      <div><div class="form-label">ROAS</div><div style="font-weight:700;color:#10b981;">${c.roas||0}x</div></div>
    </div>
    <div style="margin-bottom:12px;">
      <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;"><span>Budget Utilization</span><span>${budgetPct}%</span></div>
      <div style="height:8px;background:var(--glass-border-subtle);border-radius:4px;"><div style="height:8px;border-radius:4px;background:${Number(budgetPct)>80?'#ef4444':'#3b82f6'};width:${budgetPct}%;"></div></div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-primary" onclick="editCampaign(${id})"><i class="fa-solid fa-pen"></i> Edit</button>
      <button class="btn" style="background:rgba(239,68,68,.1);color:#ef4444;" onclick="deleteCampaign(${id})"><i class="fa-solid fa-trash"></i> Delete</button>
    </div>`, '680px');
}

function showAddCampaignModal(data={}) {
  const isEdit = !!data.id;
  showModal(isEdit?'Edit Campaign':'New Campaign', `
    <div class="form-grid">
      <div class="form-group"><label class="form-label">Campaign Name *</label><input class="form-control" id="camName" value="${data.name||''}" /></div>
      <div class="form-group"><label class="form-label">Client</label>
        <select class="form-control" id="camClient">
          <option value="">Select client</option>
          ${STATE.clients.map(c=>`<option value="${c.id}"${c.id===data.client_id?' selected':''}>${c.name}</option>`).join('')}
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
      <div class="form-group"><label class="form-label">Spent (₹)</label><input class="form-control" id="camSpent" type="number" value="${data.spent||''}" /></div>
      <div class="form-group"><label class="form-label">Start Date</label><input class="form-control" id="camStart" type="date" value="${data.start_date||''}" /></div>
      <div class="form-group"><label class="form-label">End Date</label><input class="form-control" id="camEnd" type="date" value="${data.end_date||''}" /></div>
    </div>
    <div class="form-grid" style="margin-top:8px;">
      <div class="form-group"><label class="form-label">Impressions</label><input class="form-control" id="camImpressions" type="number" value="${data.impressions||0}" /></div>
      <div class="form-group"><label class="form-label">Clicks</label><input class="form-control" id="camClicks" type="number" value="${data.clicks||0}" /></div>
      <div class="form-group"><label class="form-label">Conversions</label><input class="form-control" id="camConversions" type="number" value="${data.conversions||0}" /></div>
      <div class="form-group"><label class="form-label">ROAS</label><input class="form-control" id="camRoas" type="number" step="0.1" value="${data.roas||0}" /></div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-primary" onclick="${isEdit?`submitEditCampaign(${data.id})`:'submitAddCampaign()'}">${isEdit?'Update':'Create'}</button>
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
    </div>`);
}

async function submitAddCampaign() {
  const body = { name:document.getElementById('camName').value.trim(), client_id:parseInt(document.getElementById('camClient').value)||null, platform:document.getElementById('camPlatform').value, status:document.getElementById('camStatus').value, budget:parseFloat(document.getElementById('camBudget').value)||0, start_date:document.getElementById('camStart').value||null, end_date:document.getElementById('camEnd').value||null };
  if (!body.name) return showToast('Name required','error');
  await API.post('/campaigns', body); showToast('Campaign created!'); closeModal(); pages.campaigns();
}

async function editCampaign(id) {
  const c = await API.get(`/campaigns/${id}`); closeModal(); showAddCampaignModal(c);
}

async function submitEditCampaign(id) {
  const body = { name:document.getElementById('camName').value.trim(), platform:document.getElementById('camPlatform').value, status:document.getElementById('camStatus').value, budget:parseFloat(document.getElementById('camBudget').value)||0, spent:parseFloat(document.getElementById('camSpent').value)||0, impressions:parseInt(document.getElementById('camImpressions').value)||0, clicks:parseInt(document.getElementById('camClicks').value)||0, conversions:parseInt(document.getElementById('camConversions').value)||0, roas:parseFloat(document.getElementById('camRoas').value)||0, start_date:document.getElementById('camStart').value||null, end_date:document.getElementById('camEnd').value||null };
  await API.put(`/campaigns/${id}`, body); showToast('Campaign updated!'); closeModal(); pages.campaigns();
}

async function deleteCampaign(id) {
  if (!confirm('Delete this campaign?')) return;
  await API.del(`/campaigns/${id}`); showToast('Campaign deleted'); closeModal(); pages.campaigns();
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
    document.getElementById('pageContent').innerHTML = `
<div class="page-actions">
  <h2 style="font-size:15px;font-weight:600;">Time Tracking — ${new Date().toLocaleDateString('en-IN',{month:'long',year:'numeric'})}</h2>
  <button class="btn btn-primary" onclick="showLogTimeModal()"><i class="fa-solid fa-plus"></i> Log Time</button>
</div>

<!-- Summary KPIs -->
<div class="kpi-row" style="margin-bottom:20px;">
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(59,130,246,.15);color:#3b82f6;"><i class="fa-solid fa-clock"></i></div><div class="kpi-body"><div class="kpi-label">Total Hours</div><div class="kpi-value">${Math.round(summary.totalHours||0)}h</div></div></div>
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(16,185,129,.15);color:#10b981;"><i class="fa-solid fa-indian-rupee-sign"></i></div><div class="kpi-body"><div class="kpi-label">Billable Hours</div><div class="kpi-value">${Math.round(summary.billableHours||0)}h</div></div></div>
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(245,158,11,.15);color:#f59e0b;"><i class="fa-solid fa-percent"></i></div><div class="kpi-body"><div class="kpi-label">Billability Rate</div><div class="kpi-value">${summary.totalHours>0?Math.round((summary.billableHours/summary.totalHours)*100):0}%</div></div></div>
</div>

<div style="display:grid;grid-template-columns:1.6fr 1fr;gap:20px;">
  <!-- Time Entries -->
  <div class="glass-card">
    <div class="card-header"><h3 class="card-title"><i class="fa-solid fa-list-check"></i> Time Entries</h3></div>
    <div class="table-head" style="display:grid;grid-template-columns:1.4fr 1fr 1fr 80px 80px;padding:10px 16px;font-size:11px;color:var(--text-muted);font-weight:600;text-transform:uppercase;">
      <span>Team Member</span><span>Project</span><span>Description</span><span>Date</span><span>Hours</span>
    </div>
    ${entries.map(e=>`
      <div class="table-row" style="display:grid;grid-template-columns:1.4fr 1fr 1fr 80px 80px;padding:12px 16px;border-bottom:1px solid var(--glass-border-subtle);align-items:center;font-size:13px;">
        <div style="display:flex;align-items:center;gap:8px;">${avatar(e.user_name,e.color)}<span>${e.user_name||'—'}</span></div>
        <div style="color:var(--text-muted);">${e.project_name||'—'}</div>
        <div style="color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${e.description||'Work'}</div>
        <div style="color:var(--text-muted);">${fmtDate(e.date)}</div>
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <span style="font-weight:700;color:${e.billable?'#10b981':'var(--text-muted)'};">${e.hours}h</span>
          <button class="icon-btn" style="color:#ef4444;font-size:11px;" onclick="deleteTimeEntry(${e.id})"><i class="fa-solid fa-trash"></i></button>
        </div>
      </div>`).join('')}
    ${!entries.length?`<div class="empty-state"><i class="fa-solid fa-clock"></i><p>No time entries this month</p></div>`:''}
  </div>

  <!-- By User + By Project -->
  <div style="display:flex;flex-direction:column;gap:16px;">
    <div class="glass-card">
      <div class="card-header"><h3 class="card-title"><i class="fa-solid fa-users"></i> By Team Member</h3></div>
      ${(summary.byUser||[]).map(u=>`
        <div style="display:flex;align-items:center;gap:10px;padding:10px 16px;border-bottom:1px solid var(--glass-border-subtle);">
          ${avatar(u.name,u.color)}
          <div style="flex:1;">
            <div style="font-size:13px;font-weight:600;">${u.name}</div>
            <div style="height:4px;background:var(--glass-border-subtle);border-radius:2px;margin-top:4px;"><div style="height:4px;border-radius:2px;background:${u.color||'#3b82f6'};width:${Math.min(100,(u.hours/40)*100)}%;"></div></div>
          </div>
          <span style="font-weight:700;font-size:13px;">${Math.round(u.hours)}h</span>
        </div>`).join('') || '<p class="text-muted" style="padding:12px 16px;">No data</p>'}
    </div>
    <div class="glass-card">
      <div class="card-header"><h3 class="card-title"><i class="fa-solid fa-folder-open"></i> By Project</h3></div>
      ${(summary.byProject||[]).map(p=>`
        <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 16px;border-bottom:1px solid var(--glass-border-subtle);font-size:13px;">
          <span>${p.name}</span><span style="font-weight:700;">${Math.round(p.hours)}h</span>
        </div>`).join('') || '<p class="text-muted" style="padding:12px 16px;">No data</p>'}
    </div>
  </div>
</div>`;
  } catch(e) { document.getElementById('pageContent').innerHTML=`<div class="empty-state"><p>${e.message}</p></div>`; }
};

function showLogTimeModal(data={}) {
  const today = new Date().toISOString().split('T')[0];
  showModal('Log Time', `
    <div class="form-grid">
      <div class="form-group"><label class="form-label">Team Member</label>
        <select class="form-control" id="teUser">
          ${STATE.users.map(u=>`<option value="${u.id}">${u.name}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Project</label>
        <select class="form-control" id="teProject">
          <option value="">— None —</option>
          ${STATE.projects.map(p=>`<option value="${p.id}">${p.name}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Hours *</label><input class="form-control" id="teHours" type="number" step="0.25" min="0.25" placeholder="2.5" /></div>
      <div class="form-group"><label class="form-label">Date</label><input class="form-control" id="teDate" type="date" value="${today}" /></div>
    </div>
    <div class="form-group"><label class="form-label">Description</label><input class="form-control" id="teDesc" placeholder="What did you work on?" /></div>
    <div class="form-group" style="display:flex;align-items:center;gap:8px;">
      <input type="checkbox" id="teBillable" checked style="cursor:pointer;" />
      <label for="teBillable" class="form-label" style="margin:0;cursor:pointer;">Billable hours</label>
    </div>
    <div class="modal-footer">
      <button class="btn btn-primary" onclick="submitLogTime()"><i class="fa-solid fa-clock"></i> Log Time</button>
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
    </div>`);
}

async function submitLogTime() {
  const body = { user_id:parseInt(document.getElementById('teUser').value)||1, project_id:parseInt(document.getElementById('teProject').value)||null, hours:parseFloat(document.getElementById('teHours').value)||0, date:document.getElementById('teDate').value, description:document.getElementById('teDesc').value.trim(), billable:document.getElementById('teBillable').checked };
  if (!body.hours || body.hours <= 0) return showToast('Hours required','error');
  await API.post('/time', body); showToast('Time logged!'); closeModal(); pages.time();
}

async function deleteTimeEntry(id) {
  if (!confirm('Delete this time entry?')) return;
  await API.del(`/time/${id}`); showToast('Entry deleted'); pages.time();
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

<!-- Summary -->
<div class="kpi-row" style="margin-bottom:20px;">
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(59,130,246,.15);color:#3b82f6;"><i class="fa-solid fa-file-invoice"></i></div><div class="kpi-body"><div class="kpi-label">Total</div><div class="kpi-value">${formatCurrency(summary.total)}</div></div></div>
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(16,185,129,.15);color:#10b981;"><i class="fa-solid fa-circle-check"></i></div><div class="kpi-body"><div class="kpi-label">Paid</div><div class="kpi-value">${formatCurrency(summary.paid)}</div></div></div>
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(245,158,11,.15);color:#f59e0b;"><i class="fa-solid fa-clock"></i></div><div class="kpi-body"><div class="kpi-label">Pending</div><div class="kpi-value">${formatCurrency(summary.pending)}</div></div></div>
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(239,68,68,.15);color:#ef4444;"><i class="fa-solid fa-circle-exclamation"></i></div><div class="kpi-body"><div class="kpi-label">Overdue</div><div class="kpi-value">${formatCurrency(summary.overdue)}</div></div></div>
</div>

<!-- Invoice Table -->
<div class="glass-card">
  <div class="table-head" style="display:grid;grid-template-columns:150px 1.4fr 1fr 100px 120px 120px 120px;padding:10px 16px;font-size:11px;color:var(--text-muted);font-weight:600;text-transform:uppercase;letter-spacing:.06em;">
    <span>Invoice #</span><span>Client</span><span>Project</span><span>Status</span><span>Amount</span><span>Due Date</span><span>Actions</span>
  </div>
  ${invoices.map(i=>`
    <div class="table-row" style="display:grid;grid-template-columns:150px 1.4fr 1fr 100px 120px 120px 120px;padding:14px 16px;border-bottom:1px solid var(--glass-border-subtle);align-items:center;cursor:pointer;" onclick="showInvoiceDetail(${i.id})">
      <div style="font-weight:700;font-family:monospace;color:#3b82f6;">${i.invoice_number}</div>
      <div style="display:flex;align-items:center;gap:8px;">
        <div class="user-avatar" style="background:#3b82f6;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-size:10px;">${i.client_avatar||initials(i.client_name)}</div>
        <span>${i.client_name||'—'}</span>
      </div>
      <div style="font-size:12px;color:var(--text-muted);">${i.project_id?'Linked':'—'}</div>
      <div><span class="${getStatusBadge(i.status)}">${i.status}</span></div>
      <div style="font-weight:700;color:#3b82f6;">${formatCurrency(i.total)}</div>
      <div style="font-size:12px;${i.status==='Overdue'?'color:#ef4444;font-weight:600;':''}">${fmtDate(i.due_date)}</div>
      <div onclick="event.stopPropagation()" style="display:flex;gap:6px;">
        ${i.status==='Pending'?`<button class="btn" style="padding:4px 8px;font-size:11px;background:rgba(16,185,129,.1);color:#10b981;" onclick="markInvoicePaid(${i.id})">Mark Paid</button>`:''}
        <button class="icon-btn" onclick="editInvoice(${i.id})"><i class="fa-solid fa-pen"></i></button>
        <button class="icon-btn" style="color:#ef4444;" onclick="deleteInvoice(${i.id})"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>`).join('')}
  ${!invoices.length?`<div class="empty-state"><i class="fa-solid fa-file-invoice"></i><p>No invoices</p></div>`:''}
</div>`;
  } catch(e) { document.getElementById('pageContent').innerHTML=`<div class="empty-state"><p>${e.message}</p></div>`; }
};

async function showInvoiceDetail(id) {
  const inv = await API.get(`/invoices/${id}`);
  const services = Array.isArray(inv.services) ? inv.services : [];
  showModal(`Invoice ${inv.invoice_number}`, `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px;">
      <div><div class="form-label">Client</div><div style="font-weight:600;">${inv.client_name||'—'}</div></div>
      <div><div class="form-label">Status</div><span class="${getStatusBadge(inv.status)}">${inv.status}</span></div>
      <div><div class="form-label">Issued</div><div>${fmtDate(inv.issued_date)}</div></div>
      <div><div class="form-label">Due</div><div style="${inv.status==='Overdue'?'color:#ef4444;font-weight:600;':''}">${fmtDate(inv.due_date)}</div></div>
      <div><div class="form-label">Amount</div><div>${formatCurrency(inv.amount)}</div></div>
      <div><div class="form-label">Tax</div><div>${formatCurrency(inv.tax)}</div></div>
      <div style="grid-column:1/-1;border-top:1px solid var(--glass-border-subtle);padding-top:12px;"><div class="form-label">Total</div><div style="font-size:24px;font-weight:800;color:#3b82f6;">${formatCurrency(inv.total)}</div></div>
    </div>
    ${services.length?`<div class="form-group"><div class="form-label">Services</div><div style="display:flex;gap:6px;flex-wrap:wrap;">${services.map(s=>`<span class="badge badge-info">${typeof s==='object'?s.name:s}</span>`).join('')}</div></div>`:''}
    ${inv.notes?`<div class="form-group"><div class="form-label">Notes</div><p style="color:var(--text-muted);font-size:13px;">${inv.notes}</p></div>`:''}
    <div class="modal-footer">
      ${inv.status!=='Paid'?`<button class="btn btn-primary" onclick="markInvoicePaid(${id})"><i class="fa-solid fa-check"></i> Mark Paid</button>`:''}
      <button class="btn btn-secondary" onclick="editInvoice(${id})"><i class="fa-solid fa-pen"></i> Edit</button>
      <button class="btn" style="background:rgba(239,68,68,.1);color:#ef4444;" onclick="deleteInvoice(${id})"><i class="fa-solid fa-trash"></i></button>
    </div>`);
}

function showAddInvoiceModal(data={}) {
  const isEdit = !!data.id;
  const today = new Date().toISOString().split('T')[0];
  const due = new Date(Date.now()+15*864e5).toISOString().split('T')[0];
  showModal(isEdit?`Edit ${data.invoice_number}`:'New Invoice', `
    <div class="form-grid">
      <div class="form-group"><label class="form-label">Client *</label>
        <select class="form-control" id="invClient">
          <option value="">Select client</option>
          ${STATE.clients.map(c=>`<option value="${c.id}"${c.id===data.client_id?' selected':''}>${c.name}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Project</label>
        <select class="form-control" id="invProject">
          <option value="">None</option>
          ${STATE.projects.map(p=>`<option value="${p.id}"${p.id===data.project_id?' selected':''}>${p.name}</option>`).join('')}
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
      <div class="form-group"><label class="form-label">Amount (₹) *</label><input class="form-control" id="invAmount" type="number" value="${data.amount||''}" /></div>
      <div class="form-group"><label class="form-label">Tax (₹)</label><input class="form-control" id="invTax" type="number" value="${data.tax||0}" /></div>
      <div class="form-group"><label class="form-label">Issue Date</label><input class="form-control" id="invIssued" type="date" value="${data.issued_date||today}" /></div>
      <div class="form-group"><label class="form-label">Due Date</label><input class="form-control" id="invDue" type="date" value="${data.due_date||due}" /></div>
    </div>
    <div class="form-group"><label class="form-label">Services (comma-separated)</label><input class="form-control" id="invServices" value="${Array.isArray(data.services)?data.services.map(s=>typeof s==='object'?s.name:s).join(', '):''}" placeholder="Website Design, SEO..." /></div>
    <div class="form-group"><label class="form-label">Notes</label><textarea class="form-control" id="invNotes" rows="2">${data.notes||''}</textarea></div>
    <div class="modal-footer">
      <button class="btn btn-primary" onclick="${isEdit?`submitEditInvoice(${data.id})`:'submitAddInvoice()'}">${isEdit?'Update':'Create Invoice'}</button>
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
    </div>`);
}

async function submitAddInvoice() {
  const amount = parseFloat(document.getElementById('invAmount').value)||0;
  const tax = parseFloat(document.getElementById('invTax').value)||0;
  const body = { client_id:parseInt(document.getElementById('invClient').value)||null, project_id:parseInt(document.getElementById('invProject').value)||null, type:document.getElementById('invType').value, status:document.getElementById('invStatus').value, amount, tax, issued_date:document.getElementById('invIssued').value, due_date:document.getElementById('invDue').value, services:document.getElementById('invServices').value.split(',').map(s=>s.trim()).filter(Boolean), notes:document.getElementById('invNotes').value.trim() };
  if (!body.client_id) return showToast('Client required','error');
  if (!amount) return showToast('Amount required','error');
  await API.post('/invoices', body); showToast('Invoice created!'); closeModal(); pages.invoices();
}

async function editInvoice(id) {
  const inv = await API.get(`/invoices/${id}`); closeModal(); showAddInvoiceModal(inv);
}

async function submitEditInvoice(id) {
  const amount = parseFloat(document.getElementById('invAmount').value)||0;
  const tax = parseFloat(document.getElementById('invTax').value)||0;
  const body = { status:document.getElementById('invStatus').value, amount, tax, due_date:document.getElementById('invDue').value, services:document.getElementById('invServices').value.split(',').map(s=>s.trim()).filter(Boolean), notes:document.getElementById('invNotes').value.trim() };
  await API.put(`/invoices/${id}`, body); showToast('Invoice updated!'); closeModal(); pages.invoices();
}

async function markInvoicePaid(id) {
  const inv = await API.get(`/invoices/${id}`);
  const body = { ...inv, status:'Paid', services:Array.isArray(inv.services)?inv.services:[] };
  await API.put(`/invoices/${id}`, body); showToast('Invoice marked as Paid!'); closeModal(); pages.invoices();
}

async function deleteInvoice(id) {
  if (!confirm('Delete this invoice?')) return;
  await API.del(`/invoices/${id}`); showToast('Invoice deleted'); closeModal(); pages.invoices();
}

// ── REPORTS PAGE ──────────────────────────────────────────────
pages.reports = async function() {
  try {
    const data = await API.get('/reports/overview');
    const funnel = data.leadFunnel || [];
    const maxCount = Math.max(...funnel.map(f=>f.count), 1);
    document.getElementById('pageContent').innerHTML = `
<div class="kpi-row" style="margin-bottom:20px;">
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(59,130,246,.15);color:#3b82f6;"><i class="fa-solid fa-percent"></i></div><div class="kpi-body"><div class="kpi-label">Lead Conversion Rate</div><div class="kpi-value">${data.conversionRate}%</div></div></div>
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(16,185,129,.15);color:#10b981;"><i class="fa-solid fa-indian-rupee-sign"></i></div><div class="kpi-body"><div class="kpi-label">Total Revenue</div><div class="kpi-value">${formatCurrency((data.revenueByClient||[]).reduce((s,c)=>s+c.revenue,0))}</div></div></div>
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(139,92,246,.15);color:#8b5cf6;"><i class="fa-solid fa-users"></i></div><div class="kpi-body"><div class="kpi-label">Active Team Members</div><div class="kpi-value">${(data.teamProductivity||[]).length}</div></div></div>
  <div class="kpi-card glass-card"><div class="kpi-icon" style="background:rgba(245,158,11,.15);color:#f59e0b;"><i class="fa-solid fa-bullhorn"></i></div><div class="kpi-body"><div class="kpi-label">Campaigns Tracked</div><div class="kpi-value">${(data.campaignPerformance||[]).length}</div></div></div>
</div>

<div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:20px;">

  <!-- Lead Funnel -->
  <div class="glass-card">
    <div class="card-header"><h3 class="card-title"><i class="fa-solid fa-funnel"></i> Lead Funnel</h3></div>
    <div style="padding:8px 0;">
      ${funnel.map(f=>{
        const colors = {'New Lead':'#3b82f6','Contacted':'#06b6d4','Qualified':'#8b5cf6','Proposal Sent':'#f59e0b','Negotiation':'#f97316','Won':'#10b981','Lost':'#ef4444'};
        const pct = Math.round((f.count/maxCount)*100);
        return `<div style="display:flex;align-items:center;gap:10px;padding:8px 16px;">
          <div style="width:110px;font-size:12px;color:var(--text-muted);text-align:right;">${f.status}</div>
          <div style="flex:1;height:20px;background:var(--glass-border-subtle);border-radius:4px;overflow:hidden;">
            <div style="height:100%;width:${pct}%;background:${colors[f.status]||'#3b82f6'};border-radius:4px;display:flex;align-items:center;justify-content:flex-end;padding-right:6px;font-size:10px;color:#fff;font-weight:700;transition:width .5s;">${f.count}</div>
          </div>
          <div style="width:60px;font-size:11px;text-align:right;">${formatCurrency(f.value)}</div>
        </div>`;
      }).join('')}
    </div>
  </div>

  <!-- Revenue by Client -->
  <div class="glass-card">
    <div class="card-header"><h3 class="card-title"><i class="fa-solid fa-building"></i> Revenue by Client</h3></div>
    ${(data.revenueByClient||[]).length ? `
    <div>
      ${data.revenueByClient.map((c,i)=>`
        <div style="display:flex;align-items:center;gap:10px;padding:10px 16px;border-bottom:1px solid var(--glass-border-subtle);">
          <div style="width:24px;height:24px;border-radius:50%;background:#3b82f6;display:flex;align-items:center;justify-content:center;color:#fff;font-size:10px;font-weight:700;">${c.avatar||initials(c.name)}</div>
          <div style="flex:1;font-size:13px;">${c.name}</div>
          <div style="font-weight:700;color:#10b981;">${formatCurrency(c.revenue)}</div>
        </div>`).join('')}
    </div>` : '<div class="empty-state" style="padding:24px;"><p>No revenue data yet</p></div>'}
  </div>
</div>

<div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">

  <!-- Team Productivity -->
  <div class="glass-card">
    <div class="card-header"><h3 class="card-title"><i class="fa-solid fa-users-gear"></i> Team Productivity</h3></div>
    <div class="table-head" style="display:grid;grid-template-columns:1.4fr 1fr 80px 80px;padding:8px 16px;font-size:11px;color:var(--text-muted);font-weight:600;text-transform:uppercase;">
      <span>Member</span><span>Role</span><span>Tasks</span><span>Hours</span>
    </div>
    ${(data.teamProductivity||[]).map(u=>`
      <div style="display:grid;grid-template-columns:1.4fr 1fr 80px 80px;padding:10px 16px;border-bottom:1px solid var(--glass-border-subtle);align-items:center;font-size:13px;">
        <div style="display:flex;align-items:center;gap:8px;">${avatar(u.name,u.color)}<span>${u.name}</span></div>
        <div style="color:var(--text-muted);font-size:12px;">${u.role||'—'}</div>
        <div style="font-weight:600;">${u.tasks_done||0}</div>
        <div style="font-weight:700;color:#3b82f6;">${Math.round(u.hours||0)}h</div>
      </div>`).join('') || '<div class="empty-state" style="padding:24px;"><p>No data</p></div>'}
  </div>

  <!-- Campaign Performance -->
  <div class="glass-card">
    <div class="card-header"><h3 class="card-title"><i class="fa-solid fa-chart-bar"></i> Campaign Performance</h3></div>
    ${(data.campaignPerformance||[]).length ? `
    <div class="table-head" style="display:grid;grid-template-columns:1.4fr 100px 80px 80px;padding:8px 16px;font-size:11px;color:var(--text-muted);font-weight:600;text-transform:uppercase;">
      <span>Campaign</span><span>Platform</span><span>Conv.</span><span>ROAS</span>
    </div>
    ${data.campaignPerformance.map(c=>`
      <div style="display:grid;grid-template-columns:1.4fr 100px 80px 80px;padding:10px 16px;border-bottom:1px solid var(--glass-border-subtle);align-items:center;font-size:13px;">
        <div style="font-weight:500;">${c.name}</div>
        <div><i class="${getPlatformIcon(c.platform)}" style="margin-right:4px;"></i>${c.platform}</div>
        <div style="font-weight:600;color:#10b981;">${c.conversions||0}</div>
        <div style="font-weight:700;">${c.roas||0}x</div>
      </div>`).join('')}` : '<div class="empty-state" style="padding:24px;"><p>No campaign data yet</p></div>'}
  </div>
</div>`;
  } catch(e) { document.getElementById('pageContent').innerHTML=`<div class="empty-state"><p>${e.message}</p></div>`; }
};

// ── AUTOMATION PAGE ───────────────────────────────────────────
pages.automation = async function() {
  try {
    const automations = await API.get('/automations');
    const triggerLabels = { 'lead_created':'New Lead Created','lead_won':'Lead Won','task_overdue':'Task Overdue','invoice_overdue':'Invoice Overdue','project_completed':'Project Completed' };
    const actionLabels = { 'assign_lead':'Auto-Assign Lead','create_project':'Create Project','send_notification':'Send Notification','create_invoice':'Create Invoice','send_email':'Send Email' };
    document.getElementById('pageContent').innerHTML = `
<div class="page-actions">
  <h2 style="font-size:15px;font-weight:600;"><i class="fa-solid fa-bolt"></i> Automation Engine</h2>
  <button class="btn btn-primary" onclick="showAddAutomationModal()"><i class="fa-solid fa-plus"></i> New Automation</button>
</div>

<div class="glass-card">
  <div class="card-header"><h3 class="card-title">Active Automations <span class="badge badge-success" style="margin-left:8px;">${automations.filter(a=>a.active).length} Active</span></h3></div>
  ${automations.map(a=>`
    <div class="table-row" style="display:flex;align-items:center;gap:16px;padding:16px;border-bottom:1px solid var(--glass-border-subtle);">
      <div style="width:40px;height:40px;border-radius:10px;background:${a.active?'rgba(59,130,246,.15)':'var(--glass-border-subtle)'};display:flex;align-items:center;justify-content:center;color:${a.active?'#3b82f6':'var(--text-muted)'};font-size:16px;flex-shrink:0;">
        <i class="fa-solid fa-bolt"></i>
      </div>
      <div style="flex:1;">
        <div style="font-weight:600;">${a.name}</div>
        <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
          When: <strong>${triggerLabels[a.trigger_event]||a.trigger_event}</strong> → Then: <strong>${actionLabels[a.action]||a.action}</strong>
        </div>
        <div style="font-size:11px;color:var(--text-muted);margin-top:2px;">${a.description||''} · Ran ${a.runs||0} times</div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;">
        <label class="toggle-switch" style="position:relative;display:inline-block;width:44px;height:24px;cursor:pointer;">
          <input type="checkbox" ${a.active?'checked':''} onchange="toggleAutomation(${a.id},this.checked)" style="opacity:0;width:0;height:0;">
          <span style="position:absolute;inset:0;border-radius:12px;background:${a.active?'#3b82f6':'var(--glass-border)'};transition:.3s;"></span>
          <span style="position:absolute;top:3px;left:${a.active?'23px':'3px'};width:18px;height:18px;border-radius:50%;background:#fff;transition:.3s;"></span>
        </label>
        <button class="icon-btn" style="color:#ef4444;" onclick="deleteAutomation(${a.id})"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>`).join('')}
  ${!automations.length?`<div class="empty-state"><i class="fa-solid fa-bolt"></i><p>No automations yet. Create your first one!</p></div>`:''}
</div>`;
  } catch(e) { document.getElementById('pageContent').innerHTML=`<div class="empty-state"><p>${e.message}</p></div>`; }
};

function showAddAutomationModal() {
  showModal('New Automation', `
    <div class="form-group"><label class="form-label">Name *</label><input class="form-control" id="autoName" placeholder="Auto-assign new leads" /></div>
    <div class="form-group"><label class="form-label">Description</label><input class="form-control" id="autoDesc" placeholder="Brief description" /></div>
    <div class="form-grid">
      <div class="form-group"><label class="form-label">Trigger *</label>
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
      <button class="btn btn-primary" onclick="submitAddAutomation()"><i class="fa-solid fa-bolt"></i> Create</button>
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
    </div>`);
}

async function submitAddAutomation() {
  const body = { name:document.getElementById('autoName').value.trim(), description:document.getElementById('autoDesc').value.trim(), trigger_event:document.getElementById('autoTrigger').value, action:document.getElementById('autoAction').value, active:true };
  if (!body.name) return showToast('Name required','error');
  await API.post('/automations', body); showToast('Automation created!'); closeModal(); pages.automation();
}

async function toggleAutomation(id, active) {
  await API.patch(`/automations/${id}/toggle`);
  showToast(active ? 'Automation enabled' : 'Automation disabled');
}

async function deleteAutomation(id) {
  if (!confirm('Delete this automation?')) return;
  await API.del(`/automations/${id}`); showToast('Automation deleted'); pages.automation();
}

// ── AI ASSISTANT PAGE ─────────────────────────────────────────
pages.ai = async function() {
  document.getElementById('pageContent').innerHTML = `
<div class="glass-card" style="max-width:760px;margin:0 auto;">
  <div class="card-header">
    <h3 class="card-title"><i class="fa-solid fa-sparkles" style="color:#8b5cf6;"></i> AI Assistant</h3>
    <span class="badge badge-success">Online</span>
  </div>
  <div id="aiChat" style="min-height:320px;max-height:480px;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:12px;">
    <div class="ai-bubble ai-bot">
      <div class="ai-icon"><i class="fa-solid fa-sparkles"></i></div>
      <div class="ai-text">Hi! I'm your Digital Paaji AI Assistant. Ask me about your leads, campaigns, projects, revenue, or team performance. Try: <em>"How many leads this month?"</em> or <em>"Show overdue invoices"</em></div>
    </div>
  </div>
  <div style="padding:16px;border-top:1px solid var(--glass-border-subtle);">
    <div style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap;">
      ${['Leads this month','Active projects','Overdue invoices','Revenue summary','Team hours'].map(q=>`<button class="filter-chip" onclick="sendAIQuery('${q}')">${q}</button>`).join('')}
    </div>
    <div style="display:flex;gap:8px;">
      <input class="form-control" id="aiInput" placeholder="Ask anything about your CRM data..." style="flex:1;" onkeydown="if(event.key==='Enter')sendAIQuery()" />
      <button class="btn btn-primary" onclick="sendAIQuery()"><i class="fa-solid fa-paper-plane"></i></button>
    </div>
  </div>
</div>`;
};

async function sendAIQuery(query) {
  const input = document.getElementById('aiInput');
  const q = query || (input ? input.value.trim() : '');
  if (!q) return;
  if (input) input.value = '';
  const chat = document.getElementById('aiChat');
  chat.innerHTML += `<div class="ai-bubble ai-user"><div class="ai-text">${q}</div></div>`;
  chat.innerHTML += `<div class="ai-bubble ai-bot" id="aiTyping"><div class="ai-icon"><i class="fa-solid fa-sparkles"></i></div><div class="ai-text"><span class="typing-dots">Thinking...</span></div></div>`;
  chat.scrollTop = chat.scrollHeight;

  try {
    // Smart query routing based on keywords
    const lower = q.toLowerCase();
    let answer = '';

    if (lower.includes('lead')) {
      const leads = await API.get('/leads');
      const stats = await API.get('/dashboard/stats');
      const won = leads.filter(l=>l.status==='Won').length;
      const rate = leads.length > 0 ? ((won/leads.length)*100).toFixed(1) : 0;
      answer = `📊 <strong>Lead Summary:</strong><br>• Total Leads: ${leads.length}<br>• This Month: ${stats.leadsThisMonth}<br>• Converted: ${stats.leadsConverted}<br>• Won: ${won} (${rate}% conversion rate)<br>• Latest: ${leads[0]?.name||'—'} from ${leads[0]?.company||'—'}`;
    } else if (lower.includes('invoice') || lower.includes('overdue')) {
      const inv = await API.get('/invoices/stats/summary');
      const overdue = await API.get('/invoices?status=Overdue');
      answer = `💰 <strong>Invoice Summary:</strong><br>• Total: ${formatCurrency(inv.total)}<br>• Paid: ${formatCurrency(inv.paid)}<br>• Pending: ${formatCurrency(inv.pending)}<br>• Overdue: ${formatCurrency(inv.overdue)} (${overdue.length} invoices)`;
    } else if (lower.includes('project')) {
      const projects = await API.get('/projects');
      const active = projects.filter(p=>p.status==='In Progress').length;
      const done = projects.filter(p=>p.status==='Completed').length;
      answer = `📁 <strong>Project Summary:</strong><br>• Total Projects: ${projects.length}<br>• In Progress: ${active}<br>• Completed: ${done}<br>• Planning: ${projects.filter(p=>p.status==='Planning').length}`;
    } else if (lower.includes('revenue') || lower.includes('money')) {
      const stats = await API.get('/dashboard/stats');
      const inv = await API.get('/invoices/stats/summary');
      answer = `💵 <strong>Revenue Summary:</strong><br>• This Month: ${formatCurrency(stats.revenue)}<br>• Total Paid: ${formatCurrency(inv.paid)}<br>• Pending Collection: ${formatCurrency(inv.pending)}<br>• Overdue: ${formatCurrency(inv.overdue)}`;
    } else if (lower.includes('team') || lower.includes('hour')) {
      const workload = await API.get('/dashboard/team-workload');
      const totalH = workload.reduce((s,u)=>s+(u.hours||0),0);
      answer = `👥 <strong>Team Summary:</strong><br>${workload.map(u=>`• ${u.name}: ${Math.round(u.hours||0)}h (${u.tasks} tasks)`).join('<br>')}<br><br>Total: ${Math.round(totalH)}h this month`;
    } else if (lower.includes('campaign')) {
      const cams = await API.get('/campaigns');
      const active = cams.filter(c=>c.status==='Active');
      const totalImpr = cams.reduce((s,c)=>s+(c.impressions||0),0);
      answer = `📣 <strong>Campaign Summary:</strong><br>• Total Campaigns: ${cams.length}<br>• Active: ${active.length}<br>• Total Impressions: ${formatNumber(totalImpr)}<br>• Total Conversions: ${cams.reduce((s,c)=>s+(c.conversions||0),0)}`;
    } else if (lower.includes('client')) {
      const clients = await API.get('/clients');
      const active = clients.filter(c=>c.status==='Active');
      answer = `🏢 <strong>Client Summary:</strong><br>• Total Clients: ${clients.length}<br>• Active: ${active.length}<br>• Monthly Value: ${formatCurrency(active.reduce((s,c)=>s+(c.monthly_value||0),0))}`;
    } else {
      const stats = await API.get('/dashboard/stats');
      answer = `📊 <strong>CRM Overview:</strong><br>• Leads This Month: ${stats.leadsThisMonth}<br>• Converted: ${stats.leadsConverted}<br>• Active Projects: ${stats.activeProjects}<br>• Revenue: ${formatCurrency(stats.revenue)}<br>• Team Hours: ${Math.round(stats.teamHoursBilled||0)}h<br><br>Ask me about leads, projects, invoices, campaigns, revenue, or team hours!`;
    }

    document.getElementById('aiTyping').outerHTML = `<div class="ai-bubble ai-bot"><div class="ai-icon"><i class="fa-solid fa-sparkles"></i></div><div class="ai-text">${answer}</div></div>`;
    chat.scrollTop = chat.scrollHeight;
  } catch(e) {
    document.getElementById('aiTyping').outerHTML = `<div class="ai-bubble ai-bot"><div class="ai-icon"><i class="fa-solid fa-sparkles"></i></div><div class="ai-text">Sorry, I couldn't fetch that data right now. Please try again.</div></div>`;
  }
}

// ── SETTINGS PAGE ─────────────────────────────────────────────
pages.settings = async function(tab='users') {
  try {
    const users = await API.get('/settings/users');
    const roles = ['Super Admin','Admin','Relationship Manager','Project Manager','Designer','Ads Specialist','Content Manager','Finance','Client','Freelancer'];
    document.getElementById('pageContent').innerHTML = `
<div class="tab-bar" style="margin-bottom:20px;">
  <button class="tab-btn${tab==='users'?' active':''}" onclick="pages.settings('users')">Users & Roles</button>
  <button class="tab-btn${tab==='general'?' active':''}" onclick="pages.settings('general')">General</button>
  <button class="tab-btn${tab==='integrations'?' active':''}" onclick="pages.settings('integrations')">Integrations</button>
</div>
${tab==='users' ? `
<div class="page-actions" style="margin-bottom:16px;">
  <h3 style="font-size:15px;font-weight:600;">Team Members</h3>
  <button class="btn btn-primary" onclick="showAddUserModal()"><i class="fa-solid fa-plus"></i> Add User</button>
</div>
<div class="glass-card">
  <div class="table-head" style="display:grid;grid-template-columns:1fr 1.5fr 1.5fr 120px 80px 80px;padding:10px 16px;font-size:11px;color:var(--text-muted);font-weight:600;text-transform:uppercase;">
    <span>Member</span><span>Email</span><span>Role</span><span>Status</span><span>Joined</span><span>Actions</span>
  </div>
  ${users.map(u=>`
    <div class="table-row" style="display:grid;grid-template-columns:1fr 1.5fr 1.5fr 120px 80px 80px;padding:14px 16px;border-bottom:1px solid var(--glass-border-subtle);align-items:center;">
      <div style="display:flex;align-items:center;gap:10px;">${avatar(u.name,u.color)}<span style="font-weight:600;">${u.name}</span></div>
      <div style="font-size:13px;color:var(--text-muted);">${u.email}</div>
      <div><span class="badge badge-info" style="font-size:11px;">${u.role}</span></div>
      <div><span class="${u.active?'badge badge-success':'badge badge-secondary'}">${u.active?'Active':'Inactive'}</span></div>
      <div style="font-size:12px;color:var(--text-muted);">${fmtDate(u.created_at)}</div>
      <div style="display:flex;gap:6px;">
        <button class="icon-btn" onclick="showEditUserModal(${JSON.stringify(u).replace(/"/g,'&quot;')})"><i class="fa-solid fa-pen"></i></button>
        <button class="icon-btn" style="color:#ef4444;" onclick="deleteUser(${u.id})"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>`).join('')}
</div>` : tab==='general' ? `
<div class="glass-card">
  <div class="card-header"><h3 class="card-title"><i class="fa-solid fa-gear"></i> General Settings</h3></div>
  <div style="padding:16px;display:flex;flex-direction:column;gap:16px;">
    <div class="form-group"><label class="form-label">Agency Name</label><input class="form-control" id="settName" value="Digital Paaji" /></div>
    <div class="form-group"><label class="form-label">Invoice Prefix</label><input class="form-control" id="settPrefix" value="INV-" style="max-width:200px;" /></div>
    <div class="form-group"><label class="form-label">Currency</label><select class="form-control" style="max-width:200px;"><option>INR (₹)</option><option>USD ($)</option><option>EUR (€)</option></select></div>
    <button class="btn btn-primary" style="max-width:160px;" onclick="showToast('Settings saved!')"><i class="fa-solid fa-save"></i> Save Settings</button>
  </div>
</div>` : `
<div class="glass-card">
  <div class="card-header"><h3 class="card-title"><i class="fa-solid fa-plug"></i> Integrations</h3></div>
  <div style="padding:16px;display:flex;flex-direction:column;gap:12px;">
    ${[{name:'WhatsApp Business',icon:'fa-brands fa-whatsapp',color:'#25d366',status:'Connect'},{name:'Google Workspace',icon:'fa-brands fa-google',color:'#4285f4',status:'Connect'},{name:'Slack',icon:'fa-brands fa-slack',color:'#4a154b',status:'Connect'},{name:'Razorpay Payments',icon:'fa-solid fa-credit-card',color:'#528ff5',status:'Connect'},{name:'Mailchimp',icon:'fa-solid fa-envelope',color:'#ffe01b',status:'Connect'}].map(int=>`
      <div style="display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--glass-border-subtle);">
        <div style="width:36px;height:36px;border-radius:8px;background:${int.color}22;display:flex;align-items:center;justify-content:center;color:${int.color};font-size:16px;"><i class="${int.icon}"></i></div>
        <span style="flex:1;font-weight:500;">${int.name}</span>
        <button class="btn btn-secondary" style="padding:6px 14px;font-size:12px;">${int.status}</button>
      </div>`).join('')}
  </div>
</div>`}`;
  } catch(e) { document.getElementById('pageContent').innerHTML=`<div class="empty-state"><p>${e.message}</p></div>`; }
};

function showAddUserModal(data={}) {
  const isEdit = !!data.id;
  const roles = ['Super Admin','Admin','Relationship Manager','Project Manager','Designer','Ads Specialist','Content Manager','Finance','Client','Freelancer'];
  showModal(isEdit?'Edit User':'Add Team Member', `
    <div class="form-grid">
      <div class="form-group"><label class="form-label">Full Name *</label><input class="form-control" id="uName" value="${data.name||''}" /></div>
      <div class="form-group"><label class="form-label">Email *</label><input class="form-control" id="uEmail" type="email" value="${data.email||''}" /></div>
      <div class="form-group"><label class="form-label">Role</label>
        <select class="form-control" id="uRole">
          ${roles.map(r=>`<option${r===data.role?' selected':''}>${r}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Color</label><input class="form-control" id="uColor" type="color" value="${data.color||'#3b82f6'}" /></div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-primary" onclick="${isEdit?`submitEditUser(${data.id})`:'submitAddUser()'}">${isEdit?'Update':'Add Member'}</button>
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
    </div>`);
}

function showEditUserModal(data) { showAddUserModal(data); }

async function submitAddUser() {
  const body = { name:document.getElementById('uName').value.trim(), email:document.getElementById('uEmail').value.trim(), role:document.getElementById('uRole').value, color:document.getElementById('uColor').value };
  if (!body.name || !body.email) return showToast('Name and email required','error');
  await API.post('/settings/users', body); showToast('User added!'); closeModal(); pages.settings('users');
}

async function submitEditUser(id) {
  const body = { name:document.getElementById('uName').value.trim(), email:document.getElementById('uEmail').value.trim(), role:document.getElementById('uRole').value, color:document.getElementById('uColor').value, active:true };
  await API.put(`/settings/users/${id}`, body); showToast('User updated!'); closeModal(); pages.settings('users');
}

async function deleteUser(id) {
  if (!confirm('Remove this user?')) return;
  await API.del(`/settings/users/${id}`); showToast('User removed'); pages.settings('users');
}

// ── INITIALIZATION ────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', async () => {
  // Navigation
  document.querySelectorAll('.nav-item[data-page]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      navigate(link.dataset.page);
    });
  });

  // Sidebar toggle
  const toggle = document.getElementById('sidebarToggle');
  const sidebar = document.getElementById('sidebar');
  if (toggle && sidebar) {
    toggle.addEventListener('click', () => sidebar.classList.toggle('collapsed'));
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
    globalSearch.addEventListener('input', async (e) => {
      const q = e.target.value.trim();
      if (q.length < 2) return;
      if (STATE.currentPage === 'leads') searchLeads(q, 'All');
    });
  }

  // Load base state (clients, projects, users for dropdowns)
  await loadBaseState();

  // Update nav badges
  try {
    const stats = await API.get('/dashboard/stats');
    const nbLeads = document.getElementById('nb-leads');
    const nbInv = document.getElementById('nb-invoices');
    if (nbLeads) nbLeads.textContent = stats.leadsThisMonth || '0';
    if (nbInv && stats.overdueInvoices > 0) {
      nbInv.textContent = stats.overdueInvoices;
      nbInv.style.display = '';
    }
  } catch(e) {}

  // Navigate to dashboard
  navigate('dashboard');
});
