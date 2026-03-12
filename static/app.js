/* ============================================================
   DIGITAL PAAJI CRM - Main Application
   ============================================================ */

// ---- MOCK DATA ----
const DATA = {
  stats: {
    leadsThisMonth: 47,
    leadsConverted: 18,
    activeProjects: 23,
    pendingApprovals: 9,
    revenue: 842000,
    revenueGrowth: 18.4
  },
  leads: [
    { id: 1, name: "Arjun Mehta", company: "ZestBrand Co.", email: "arjun@zestbrand.com", phone: "+91 98100 11223", service: "Social Media + Reels", source: "Website", budget: 45000, status: "Qualified", date: "2026-03-01", notes: "Very interested in Meta Ads package" },
    { id: 2, name: "Priya Sharma", company: "TechNova Ltd", email: "priya@technova.in", phone: "+91 99001 22334", service: "Google Ads", source: "WhatsApp", budget: 80000, status: "Proposal Sent", date: "2026-03-02", notes: "Budget is flexible, targeting e-commerce" },
    { id: 3, name: "Rahul Verma", company: "GreenLeaf Organics", email: "rahul@greenleaf.com", phone: "+91 97001 33445", service: "Website + SEO", source: "Referral", budget: 120000, status: "Negotiation", date: "2026-03-03", notes: "Wants full digital overhaul" },
    { id: 4, name: "Sneha Kapoor", company: "ModaFashion", email: "sneha@modafashion.in", phone: "+91 88001 44556", service: "Reels Production", source: "Instagram", budget: 30000, status: "New Lead", date: "2026-03-04", notes: "Startup, needs content strategy" },
    { id: 5, name: "Vikram Singh", company: "AutoDeal Hub", email: "vikram@autodealhub.com", phone: "+91 90001 55667", service: "Meta Ads", source: "LinkedIn", budget: 95000, status: "Contacted", date: "2026-03-05", notes: "Running Google Ads already" },
    { id: 6, name: "Ananya Roy", company: "HealthPlus Clinic", email: "ananya@healthplus.in", phone: "+91 91001 66778", service: "Social Media Management", source: "Website", budget: 25000, status: "Won", date: "2026-02-20", notes: "Converted to client - monthly retainer" },
    { id: 7, name: "Karan Bhatia", company: "EduSpark Academy", email: "karan@eduspark.in", phone: "+91 92001 77889", service: "Google Ads + Landing Page", source: "Referral", budget: 60000, status: "Lost", date: "2026-02-18", notes: "Went with a competitor" },
    { id: 8, name: "Meera Nair", company: "Bloom Interiors", email: "meera@bloominteriors.in", phone: "+91 93001 88990", service: "Brand Identity + Social", source: "Instagram", budget: 55000, status: "Qualified", date: "2026-03-06", notes: "Interior design brand, premium market" },
    { id: 9, name: "Rohan Das", company: "FoodieBox", email: "rohan@foodiebox.in", phone: "+91 94001 99001", service: "Reels + Meta Ads", source: "WhatsApp", budget: 40000, status: "Contacted", date: "2026-03-07", notes: "D2C food brand, needs organic + paid" },
    { id: 10, name: "Divya Agarwal", company: "WellnessWave", email: "divya@wellnesswave.in", phone: "+91 95001 00112", service: "Full Digital Package", source: "Website", budget: 150000, status: "Proposal Sent", date: "2026-03-08", notes: "Wellness app, wants aggressive growth" }
  ],
  clients: [
    { id: 1, name: "HealthPlus Clinic", contact: "Ananya Roy", email: "ananya@healthplus.in", phone: "+91 91001 66778", services: ["Social Media", "Content"], status: "Active", since: "Jan 2025", monthlyValue: 25000, projects: 3, avatar: "HC" },
    { id: 2, name: "AutoDeal Hub", contact: "Vikram Singh", email: "vikram@autodealhub.com", phone: "+91 90001 55667", services: ["Meta Ads", "Google Ads"], status: "Active", since: "Oct 2024", monthlyValue: 95000, projects: 2, avatar: "AD" },
    { id: 3, name: "ZestBrand Co.", contact: "Arjun Mehta", email: "arjun@zestbrand.com", phone: "+91 98100 11223", services: ["Social Media", "Reels", "Brand"], status: "Active", since: "Dec 2024", monthlyValue: 55000, projects: 4, avatar: "ZB" },
    { id: 4, name: "TechNova Ltd", contact: "Priya Sharma", email: "priya@technova.in", phone: "+91 99001 22334", services: ["Google Ads", "SEO"], status: "Active", since: "Feb 2025", monthlyValue: 80000, projects: 1, avatar: "TN" },
    { id: 5, name: "Bloom Interiors", contact: "Meera Nair", email: "meera@bloominteriors.in", phone: "+91 93001 88990", services: ["Brand", "Social Media"], status: "On Hold", since: "Nov 2024", monthlyValue: 35000, projects: 2, avatar: "BI" },
    { id: 6, name: "EduSpark Academy", contact: "Karan Bhatia", email: "karan@eduspark.in", phone: "+91 92001 77889", services: ["Google Ads", "Website"], status: "Active", since: "Mar 2025", monthlyValue: 60000, projects: 1, avatar: "EA" }
  ],
  projects: [
    { id: 1, name: "HealthPlus Social Media Q1", client: "HealthPlus Clinic", type: "Social Media", status: "In Progress", progress: 68, deadline: "2026-03-31", team: ["SK", "RK", "PM"], budget: 75000, tasks: 24, completed: 16, priority: "High" },
    { id: 2, name: "AutoDeal Meta Ads Campaign", client: "AutoDeal Hub", type: "Paid Ads", status: "In Progress", progress: 45, deadline: "2026-04-15", team: ["VR", "SK"], budget: 285000, tasks: 18, completed: 8, priority: "Critical" },
    { id: 3, name: "ZestBrand Website Redesign", client: "ZestBrand Co.", type: "Web Dev", status: "Review", progress: 85, deadline: "2026-03-20", team: ["AK", "PM", "RK"], budget: 120000, tasks: 32, completed: 27, priority: "High" },
    { id: 4, name: "TechNova Google Ads Setup", client: "TechNova Ltd", type: "Paid Ads", status: "Planning", progress: 15, deadline: "2026-04-30", team: ["VR"], budget: 240000, tasks: 12, completed: 2, priority: "Medium" },
    { id: 5, name: "Bloom Interiors Brand Kit", client: "Bloom Interiors", type: "Branding", status: "On Hold", progress: 30, deadline: "2026-05-15", team: ["AK", "SK"], budget: 45000, tasks: 20, completed: 6, priority: "Low" },
    { id: 6, name: "ZestBrand Reels March", client: "ZestBrand Co.", type: "Content", status: "In Progress", progress: 55, deadline: "2026-03-28", team: ["PM", "RK"], budget: 35000, tasks: 16, completed: 9, priority: "Medium" },
    { id: 7, name: "EduSpark Landing Page", client: "EduSpark Academy", type: "Web Dev", status: "In Progress", progress: 40, deadline: "2026-04-10", team: ["AK"], budget: 55000, tasks: 22, completed: 9, priority: "High" }
  ],
  tasks: [
    { id: 1, title: "Design homepage wireframe", project: "ZestBrand Website Redesign", assignee: "AK", status: "Done", priority: "High", deadline: "2026-03-10", comments: 3 },
    { id: 2, title: "Write ad copies for Meta campaign", project: "AutoDeal Meta Ads Campaign", assignee: "SK", status: "In Progress", priority: "Critical", deadline: "2026-03-12", comments: 5 },
    { id: 3, title: "Create 8 Instagram posts for March", project: "HealthPlus Social Media Q1", assignee: "PM", status: "In Progress", priority: "Medium", deadline: "2026-03-15", comments: 2 },
    { id: 4, title: "Set up Google Ads account structure", project: "TechNova Google Ads Setup", assignee: "VR", status: "Todo", priority: "High", deadline: "2026-03-18", comments: 0 },
    { id: 5, title: "Client approval on logo concepts", project: "Bloom Interiors Brand Kit", assignee: "AK", status: "Review", priority: "Medium", deadline: "2026-03-14", comments: 7 },
    { id: 6, title: "Shoot product reels - Day 1", project: "ZestBrand Reels March", assignee: "RK", status: "Done", priority: "High", deadline: "2026-03-08", comments: 4 },
    { id: 7, title: "Keyword research for TechNova", project: "TechNova Google Ads Setup", assignee: "VR", status: "Todo", priority: "Medium", deadline: "2026-03-20", comments: 1 },
    { id: 8, title: "Build responsive header section", project: "EduSpark Landing Page", assignee: "AK", status: "In Progress", priority: "High", deadline: "2026-03-16", comments: 2 },
    { id: 9, title: "Monthly analytics report - Feb", project: "AutoDeal Meta Ads Campaign", assignee: "SK", status: "Review", priority: "Medium", deadline: "2026-03-11", comments: 6 },
    { id: 10, title: "Caption writing for 12 reels", project: "ZestBrand Reels March", assignee: "PM", status: "In Progress", priority: "Medium", deadline: "2026-03-17", comments: 3 }
  ],
  campaigns: [
    { id: 1, name: "AutoDeal March Sale Push", client: "AutoDeal Hub", platform: "Meta", status: "Active", budget: 85000, spent: 52000, impressions: 842000, clicks: 18400, conversions: 214, ctr: 2.18, roas: 4.2, start: "2026-03-01", end: "2026-03-31" },
    { id: 2, name: "TechNova Lead Gen Campaign", client: "TechNova Ltd", platform: "Google", status: "Active", budget: 60000, spent: 28000, impressions: 320000, clicks: 9800, conversions: 87, ctr: 3.06, roas: 3.8, start: "2026-03-05", end: "2026-04-05" },
    { id: 3, name: "ZestBrand Brand Awareness", client: "ZestBrand Co.", platform: "Meta", status: "Active", budget: 40000, spent: 22000, impressions: 1200000, clicks: 14200, conversions: 0, ctr: 1.18, roas: 0, start: "2026-03-01", end: "2026-03-31" },
    { id: 4, name: "HealthPlus April Campaign", client: "HealthPlus Clinic", platform: "Meta", status: "Scheduled", budget: 30000, spent: 0, impressions: 0, clicks: 0, conversions: 0, ctr: 0, roas: 0, start: "2026-04-01", end: "2026-04-30" },
    { id: 5, name: "EduSpark Admissions Drive", client: "EduSpark Academy", platform: "Google", status: "Paused", budget: 45000, spent: 18000, impressions: 185000, clicks: 6400, conversions: 42, ctr: 3.46, roas: 5.1, start: "2026-02-15", end: "2026-03-15" }
  ],
  invoices: [
    { id: "INV-2026-041", client: "AutoDeal Hub", amount: 95000, status: "Paid", issued: "2026-03-01", due: "2026-03-15", services: ["Meta Ads Management", "Google Ads Management"] },
    { id: "INV-2026-042", client: "ZestBrand Co.", amount: 55000, status: "Paid", issued: "2026-03-01", due: "2026-03-15", services: ["Social Media Management", "Reels Production"] },
    { id: "INV-2026-043", client: "HealthPlus Clinic", amount: 25000, status: "Pending", issued: "2026-03-01", due: "2026-03-20", services: ["Social Media Management"] },
    { id: "INV-2026-044", client: "TechNova Ltd", amount: 80000, status: "Pending", issued: "2026-03-05", due: "2026-03-25", services: ["Google Ads Management", "SEO"] },
    { id: "INV-2026-045", client: "Bloom Interiors", amount: 35000, status: "Overdue", issued: "2026-02-20", due: "2026-03-07", services: ["Brand Identity Design"] },
    { id: "INV-2026-046", client: "EduSpark Academy", amount: 60000, status: "Paid", issued: "2026-03-08", due: "2026-03-22", services: ["Google Ads", "Landing Page"] },
    { id: "INV-2026-047", client: "ZestBrand Co.", amount: 120000, status: "Pending", issued: "2026-03-09", due: "2026-03-30", services: ["Website Redesign"] }
  ],
  timeEntries: [
    { id: 1, user: "Simran Kaur", project: "AutoDeal Meta Ads", task: "Ad copywriting", hours: 3.5, date: "2026-03-09", billable: true },
    { id: 2, user: "Arjun Kumar", project: "ZestBrand Website", task: "Frontend development", hours: 6.0, date: "2026-03-09", billable: true },
    { id: 3, user: "Priya Mehta", project: "HealthPlus Social", task: "Content creation", hours: 4.5, date: "2026-03-09", billable: true },
    { id: 4, user: "Varun Rawat", project: "TechNova Google Ads", task: "Keyword research", hours: 2.5, date: "2026-03-09", billable: true },
    { id: 5, user: "Riya Kapoor", project: "ZestBrand Reels", task: "Video editing", hours: 5.0, date: "2026-03-08", billable: true }
  ],
  team: [
    { name: "Simran Kaur", role: "Super Admin", tasks: 12, hours: 38, avatar: "SK", color: "#3b82f6" },
    { name: "Arjun Kumar", role: "Web Developer", tasks: 8, hours: 42, avatar: "AK", color: "#a855f7" },
    { name: "Priya Mehta", role: "Content Manager", tasks: 15, hours: 35, avatar: "PM", color: "#22c55e" },
    { name: "Varun Rawat", role: "Ads Specialist", tasks: 10, hours: 40, avatar: "VR", color: "#f97316" },
    { name: "Riya Kapoor", role: "Designer", tasks: 11, hours: 37, avatar: "RK", color: "#ec4899" }
  ],
  automations: [
    { id: 1, name: "New Lead Auto-Assign", description: "When a new lead is created, assign it to the next available Relationship Manager", trigger: "Lead Created", action: "Assign to RM", active: true, runs: 47 },
    { id: 2, name: "Proposal Won to Project", description: "When a lead is marked as Won, automatically create a project and notify the PM", trigger: "Lead Won", action: "Create Project", active: true, runs: 18 },
    { id: 3, name: "Overdue Task Alert", description: "When a task passes its deadline without completion, notify the Project Manager", trigger: "Task Overdue", action: "Send Notification", active: true, runs: 23 },
    { id: 4, name: "Asset Approved → Schedule", description: "When a creative asset is approved by the client, move it to the publishing queue", trigger: "Asset Approved", action: "Schedule Post", active: false, runs: 0 },
    { id: 5, name: "Invoice Overdue Alert", description: "When an invoice passes its due date, send a reminder to the Finance team", trigger: "Invoice Overdue", action: "Send Alert", active: true, runs: 8 },
    { id: 6, name: "Monthly Report Generator", description: "On the 1st of every month, generate and send performance reports to all active clients", trigger: "Monthly Schedule", action: "Generate Report", active: false, runs: 3 }
  ],
  assets: [
    { id: 1, name: "AutoDeal_March_Banner_v2.jpg", type: "image", client: "AutoDeal Hub", project: "Meta Ads Campaign", size: "2.4 MB", date: "2026-03-08", tags: ["banner", "march", "sale"] },
    { id: 2, name: "ZestBrand_Reel_01_Final.mp4", type: "video", client: "ZestBrand Co.", project: "Reels March", size: "48.2 MB", date: "2026-03-07", tags: ["reel", "product", "final"] },
    { id: 3, name: "HealthPlus_Post_Set_March.psd", type: "design", client: "HealthPlus Clinic", project: "Social Media Q1", size: "18.6 MB", date: "2026-03-06", tags: ["social", "march", "posts"] },
    { id: 4, name: "Bloom_Logo_Concept_A.ai", type: "design", client: "Bloom Interiors", project: "Brand Kit", size: "4.1 MB", date: "2026-03-05", tags: ["logo", "brand", "concept"] },
    { id: 5, name: "TechNova_Campaign_Brief.pdf", type: "doc", client: "TechNova Ltd", project: "Google Ads Setup", size: "892 KB", date: "2026-03-04", tags: ["brief", "strategy"] },
    { id: 6, name: "EduSpark_Hero_Image.jpg", type: "image", client: "EduSpark Academy", project: "Landing Page", size: "1.8 MB", date: "2026-03-03", tags: ["hero", "website"] },
    { id: 7, name: "AutoDeal_Carousel_v1.jpg", type: "image", client: "AutoDeal Hub", project: "Meta Ads Campaign", size: "3.2 MB", date: "2026-03-02", tags: ["carousel", "ads"] },
    { id: 8, name: "ZestBrand_Brand_Guidelines.pdf", type: "doc", client: "ZestBrand Co.", project: "Website Redesign", size: "6.4 MB", date: "2026-03-01", tags: ["brand", "guidelines"] }
  ]
};

// ---- STATUS HELPERS ----
function getStatusBadge(status) {
  const map = {
    "New Lead": "badge-gray", "Contacted": "badge-blue", "Qualified": "badge-purple",
    "Proposal Sent": "badge-yellow", "Negotiation": "badge-orange", "Won": "badge-green", "Lost": "badge-red",
    "Active": "badge-green", "On Hold": "badge-yellow", "Inactive": "badge-gray",
    "In Progress": "badge-blue", "Review": "badge-orange", "Done": "badge-green",
    "Planning": "badge-gray", "Completed": "badge-green", "Cancelled": "badge-red",
    "Paid": "badge-green", "Pending": "badge-yellow", "Overdue": "badge-red",
    "Scheduled": "badge-purple", "Paused": "badge-gray", "Todo": "badge-gray"
  };
  return map[status] || "badge-gray";
}

function getPriorityBadge(priority) {
  const map = { "Critical": "badge-red", "High": "badge-orange", "Medium": "badge-yellow", "Low": "badge-green" };
  return map[priority] || "badge-gray";
}

function getPlatformIcon(platform) {
  const map = { "Meta": "fa-brands fa-meta", "Google": "fa-brands fa-google", "Instagram": "fa-brands fa-instagram", "LinkedIn": "fa-brands fa-linkedin" };
  return map[platform] || "fa-solid fa-globe";
}

function getTypeIcon(type) {
  const map = { "image": "fa-solid fa-image", "video": "fa-solid fa-video", "design": "fa-solid fa-pen-ruler", "doc": "fa-solid fa-file-pdf" };
  return map[type] || "fa-solid fa-file";
}

function formatCurrency(n) {
  if (n >= 100000) return "₹" + (n / 100000).toFixed(1) + "L";
  if (n >= 1000) return "₹" + (n / 1000).toFixed(0) + "K";
  return "₹" + n;
}

function formatNumber(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return n.toString();
}

// ---- ROUTER ----
const router = {
  current: "dashboard",
  navigate(page) {
    this.current = page;
    document.querySelectorAll(".nav-item").forEach(el => {
      el.classList.toggle("active", el.dataset.page === page);
    });
    const titles = {
      dashboard: "Dashboard", leads: "Lead Management", clients: "Clients",
      projects: "Projects", assets: "Asset Library", campaigns: "Campaigns",
      time: "Time Tracking", invoices: "Invoices", reports: "Reports",
      automation: "Automation", ai: "AI Assistant", settings: "Settings"
    };
    document.getElementById("pageTitle").textContent = titles[page] || page;
    document.getElementById("breadcrumb").innerHTML =
      `<span>Digital Paaji</span><i class="fa-solid fa-chevron-right"></i><span>${titles[page] || page}</span>`;
    const content = document.getElementById("pageContent");
    content.style.opacity = 0;
    content.style.transform = "translateY(10px)";
    setTimeout(() => {
      pages[page] ? pages[page]() : (content.innerHTML = `<div class="empty-state"><div class="empty-icon"><i class="fa-solid fa-wrench"></i></div><div class="empty-title">Coming Soon</div><div class="empty-text">This module is under construction.</div></div>`);
      content.style.opacity = 1;
      content.style.transform = "translateY(0)";
      content.style.transition = "opacity 0.3s ease, transform 0.3s ease";
    }, 80);
  }
};

// ---- PAGES OBJECT ----
const pages = {};

// ============================================================
// DASHBOARD PAGE
// ============================================================
pages.dashboard = function() {
  const el = document.getElementById("pageContent");
  const totalInvoiced = DATA.invoices.reduce((s, i) => s + i.amount, 0);
  const paid = DATA.invoices.filter(i => i.status === "Paid").reduce((s, i) => s + i.amount, 0);

  el.innerHTML = `
  <div class="dashboard-grid">

    <!-- Stats Row -->
    <div class="stats-row">
      <div class="glass-card stat-card blue card-animate stagger-1">
        <div class="stat-icon blue"><i class="fa-solid fa-funnel"></i></div>
        <div class="stat-value">47</div>
        <div class="stat-label">Leads This Month</div>
        <span class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> +22%</span>
      </div>
      <div class="glass-card stat-card green card-animate stagger-2">
        <div class="stat-icon green"><i class="fa-solid fa-check-circle"></i></div>
        <div class="stat-value">18</div>
        <div class="stat-label">Leads Converted</div>
        <span class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> +8%</span>
      </div>
      <div class="glass-card stat-card orange card-animate stagger-3">
        <div class="stat-icon orange"><i class="fa-solid fa-folder-open"></i></div>
        <div class="stat-value">23</div>
        <div class="stat-label">Active Projects</div>
        <span class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> +3</span>
      </div>
      <div class="glass-card stat-card purple card-animate stagger-4">
        <div class="stat-icon purple"><i class="fa-solid fa-indian-rupee-sign"></i></div>
        <div class="stat-value">${formatCurrency(paid)}</div>
        <div class="stat-label">Revenue This Month</div>
        <span class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> +18.4%</span>
      </div>
    </div>

    <!-- Row 2: Revenue Chart + Activity -->
    <div class="dashboard-row cols-3-2">
      <div class="glass-card card-animate stagger-2">
        <div class="card-header">
          <div>
            <div class="card-title">Revenue Overview</div>
            <div class="card-subtitle">Monthly billing trend — 2026</div>
          </div>
          <select class="form-control" style="width:auto;padding:6px 28px 6px 10px;font-size:12px;">
            <option>This Year</option><option>Last Year</option>
          </select>
        </div>
        <div class="card-body">
          <div style="display:flex;align-items:flex-end;gap:10px;margin-bottom:8px;">
            <div style="font-size:26px;font-weight:800;color:var(--gray-900);letter-spacing:-1px;">${formatCurrency(paid)}</div>
            <span class="stat-change up" style="margin-top:0;margin-bottom:4px;"><i class="fa-solid fa-arrow-trend-up"></i> +18.4%</span>
          </div>
          <div class="chart-area" id="revenueChart" style="height:160px;"></div>
          <div style="display:flex;justify-content:space-between;margin-top:8px;">
            ${["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].map((m,i)=>`<span style="font-size:10px;color:var(--text-muted);">${m}</span>`).join("")}
          </div>
        </div>
      </div>

      <div class="glass-card card-animate stagger-3">
        <div class="card-header">
          <div class="card-title">Recent Activity</div>
          <button class="card-action">View all <i class="fa-solid fa-arrow-right"></i></button>
        </div>
        <div class="card-body" style="padding-top:8px;">
          <div class="activity-list">
            ${[
              { icon: "fa-solid fa-user-plus", color: "var(--blue-100)", icolor: "var(--blue-600)", text: "<strong>New lead</strong> Arjun Mehta from ZestBrand added", time: "10 min ago" },
              { icon: "fa-solid fa-check", color: "var(--green-100)", icolor: "var(--green-600)", text: "<strong>Task completed:</strong> Homepage wireframe by Arjun", time: "42 min ago" },
              { icon: "fa-solid fa-file-invoice", color: "var(--purple-100)", icolor: "var(--purple-500)", text: "<strong>Invoice INV-2026-042</strong> paid by ZestBrand", time: "1 hr ago" },
              { icon: "fa-solid fa-bullhorn", color: "var(--orange-100)", icolor: "var(--orange-600)", text: "<strong>Campaign launched:</strong> AutoDeal March Sale Push", time: "3 hrs ago" },
              { icon: "fa-solid fa-star", color: "var(--yellow-100)", icolor: "var(--yellow-500)", text: "<strong>Project review</strong> ZestBrand Website ready for client", time: "5 hrs ago" }
            ].map(a => `
              <div class="activity-item">
                <div class="activity-dot" style="background:${a.color};color:${a.icolor};"><i class="${a.icon}" style="font-size:13px;"></i></div>
                <div class="activity-content">
                  <div class="activity-text">${a.text}</div>
                  <div class="activity-time">${a.time}</div>
                </div>
              </div>`).join("")}
          </div>
        </div>
      </div>
    </div>

    <!-- Row 3: Projects + Team + Approvals -->
    <div class="dashboard-row cols-3">
      <div class="glass-card card-animate stagger-2">
        <div class="card-header">
          <div class="card-title">Active Projects</div>
          <button class="card-action" onclick="router.navigate('projects')">All Projects <i class="fa-solid fa-arrow-right"></i></button>
        </div>
        <div class="card-body" style="padding-top:4px;">
          ${DATA.projects.filter(p=>p.status==="In Progress").slice(0,4).map(p=>`
          <div style="padding:10px 0;border-bottom:1px solid var(--glass-border-subtle);">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <div style="font-size:13px;font-weight:600;color:var(--text-primary);">${p.name}</div>
              <span class="badge ${getStatusBadge(p.status)}">${p.status}</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span style="font-size:12px;color:var(--text-muted);">${p.client}</span>
              <span style="font-size:12px;color:var(--text-muted);">${p.progress}%</span>
            </div>
            <div class="progress-bar"><div class="progress-fill" style="width:${p.progress}%"></div></div>
          </div>`).join("")}
        </div>
      </div>

      <div class="glass-card card-animate stagger-3">
        <div class="card-header">
          <div class="card-title">Team Workload</div>
          <button class="card-action">Details</button>
        </div>
        <div class="card-body" style="padding-top:4px;">
          ${DATA.team.map(m=>`
          <div class="workload-item">
            <div class="workload-avatar" style="background:${m.color};">${m.avatar}</div>
            <div class="workload-info">
              <div class="workload-name">${m.name}</div>
              <div style="margin-top:4px;">
                <div class="progress-bar" style="height:4px;"><div class="progress-fill" style="width:${Math.min(100,m.tasks*6)}%;background:${m.color};"></div></div>
              </div>
            </div>
            <div style="text-align:right;">
              <div style="font-size:12px;font-weight:700;color:var(--text-primary);">${m.tasks} tasks</div>
              <div style="font-size:11px;color:var(--text-muted);">${m.hours}h/wk</div>
            </div>
          </div>`).join("")}
        </div>
      </div>

      <div class="glass-card card-animate stagger-4">
        <div class="card-header">
          <div class="card-title">Pending Approvals</div>
          <span class="badge badge-orange">9 pending</span>
        </div>
        <div class="card-body" style="padding-top:4px;">
          ${[
            { item: "AutoDeal Banner v2", client: "AutoDeal Hub", type: "Creative Asset", time: "2h ago" },
            { item: "ZestBrand Homepage", client: "ZestBrand Co.", type: "Website Review", time: "4h ago" },
            { item: "HealthPlus Post Pack", client: "HealthPlus Clinic", type: "Social Post", time: "1d ago" },
            { item: "Bloom Logo Concept A", client: "Bloom Interiors", type: "Brand Asset", time: "2d ago" }
          ].map(a=>`
          <div style="padding:10px 0;border-bottom:1px solid var(--glass-border-subtle);display:flex;align-items:center;gap:12px;">
            <div style="width:34px;height:34px;background:var(--orange-50);border-radius:9px;display:flex;align-items:center;justify-content:center;color:var(--orange-600);font-size:14px;flex-shrink:0;"><i class="fa-solid fa-hourglass-half"></i></div>
            <div style="flex:1;">
              <div style="font-size:13px;font-weight:600;">${a.item}</div>
              <div style="font-size:11.5px;color:var(--text-muted);">${a.client} &middot; ${a.type}</div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
              <span style="font-size:11px;color:var(--text-muted);">${a.time}</span>
              <button class="btn btn-primary btn-sm" style="padding:4px 10px;font-size:11px;">Review</button>
            </div>
          </div>`).join("")}
        </div>
      </div>
    </div>

    <!-- Row 4: Campaign Performance + Revenue by Client -->
    <div class="dashboard-row cols-equal">
      <div class="glass-card card-animate stagger-2">
        <div class="card-header">
          <div class="card-title">Campaign Performance</div>
          <button class="card-action" onclick="router.navigate('campaigns')">View all</button>
        </div>
        <div class="card-body">
          ${DATA.campaigns.filter(c=>c.status==="Active").map(c=>`
          <div style="padding:10px 0;border-bottom:1px solid var(--glass-border-subtle);">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
              <div style="display:flex;align-items:center;gap:8px;">
                <i class="${getPlatformIcon(c.platform)}" style="color:var(--blue-500);font-size:14px;"></i>
                <span style="font-size:13px;font-weight:600;">${c.name}</span>
              </div>
              <span class="badge badge-green">${c.status}</span>
            </div>
            <div style="display:flex;gap:16px;margin-top:6px;">
              <div><div style="font-size:10px;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.4px;">Impressions</div><div style="font-size:13px;font-weight:700;">${formatNumber(c.impressions)}</div></div>
              <div><div style="font-size:10px;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.4px;">Clicks</div><div style="font-size:13px;font-weight:700;">${formatNumber(c.clicks)}</div></div>
              <div><div style="font-size:10px;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.4px;">CTR</div><div style="font-size:13px;font-weight:700;">${c.ctr}%</div></div>
              <div><div style="font-size:10px;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.4px;">Spent</div><div style="font-size:13px;font-weight:700;color:var(--orange-600);">${formatCurrency(c.spent)}</div></div>
            </div>
          </div>`).join("")}
        </div>
      </div>

      <div class="glass-card card-animate stagger-3">
        <div class="card-header">
          <div class="card-title">Revenue by Client</div>
          <button class="card-action" onclick="router.navigate('reports')">Full Report</button>
        </div>
        <div class="card-body">
          <div class="bar-chart-horizontal">
            ${DATA.clients.slice(0,5).map((c,i)=>{
              const pct = Math.round((c.monthlyValue / DATA.clients[1].monthlyValue) * 100);
              return `<div class="hbar-item">
                <div class="hbar-label" style="font-size:12px;">${c.name.split(" ")[0]}</div>
                <div class="hbar-track"><div class="hbar-fill" style="width:${pct}%;"></div></div>
                <div class="hbar-value">${formatCurrency(c.monthlyValue)}</div>
              </div>`;
            }).join("")}
          </div>
        </div>
      </div>
    </div>

  </div>`;

  renderRevenueChart();
};

function renderRevenueChart() {
  const container = document.getElementById("revenueChart");
  if (!container) return;
  const values = [52, 68, 84, 71, 92, 88, 76, 95, 110, 98, 105, 115];
  const max = Math.max(...values);
  container.innerHTML = values.map((v, i) => {
    const h = Math.round((v / max) * 150);
    const isActive = i === 2;
    return `<div class="chart-bar ${isActive ? "active" : ""}" style="height:${h}px;" title="₹${v}K"></div>`;
  }).join("");
}


// ============================================================
// LEADS PAGE
// ============================================================
pages.leads = function() {
  const el = document.getElementById("pageContent");
  const stages = ["New Lead","Contacted","Qualified","Proposal Sent","Negotiation","Won","Lost"];
  const stageColors = {
    "New Lead":"#94a3b8","Contacted":"#3b82f6","Qualified":"#a855f7",
    "Proposal Sent":"#eab308","Negotiation":"#f97316","Won":"#22c55e","Lost":"#ef4444"
  };

  el.innerHTML = `
  <div class="section-header">
    <div>
      <div class="section-title">Lead Pipeline</div>
      <div class="section-subtitle">${DATA.leads.length} total leads — ${DATA.leads.filter(l=>l.status==="Won").length} converted this period</div>
    </div>
    <div class="section-actions">
      <div class="filter-chips">
        <span class="filter-chip active">Pipeline View</span>
        <span class="filter-chip" onclick="showLeadList()">List View</span>
      </div>
      <button class="btn btn-primary" onclick="showAddLeadModal()"><i class="fa-solid fa-plus"></i> Add Lead</button>
    </div>
  </div>

  <div class="filter-bar">
    <div class="filter-search">
      <i class="fa-solid fa-search" style="color:var(--text-muted);"></i>
      <input type="text" placeholder="Search leads..." oninput="filterLeads(this.value)" />
    </div>
    <select class="form-control" style="width:auto;padding:8px 28px 8px 12px;font-size:13px;">
      <option>All Sources</option><option>Website</option><option>WhatsApp</option><option>Referral</option><option>Instagram</option><option>LinkedIn</option>
    </select>
    <select class="form-control" style="width:auto;padding:8px 28px 8px 12px;font-size:13px;">
      <option>All Services</option><option>Social Media</option><option>Meta Ads</option><option>Google Ads</option><option>Website</option><option>Reels</option>
    </select>
  </div>

  <!-- Pipeline Stats -->
  <div style="display:flex;gap:12px;margin-bottom:20px;overflow-x:auto;padding-bottom:4px;">
    ${stages.map(s=>{
      const count = DATA.leads.filter(l=>l.status===s).length;
      const total = DATA.leads.filter(l=>l.status===s).reduce((a,l)=>a+l.budget,0);
      return `<div class="glass-card" style="padding:12px 16px;min-width:130px;flex-shrink:0;">
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:6px;">
          <div style="width:8px;height:8px;border-radius:50%;background:${stageColors[s]};"></div>
          <span style="font-size:11px;font-weight:600;color:var(--text-muted);">${s}</span>
        </div>
        <div style="font-size:20px;font-weight:800;color:var(--gray-900);">${count}</div>
        <div style="font-size:11px;color:var(--text-muted);margin-top:2px;">${formatCurrency(total)}</div>
      </div>`;
    }).join("")}
  </div>

  <!-- Pipeline Board -->
  <div class="pipeline-board" id="pipelineBoard">
    ${stages.filter(s=>s!=="Won"&&s!=="Lost").map(s=>{
      const leads = DATA.leads.filter(l=>l.status===s);
      return `<div class="pipeline-column">
        <div class="pipeline-column-header">
          <div class="pipeline-col-title">
            <div class="pipeline-col-dot" style="background:${stageColors[s]};"></div>
            ${s}
          </div>
          <span class="pipeline-col-count">${leads.length}</span>
        </div>
        ${leads.map(l=>`
        <div class="lead-card" onclick="showLeadDetail(${l.id})">
          <div class="lead-card-name">${l.name}</div>
          <div class="lead-card-company"><i class="fa-solid fa-building" style="font-size:11px;margin-right:4px;"></i>${l.company}</div>
          <div class="lead-card-service"><i class="fa-solid fa-tag" style="font-size:10px;"></i>${l.service}</div>
          <div class="lead-card-meta" style="margin-top:8px;">
            <span class="lead-card-budget">${formatCurrency(l.budget)}</span>
            <span class="lead-card-source">${l.source}</span>
          </div>
        </div>`).join("")}
        <button class="btn btn-ghost" style="width:100%;justify-content:center;font-size:12px;border:1.5px dashed var(--glass-border-subtle);border-radius:10px;padding:8px;">
          <i class="fa-solid fa-plus"></i> Add Lead
        </button>
      </div>`;
    }).join("")}
  </div>

  <!-- Won & Lost -->
  <div class="dashboard-row cols-equal" style="margin-top:20px;">
    <div class="glass-card">
      <div class="card-header">
        <div class="card-title" style="color:var(--green-600);"><i class="fa-solid fa-trophy" style="margin-right:6px;"></i>Won Leads</div>
        <span class="badge badge-green">${DATA.leads.filter(l=>l.status==="Won").length} leads</span>
      </div>
      <div class="card-body" style="padding-top:4px;">
        ${DATA.leads.filter(l=>l.status==="Won").map(l=>`
        <div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--glass-border-subtle);">
          <div style="width:32px;height:32px;background:var(--green-100);border-radius:9px;display:flex;align-items:center;justify-content:center;color:var(--green-600);font-size:13px;"><i class="fa-solid fa-check"></i></div>
          <div style="flex:1;">
            <div style="font-size:13px;font-weight:600;">${l.name}</div>
            <div style="font-size:12px;color:var(--text-muted);">${l.company}</div>
          </div>
          <div style="font-size:13px;font-weight:700;color:var(--green-600);">${formatCurrency(l.budget)}</div>
        </div>`).join("")}
      </div>
    </div>
    <div class="glass-card">
      <div class="card-header">
        <div class="card-title" style="color:var(--red-500);"><i class="fa-solid fa-xmark" style="margin-right:6px;"></i>Lost Leads</div>
        <span class="badge badge-red">${DATA.leads.filter(l=>l.status==="Lost").length} leads</span>
      </div>
      <div class="card-body" style="padding-top:4px;">
        ${DATA.leads.filter(l=>l.status==="Lost").map(l=>`
        <div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--glass-border-subtle);">
          <div style="width:32px;height:32px;background:var(--red-100);border-radius:9px;display:flex;align-items:center;justify-content:center;color:var(--red-500);font-size:13px;"><i class="fa-solid fa-xmark"></i></div>
          <div style="flex:1;">
            <div style="font-size:13px;font-weight:600;">${l.name}</div>
            <div style="font-size:12px;color:var(--text-muted);">${l.company}</div>
          </div>
          <div style="font-size:13px;color:var(--text-muted);">${formatCurrency(l.budget)}</div>
        </div>`).join("")}
      </div>
    </div>
  </div>`;
};

function showLeadDetail(id) {
  const l = DATA.leads.find(x => x.id === id);
  if (!l) return;
  showModal(`
    <div class="modal-header">
      <div>
        <div class="modal-title">${l.name}</div>
        <div style="font-size:13px;color:var(--text-muted);margin-top:2px;">${l.company}</div>
      </div>
      <button class="modal-close" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="modal-body">
      <div style="display:flex;gap:8px;margin-bottom:20px;">
        <span class="badge ${getStatusBadge(l.status)}">${l.status}</span>
        <span class="badge badge-blue">${l.source}</span>
        <span class="badge badge-purple">${l.service}</span>
      </div>
      <div class="form-row" style="margin-bottom:16px;">
        <div><div class="form-label">Email</div><div style="font-size:13px;color:var(--blue-600);">${l.email}</div></div>
        <div><div class="form-label">Phone</div><div style="font-size:13px;">${l.phone}</div></div>
      </div>
      <div class="form-row" style="margin-bottom:16px;">
        <div><div class="form-label">Budget</div><div style="font-size:16px;font-weight:700;color:var(--green-600);">${formatCurrency(l.budget)}</div></div>
        <div><div class="form-label">Lead Date</div><div style="font-size:13px;">${l.date}</div></div>
      </div>
      <div class="form-group">
        <div class="form-label">Notes</div>
        <div style="background:var(--gray-50);border-radius:10px;padding:12px;font-size:13px;color:var(--text-secondary);">${l.notes}</div>
      </div>
      <div class="form-group">
        <div class="form-label">Move to Stage</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${["Contacted","Qualified","Proposal Sent","Negotiation","Won","Lost"].map(s=>`
          <button class="btn ${l.status===s?"btn-primary":"btn-secondary"} btn-sm" onclick="closeModal()">${s}</button>`).join("")}
        </div>
      </div>
      <div class="divider"></div>
      <div class="form-label" style="margin-bottom:10px;">Activity Timeline</div>
      <div class="timeline">
        <div class="timeline-item"><div class="timeline-dot"></div><div class="timeline-content"><div class="timeline-title">Lead created from ${l.source}</div><div class="timeline-time">${l.date}</div></div></div>
        <div class="timeline-item"><div class="timeline-dot" style="background:var(--orange-500);"></div><div class="timeline-content"><div class="timeline-title">Status moved to ${l.status}</div><div class="timeline-time">Recently</div></div></div>
      </div>
    </div>
    <div class="modal-footer">
      ${l.status !== "Won" ? `<button class="btn btn-primary" onclick="closeModal()"><i class="fa-solid fa-check"></i> Mark as Won</button>` : `<button class="btn btn-primary" onclick="closeModal()"><i class="fa-solid fa-arrow-right"></i> Convert to Client</button>`}
      <button class="btn btn-secondary" onclick="closeModal()">Close</button>
    </div>
  `, "modal-lg");
}

function showAddLeadModal() {
  showModal(`
    <div class="modal-header">
      <div class="modal-title">Add New Lead</div>
      <button class="modal-close" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="modal-body">
      <div class="form-row">
        <div class="form-group"><label class="form-label">Full Name *</label><input class="form-control" placeholder="e.g. Rahul Verma" /></div>
        <div class="form-group"><label class="form-label">Company *</label><input class="form-control" placeholder="e.g. TechNova Ltd" /></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Email *</label><input class="form-control" type="email" placeholder="rahul@company.com" /></div>
        <div class="form-group"><label class="form-label">Phone</label><input class="form-control" placeholder="+91 XXXXX XXXXX" /></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Service Interest</label>
          <select class="form-control"><option>Social Media Management</option><option>Meta Ads</option><option>Google Ads</option><option>Website Development</option><option>Reels Production</option><option>Branding</option><option>Full Digital Package</option></select>
        </div>
        <div class="form-group"><label class="form-label">Lead Source</label>
          <select class="form-control"><option>Website</option><option>WhatsApp</option><option>Referral</option><option>Instagram</option><option>LinkedIn</option><option>Manual Entry</option></select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Estimated Budget (₹)</label><input class="form-control" type="number" placeholder="50000" /></div>
        <div class="form-group"><label class="form-label">Initial Status</label>
          <select class="form-control"><option>New Lead</option><option>Contacted</option></select>
        </div>
      </div>
      <div class="form-group"><label class="form-label">Notes</label><textarea class="form-control" placeholder="Any initial notes about this lead..."></textarea></div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-primary" onclick="closeModal()"><i class="fa-solid fa-plus"></i> Add Lead</button>
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
    </div>
  `);
}


// ============================================================
// CLIENTS PAGE
// ============================================================
pages.clients = function() {
  const el = document.getElementById("pageContent");
  const avatarColors = ["#3b82f6","#a855f7","#22c55e","#f97316","#ec4899","#06b6d4"];
  el.innerHTML = `
  <div class="section-header">
    <div>
      <div class="section-title">Client Directory</div>
      <div class="section-subtitle">${DATA.clients.length} active client relationships</div>
    </div>
    <div class="section-actions">
      <button class="btn btn-secondary"><i class="fa-solid fa-upload"></i> Import</button>
      <button class="btn btn-primary" onclick="showAddClientModal()"><i class="fa-solid fa-plus"></i> Add Client</button>
    </div>
  </div>
  <div class="filter-bar">
    <div class="filter-search">
      <i class="fa-solid fa-search" style="color:var(--text-muted);"></i>
      <input type="text" placeholder="Search clients..." />
    </div>
    <div class="filter-chips">
      <span class="filter-chip active">All</span>
      <span class="filter-chip">Active</span>
      <span class="filter-chip">On Hold</span>
    </div>
  </div>
  <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;">
    ${DATA.clients.map((c,i)=>`
    <div class="glass-card" style="cursor:pointer;overflow:hidden;" onclick="showClientDetail(${c.id})">
      <div style="padding:20px 20px 16px;border-bottom:1px solid var(--glass-border-subtle);">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;">
          <div style="width:48px;height:48px;border-radius:14px;background:${avatarColors[i%avatarColors.length]};display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:700;color:white;flex-shrink:0;">${c.avatar}</div>
          <div style="flex:1;">
            <div style="font-size:15px;font-weight:700;color:var(--gray-900);">${c.name}</div>
            <div style="font-size:12px;color:var(--text-muted);">Since ${c.since}</div>
          </div>
          <span class="badge ${getStatusBadge(c.status)}">${c.status}</span>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${c.services.map(s=>`<span class="badge badge-blue" style="font-size:10px;">${s}</span>`).join("")}
        </div>
      </div>
      <div style="padding:14px 20px;">
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;text-align:center;">
          <div><div style="font-size:16px;font-weight:800;color:var(--gray-900);">${c.projects}</div><div style="font-size:11px;color:var(--text-muted);">Projects</div></div>
          <div><div style="font-size:16px;font-weight:800;color:var(--green-600);">${formatCurrency(c.monthlyValue)}</div><div style="font-size:11px;color:var(--text-muted);">Monthly</div></div>
          <div><div style="font-size:16px;font-weight:800;color:var(--blue-600);">${DATA.invoices.filter(inv=>inv.client===c.name&&inv.status==="Paid").length}</div><div style="font-size:11px;color:var(--text-muted);">Paid Inv.</div></div>
        </div>
        <div style="margin-top:12px;display:flex;align-items:center;gap:10px;">
          <div style="font-size:12px;color:var(--text-muted);flex:1;"><i class="fa-solid fa-user" style="margin-right:5px;"></i>${c.contact}</div>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-ghost btn-sm btn-icon" title="Email"><i class="fa-solid fa-envelope"></i></button>
            <button class="btn btn-ghost btn-sm btn-icon" title="Call"><i class="fa-solid fa-phone"></i></button>
          </div>
        </div>
      </div>
    </div>`).join("")}
  </div>`;
};

function showClientDetail(id) {
  const c = DATA.clients.find(x => x.id === id);
  if (!c) return;
  const clientProjects = DATA.projects.filter(p => p.client === c.name);
  const clientInvoices = DATA.invoices.filter(i => i.client === c.name);
  const totalRevenue = clientInvoices.reduce((s, i) => s + i.amount, 0);

  showModal(`
    <div class="modal-header">
      <div style="display:flex;align-items:center;gap:12px;">
        <div style="width:42px;height:42px;border-radius:12px;background:var(--blue-600);display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700;color:white;">${c.avatar}</div>
        <div><div class="modal-title">${c.name}</div><div style="font-size:12px;color:var(--text-muted);">${c.contact} &middot; Since ${c.since}</div></div>
      </div>
      <button class="modal-close" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="modal-body">
      <div class="tab-bar">
        <div class="tab-item active" onclick="switchTab(this,'ct-overview')"><i class="fa-solid fa-chart-pie"></i> Overview</div>
        <div class="tab-item" onclick="switchTab(this,'ct-projects')"><i class="fa-solid fa-folder"></i> Projects (${clientProjects.length})</div>
        <div class="tab-item" onclick="switchTab(this,'ct-invoices')"><i class="fa-solid fa-file-invoice"></i> Invoices</div>
        <div class="tab-item" onclick="switchTab(this,'ct-notes')"><i class="fa-solid fa-note-sticky"></i> Notes</div>
      </div>
      <div id="ct-overview" class="tab-content active">
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin-bottom:16px;">
          <div class="metric-card"><div class="metric-title">Monthly Value</div><div class="metric-value" style="color:var(--green-600);">${formatCurrency(c.monthlyValue)}</div></div>
          <div class="metric-card"><div class="metric-title">Total Invoiced</div><div class="metric-value">${formatCurrency(totalRevenue)}</div></div>
          <div class="metric-card"><div class="metric-title">Active Projects</div><div class="metric-value">${clientProjects.filter(p=>p.status==="In Progress").length}</div></div>
        </div>
        <div class="form-row">
          <div><div class="form-label">Email</div><div style="font-size:13px;color:var(--blue-600);">${c.email}</div></div>
          <div><div class="form-label">Phone</div><div style="font-size:13px;">${c.phone}</div></div>
        </div>
        <div style="margin-top:12px;"><div class="form-label">Services</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">${c.services.map(s=>`<span class="badge badge-blue">${s}</span>`).join("")}</div></div>
      </div>
      <div id="ct-projects" class="tab-content">
        ${clientProjects.map(p=>`
        <div style="padding:12px 0;border-bottom:1px solid var(--glass-border-subtle);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <div style="font-size:13px;font-weight:600;">${p.name}</div>
            <span class="badge ${getStatusBadge(p.status)}">${p.status}</span>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-muted);margin-bottom:6px;">
            <span>Due: ${p.deadline}</span><span>${p.progress}%</span>
          </div>
          <div class="progress-bar"><div class="progress-fill" style="width:${p.progress}%"></div></div>
        </div>`).join("")}
      </div>
      <div id="ct-invoices" class="tab-content">
        ${clientInvoices.map(i=>`
        <div style="display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--glass-border-subtle);">
          <div style="flex:1;"><div style="font-size:13px;font-weight:700;color:var(--blue-600);">${i.id}</div><div style="font-size:12px;color:var(--text-muted);">Due: ${i.due}</div></div>
          <div style="font-size:14px;font-weight:700;">${formatCurrency(i.amount)}</div>
          <span class="badge ${getStatusBadge(i.status)}">${i.status}</span>
        </div>`).join("")}
      </div>
      <div id="ct-notes" class="tab-content">
        <textarea class="form-control" style="min-height:140px;" placeholder="Add notes about this client..."></textarea>
        <div style="margin-top:10px;text-align:right;"><button class="btn btn-primary btn-sm">Save Note</button></div>
      </div>
    </div>
  `, "modal-lg");
}

function showAddClientModal() {
  showModal(`
    <div class="modal-header">
      <div class="modal-title">Add New Client</div>
      <button class="modal-close" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="modal-body">
      <div class="form-row">
        <div class="form-group"><label class="form-label">Company Name *</label><input class="form-control" placeholder="e.g. TechNova Ltd" /></div>
        <div class="form-group"><label class="form-label">Contact Person *</label><input class="form-control" placeholder="e.g. Priya Sharma" /></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Email *</label><input class="form-control" type="email" /></div>
        <div class="form-group"><label class="form-label">Phone</label><input class="form-control" /></div>
      </div>
      <div class="form-group"><label class="form-label">Services</label>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;">
          ${["Social Media","Meta Ads","Google Ads","Website","Reels","Branding","SEO"].map(s=>`<label style="display:flex;align-items:center;gap:5px;font-size:13px;cursor:pointer;"><input type="checkbox" style="accent-color:var(--blue-600);"> ${s}</label>`).join("")}
        </div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Monthly Retainer (₹)</label><input class="form-control" type="number" placeholder="50000" /></div>
        <div class="form-group"><label class="form-label">Status</label><select class="form-control"><option>Active</option><option>On Hold</option></select></div>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-primary" onclick="closeModal()"><i class="fa-solid fa-plus"></i> Add Client</button>
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
    </div>
  `);
}

// ============================================================
// PROJECTS PAGE
// ============================================================
pages.projects = function() {
  const el = document.getElementById("pageContent");
  let activeView = "kanban";

  const statusGroups = {
    "Planning": DATA.projects.filter(p=>p.status==="Planning"),
    "In Progress": DATA.projects.filter(p=>p.status==="In Progress"),
    "Review": DATA.projects.filter(p=>p.status==="Review"),
    "Completed": DATA.projects.filter(p=>p.status==="Completed"),
  };

  const colColors = { "Planning":"#94a3b8", "In Progress":"#3b82f6", "Review":"#f97316", "Completed":"#22c55e" };

  el.innerHTML = `
  <div class="section-header">
    <div>
      <div class="section-title">Projects</div>
      <div class="section-subtitle">${DATA.projects.length} total — ${DATA.projects.filter(p=>p.status==="In Progress").length} in progress</div>
    </div>
    <div class="section-actions">
      <div class="filter-chips">
        <span class="filter-chip active" id="view-kanban" onclick="switchProjectView('kanban')"><i class="fa-solid fa-table-cells"></i> Kanban</span>
        <span class="filter-chip" id="view-list" onclick="switchProjectView('list')"><i class="fa-solid fa-list"></i> List</span>
      </div>
      <button class="btn btn-primary" onclick="showAddProjectModal()"><i class="fa-solid fa-plus"></i> New Project</button>
    </div>
  </div>

  <!-- Project Stats -->
  <div class="stats-row" style="grid-template-columns:repeat(4,1fr);margin-bottom:20px;">
    ${[
      { label:"Total Projects", value: DATA.projects.length, icon:"fa-folder", color:"blue" },
      { label:"In Progress", value: DATA.projects.filter(p=>p.status==="In Progress").length, icon:"fa-spinner", color:"orange" },
      { label:"In Review", value: DATA.projects.filter(p=>p.status==="Review").length, icon:"fa-eye", color:"purple" },
      { label:"Total Budget", value: formatCurrency(DATA.projects.reduce((s,p)=>s+p.budget,0)), icon:"fa-indian-rupee-sign", color:"green" }
    ].map(s=>`
    <div class="glass-card stat-card ${s.color}" style="padding:16px;">
      <div class="stat-icon ${s.color}"><i class="fa-solid ${s.icon}"></i></div>
      <div class="stat-value" style="font-size:22px;">${s.value}</div>
      <div class="stat-label">${s.label}</div>
    </div>`).join("")}
  </div>

  <div id="projectViewContainer">
    <!-- Kanban View -->
    <div id="kanban-view">
      <div class="kanban-board">
        ${Object.entries(statusGroups).map(([status, projs])=>`
        <div class="kanban-column">
          <div class="kanban-col-header" style="border-left:3px solid ${colColors[status]||'#94a3b8'};">
            <span class="kanban-col-title">${status}</span>
            <span class="kanban-col-badge">${projs.length}</span>
          </div>
          <div class="kanban-col-body">
            ${projs.map(p=>`
            <div class="kanban-card" onclick="showProjectDetail(${p.id})">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:6px;">
                <div class="kanban-card-title">${p.name}</div>
                <span class="badge ${getPriorityBadge(p.priority)}" style="font-size:9px;padding:2px 6px;">${p.priority}</span>
              </div>
              <div style="font-size:12px;color:var(--text-muted);margin-bottom:8px;">${p.client}</div>
              <div class="progress-bar" style="margin-bottom:6px;"><div class="progress-fill" style="width:${p.progress}%"></div></div>
              <div class="kanban-card-meta">
                <div class="avatar-group">
                  ${p.team.map(t=>`<div class="avatar avatar-sm">${t}</div>`).join("")}
                </div>
                <div style="display:flex;align-items:center;gap:8px;">
                  <span style="font-size:11px;"><i class="fa-solid fa-check-circle" style="color:var(--green-500);"></i> ${p.completed}/${p.tasks}</span>
                  <span style="font-size:11px;"><i class="fa-regular fa-calendar" style="color:var(--text-muted);"></i> ${p.deadline.slice(5)}</span>
                </div>
              </div>
            </div>`).join("")}
            <button class="btn btn-ghost" style="width:100%;justify-content:center;font-size:12px;border:1.5px dashed var(--glass-border-subtle);border-radius:8px;padding:8px;"><i class="fa-solid fa-plus"></i> Add Project</button>
          </div>
        </div>`).join("")}
      </div>
    </div>
    <!-- List View (hidden by default) -->
    <div id="list-view" style="display:none;">
      <div class="glass-card">
        <table class="data-table">
          <thead><tr><th>Project</th><th>Client</th><th>Type</th><th>Progress</th><th>Team</th><th>Deadline</th><th>Budget</th><th>Status</th><th></th></tr></thead>
          <tbody>
            ${DATA.projects.map(p=>`
            <tr onclick="showProjectDetail(${p.id})">
              <td><div style="font-weight:600;font-size:13px;">${p.name}</div><div style="font-size:11px;color:var(--text-muted);">${p.completed}/${p.tasks} tasks</div></td>
              <td style="font-size:13px;">${p.client}</td>
              <td><span class="badge badge-blue">${p.type}</span></td>
              <td style="min-width:100px;"><div style="display:flex;align-items:center;gap:6px;"><div class="progress-bar" style="flex:1;"><div class="progress-fill" style="width:${p.progress}%"></div></div><span style="font-size:11px;font-weight:700;">${p.progress}%</span></div></td>
              <td><div class="avatar-group">${p.team.map(t=>`<div class="avatar avatar-sm">${t}</div>`).join("")}</div></td>
              <td style="font-size:13px;color:var(--text-muted);">${p.deadline}</td>
              <td style="font-size:13px;font-weight:700;">${formatCurrency(p.budget)}</td>
              <td><span class="badge ${getStatusBadge(p.status)}">${p.status}</span></td>
              <td><button class="btn btn-ghost btn-sm btn-icon"><i class="fa-solid fa-ellipsis"></i></button></td>
            </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
};

function switchProjectView(view) {
  document.getElementById("kanban-view").style.display = view === "kanban" ? "block" : "none";
  document.getElementById("list-view").style.display = view === "list" ? "block" : "none";
  document.getElementById("view-kanban").classList.toggle("active", view === "kanban");
  document.getElementById("view-list").classList.toggle("active", view === "list");
}

function showProjectDetail(id) {
  const p = DATA.projects.find(x => x.id === id);
  if (!p) return;
  const tasks = DATA.tasks.filter(t => t.project === p.name);

  showModal(`
    <div class="modal-header">
      <div>
        <div class="modal-title">${p.name}</div>
        <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${p.client} &middot; ${p.type}</div>
      </div>
      <button class="modal-close" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="modal-body">
      <div style="display:flex;gap:8px;margin-bottom:16px;">
        <span class="badge ${getStatusBadge(p.status)}">${p.status}</span>
        <span class="badge ${getPriorityBadge(p.priority)}">${p.priority}</span>
        <span class="badge badge-blue">${p.type}</span>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:12px;margin-bottom:20px;">
        <div class="metric-card"><div class="metric-title">Progress</div><div class="metric-value">${p.progress}%</div></div>
        <div class="metric-card"><div class="metric-title">Budget</div><div class="metric-value" style="font-size:18px;">${formatCurrency(p.budget)}</div></div>
        <div class="metric-card"><div class="metric-title">Tasks</div><div class="metric-value">${p.completed}/${p.tasks}</div></div>
        <div class="metric-card"><div class="metric-title">Deadline</div><div class="metric-value" style="font-size:16px;">${p.deadline}</div></div>
      </div>
      <div style="margin-bottom:16px;">
        <div class="form-label" style="margin-bottom:6px;">Overall Progress</div>
        <div class="progress-bar" style="height:10px;"><div class="progress-fill" style="width:${p.progress}%"></div></div>
      </div>
      <div style="margin-bottom:16px;">
        <div class="form-label" style="margin-bottom:8px;">Team Members</div>
        <div style="display:flex;gap:8px;">
          ${p.team.map(t=>{
            const member = DATA.team.find(m=>m.avatar===t);
            return `<div style="display:flex;align-items:center;gap:6px;background:var(--gray-50);border-radius:8px;padding:6px 10px;">
              <div style="width:26px;height:26px;border-radius:7px;background:${member?member.color:"#3b82f6"};display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:white;">${t}</div>
              <span style="font-size:12px;font-weight:600;">${member?member.name:t}</span>
            </div>`;
          }).join("")}
        </div>
      </div>
      <div class="tab-bar" style="margin-bottom:0;">
        <div class="tab-item active" onclick="switchTab(this,'pt-tasks')">Tasks (${tasks.length})</div>
        <div class="tab-item" onclick="switchTab(this,'pt-milestones')">Milestones</div>
      </div>
      <div id="pt-tasks" class="tab-content active" style="margin-top:12px;">
        ${tasks.length ? tasks.map(t=>`
        <div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--glass-border-subtle);">
          <div class="priority-dot ${t.priority.toLowerCase()}"></div>
          <div style="flex:1;">
            <div style="font-size:13px;font-weight:600;">${t.title}</div>
            <div style="font-size:11px;color:var(--text-muted);">Assigned to ${t.assignee} &middot; Due ${t.deadline}</div>
          </div>
          <span class="badge ${getStatusBadge(t.status)}">${t.status}</span>
        </div>`).join("") : `<div class="empty-state" style="padding:30px;"><div class="empty-icon"><i class="fa-solid fa-check-circle"></i></div><div class="empty-title">No tasks yet</div></div>`}
        <button class="btn btn-primary btn-sm" style="margin-top:12px;"><i class="fa-solid fa-plus"></i> Add Task</button>
      </div>
      <div id="pt-milestones" class="tab-content" style="margin-top:12px;">
        <div class="milestone-track">
          ${["Discovery","Design","Development","Testing","Launch"].map((m,i)=>`
          <div class="milestone-step ${i<Math.ceil(p.progress/25)?"done":""} ${i===Math.ceil(p.progress/25)-1?"current":""}">
            <div class="milestone-dot">${i<Math.ceil(p.progress/25)?`<i class="fa-solid fa-check" style="font-size:10px;"></i>`:`${i+1}`}</div>
            <div class="milestone-label">${m}</div>
          </div>`).join("")}
        </div>
      </div>
    </div>
  `, "modal-xl");
}

function showAddProjectModal() {
  showModal(`
    <div class="modal-header">
      <div class="modal-title">Create New Project</div>
      <button class="modal-close" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="modal-body">
      <div class="form-group"><label class="form-label">Project Name *</label><input class="form-control" placeholder="e.g. TechNova Q2 Social Campaign" /></div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Client *</label>
          <select class="form-control">${DATA.clients.map(c=>`<option>${c.name}</option>`).join("")}</select>
        </div>
        <div class="form-group"><label class="form-label">Project Type</label>
          <select class="form-control"><option>Social Media</option><option>Paid Ads</option><option>Web Dev</option><option>Branding</option><option>Content</option><option>SEO</option></select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Budget (₹)</label><input class="form-control" type="number" placeholder="100000" /></div>
        <div class="form-group"><label class="form-label">Deadline</label><input class="form-control" type="date" /></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Priority</label>
          <select class="form-control"><option>Critical</option><option>High</option><option>Medium</option><option>Low</option></select>
        </div>
        <div class="form-group"><label class="form-label">Assign Team</label>
          <select class="form-control" multiple style="height:auto;">${DATA.team.map(m=>`<option>${m.name}</option>`).join("")}</select>
        </div>
      </div>
      <div class="form-group"><label class="form-label">Description</label><textarea class="form-control" placeholder="Project scope and objectives..."></textarea></div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-primary" onclick="closeModal()"><i class="fa-solid fa-plus"></i> Create Project</button>
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
    </div>
  `, "modal-lg");
}


// ============================================================
// ASSETS PAGE
// ============================================================
pages.assets = function() {
  const el = document.getElementById("pageContent");
  const typeColors = { image:"#3b82f6", video:"#a855f7", design:"#f97316", doc:"#22c55e" };
  el.innerHTML = `
  <div class="section-header">
    <div><div class="section-title">Asset Library</div><div class="section-subtitle">${DATA.assets.length} assets · Centralized creative storage</div></div>
    <div class="section-actions">
      <button class="btn btn-secondary"><i class="fa-solid fa-filter"></i> Filter</button>
      <button class="btn btn-primary"><i class="fa-solid fa-upload"></i> Upload Assets</button>
    </div>
  </div>
  <div class="filter-bar">
    <div class="filter-search"><i class="fa-solid fa-search" style="color:var(--text-muted);"></i><input type="text" placeholder="Search assets by name, tag, or client..." /></div>
    <div class="filter-chips">
      <span class="filter-chip active">All</span>
      <span class="filter-chip"><i class="fa-solid fa-image"></i> Images</span>
      <span class="filter-chip"><i class="fa-solid fa-video"></i> Videos</span>
      <span class="filter-chip"><i class="fa-solid fa-pen-ruler"></i> Design</span>
      <span class="filter-chip"><i class="fa-solid fa-file-pdf"></i> Docs</span>
    </div>
  </div>
  <div class="dashboard-row cols-equal" style="margin-bottom:20px;">
    ${["Images","Videos","Design Files","Documents"].map((t,i)=>{
      const icons = ["fa-image","fa-video","fa-pen-ruler","fa-file-pdf"];
      const types = ["image","video","design","doc"];
      const count = DATA.assets.filter(a=>a.type===types[i]).length;
      return `<div class="glass-card" style="padding:16px;display:flex;align-items:center;gap:14px;">
        <div style="width:42px;height:42px;border-radius:12px;background:${typeColors[types[i]]}20;display:flex;align-items:center;justify-content:center;color:${typeColors[types[i]]};font-size:18px;"><i class="fa-solid ${icons[i]}"></i></div>
        <div><div style="font-size:20px;font-weight:800;">${count}</div><div style="font-size:12px;color:var(--text-muted);">${t}</div></div>
      </div>`;
    }).join("")}
  </div>
  <div class="asset-grid">
    ${DATA.assets.map(a=>`
    <div class="asset-card">
      <div class="asset-preview" style="background:linear-gradient(135deg,${typeColors[a.type]}15,${typeColors[a.type]}08);">
        <i class="${getTypeIcon(a.type)}" style="font-size:32px;color:${typeColors[a.type]};opacity:0.7;"></i>
      </div>
      <div class="asset-info">
        <div class="asset-name" title="${a.name}">${a.name}</div>
        <div class="asset-meta">${a.size} &middot; ${a.date}</div>
        <div class="asset-meta" style="margin-top:3px;color:var(--blue-600);font-weight:500;">${a.client}</div>
        <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:6px;">
          ${a.tags.slice(0,2).map(t=>`<span style="font-size:9px;padding:1px 6px;background:var(--blue-50);color:var(--blue-700);border-radius:4px;font-weight:600;">${t}</span>`).join("")}
        </div>
      </div>
    </div>`).join("")}
  </div>`;
};

// ============================================================
// CAMPAIGNS PAGE
// ============================================================
pages.campaigns = function() {
  const el = document.getElementById("pageContent");
  const totalSpent = DATA.campaigns.reduce((s,c)=>s+c.spent,0);
  const totalImpressions = DATA.campaigns.reduce((s,c)=>s+c.impressions,0);
  const totalClicks = DATA.campaigns.reduce((s,c)=>s+c.clicks,0);
  const totalConversions = DATA.campaigns.reduce((s,c)=>s+c.conversions,0);

  el.innerHTML = `
  <div class="section-header">
    <div><div class="section-title">Campaign Management</div><div class="section-subtitle">${DATA.campaigns.length} campaigns across Meta &amp; Google</div></div>
    <div class="section-actions">
      <div class="filter-chips">
        <span class="filter-chip active" onclick="showCampaignsList()">Campaigns</span>
        <span class="filter-chip" onclick="showContentCalendar()">Content Calendar</span>
      </div>
      <button class="btn btn-primary"><i class="fa-solid fa-plus"></i> New Campaign</button>
    </div>
  </div>
  <div class="stats-row" style="margin-bottom:20px;">
    <div class="glass-card stat-card blue" style="padding:16px;">
      <div class="stat-icon blue"><i class="fa-solid fa-eye"></i></div>
      <div class="stat-value" style="font-size:22px;">${formatNumber(totalImpressions)}</div>
      <div class="stat-label">Total Impressions</div>
    </div>
    <div class="glass-card stat-card purple" style="padding:16px;">
      <div class="stat-icon purple"><i class="fa-solid fa-arrow-pointer"></i></div>
      <div class="stat-value" style="font-size:22px;">${formatNumber(totalClicks)}</div>
      <div class="stat-label">Total Clicks</div>
    </div>
    <div class="glass-card stat-card green" style="padding:16px;">
      <div class="stat-icon green"><i class="fa-solid fa-bullseye"></i></div>
      <div class="stat-value" style="font-size:22px;">${totalConversions}</div>
      <div class="stat-label">Conversions</div>
    </div>
    <div class="glass-card stat-card orange" style="padding:16px;">
      <div class="stat-icon orange"><i class="fa-solid fa-indian-rupee-sign"></i></div>
      <div class="stat-value" style="font-size:22px;">${formatCurrency(totalSpent)}</div>
      <div class="stat-label">Total Spend</div>
    </div>
  </div>
  <div id="campaignsContent">
  <div class="glass-card">
    <div class="card-header"><div class="card-title">All Campaigns</div>
      <div style="display:flex;gap:8px;">
        <select class="form-control" style="width:auto;padding:6px 28px 6px 10px;font-size:12px;"><option>All Platforms</option><option>Meta</option><option>Google</option></select>
        <select class="form-control" style="width:auto;padding:6px 28px 6px 10px;font-size:12px;"><option>All Status</option><option>Active</option><option>Paused</option><option>Scheduled</option></select>
      </div>
    </div>
    <table class="data-table">
      <thead><tr><th>Campaign</th><th>Client</th><th>Platform</th><th>Status</th><th>Budget</th><th>Spent</th><th>Impressions</th><th>CTR</th><th>ROAS</th><th></th></tr></thead>
      <tbody>
        ${DATA.campaigns.map(c=>`
        <tr onclick="showCampaignDetail(${c.id})">
          <td><div style="font-weight:600;font-size:13px;">${c.name}</div><div style="font-size:11px;color:var(--text-muted);">${c.start} → ${c.end}</div></td>
          <td style="font-size:13px;">${c.client}</td>
          <td><div style="display:flex;align-items:center;gap:6px;"><i class="${getPlatformIcon(c.platform)}" style="font-size:14px;color:var(--blue-500);"></i>${c.platform}</div></td>
          <td><span class="badge ${getStatusBadge(c.status)}">${c.status}</span></td>
          <td style="font-weight:700;">${formatCurrency(c.budget)}</td>
          <td style="color:var(--orange-600);font-weight:700;">${formatCurrency(c.spent)}</td>
          <td>${formatNumber(c.impressions)}</td>
          <td>${c.ctr}%</td>
          <td style="font-weight:700;color:${c.roas>=4?"var(--green-600)":"var(--text-primary)"};">${c.roas>0?c.roas+"x":"—"}</td>
          <td><button class="btn btn-ghost btn-sm btn-icon"><i class="fa-solid fa-ellipsis"></i></button></td>
        </tr>`).join("")}
      </tbody>
    </table>
  </div>
  </div>`;
};

function showCampaignDetail(id) {
  const c = DATA.campaigns.find(x => x.id === id);
  if (!c) return;
  const budgetPct = c.budget > 0 ? Math.round((c.spent / c.budget) * 100) : 0;
  showModal(`
    <div class="modal-header">
      <div>
        <div class="modal-title">${c.name}</div>
        <div style="font-size:12px;color:var(--text-muted);margin-top:2px;display:flex;align-items:center;gap:8px;">
          <i class="${getPlatformIcon(c.platform)}"></i> ${c.platform} &middot; ${c.client}
        </div>
      </div>
      <button class="modal-close" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="modal-body">
      <div style="display:flex;gap:8px;margin-bottom:16px;">
        <span class="badge ${getStatusBadge(c.status)}">${c.status}</span>
        <span class="badge badge-gray">${c.start} to ${c.end}</span>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin-bottom:20px;">
        <div class="metric-card"><div class="metric-title">Impressions</div><div class="metric-value">${formatNumber(c.impressions)}</div></div>
        <div class="metric-card"><div class="metric-title">Clicks</div><div class="metric-value">${formatNumber(c.clicks)}</div></div>
        <div class="metric-card"><div class="metric-title">CTR</div><div class="metric-value">${c.ctr}%</div></div>
        <div class="metric-card"><div class="metric-title">Conversions</div><div class="metric-value">${c.conversions}</div></div>
        <div class="metric-card"><div class="metric-title">Spend</div><div class="metric-value" style="color:var(--orange-600);">${formatCurrency(c.spent)}</div></div>
        <div class="metric-card"><div class="metric-title">ROAS</div><div class="metric-value" style="color:var(--green-600);">${c.roas>0?c.roas+"x":"—"}</div></div>
      </div>
      <div style="margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;">
          <span class="form-label">Budget Utilization</span>
          <span style="font-weight:700;">${formatCurrency(c.spent)} / ${formatCurrency(c.budget)} (${budgetPct}%)</span>
        </div>
        <div class="progress-bar" style="height:10px;"><div class="progress-fill orange" style="width:${budgetPct}%"></div></div>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-primary"><i class="fa-solid fa-chart-line"></i> Full Analytics</button>
      <button class="btn btn-secondary" onclick="closeModal()">Close</button>
    </div>
  `);
}

function showContentCalendar() {
  const el = document.getElementById("campaignsContent");
  const days = [];
  for (let i = 1; i <= 31; i++) days.push(i);
  const posts = [
    { day: 3, platform: "Meta", caption: "AutoDeal Sale", color: "#3b82f6" },
    { day: 5, platform: "Instagram", caption: "ZestBrand Reel", color: "#a855f7" },
    { day: 8, platform: "Meta", caption: "HealthPlus Post", color: "#22c55e" },
    { day: 10, platform: "Google", caption: "TechNova Ad", color: "#f97316" },
    { day: 12, platform: "Instagram", caption: "Reel Series #3", color: "#ec4899" },
    { day: 15, platform: "Meta", caption: "Mid-month push", color: "#3b82f6" },
    { day: 18, platform: "Instagram", caption: "ZestBrand Post", color: "#a855f7" },
    { day: 20, platform: "Meta", caption: "AutoDeal Follow", color: "#3b82f6" },
    { day: 22, platform: "Google", caption: "EduSpark Ad", color: "#f97316" },
    { day: 25, platform: "Instagram", caption: "Reel Series #4", color: "#ec4899" },
    { day: 28, platform: "Meta", caption: "Month-end sale", color: "#3b82f6" }
  ];

  const weekDays = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  let startDay = 6; // March 2026 starts on Sunday

  el.innerHTML = `
  <div class="glass-card">
    <div class="card-header">
      <div class="card-title">Content Calendar — March 2026</div>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-secondary btn-sm"><i class="fa-solid fa-chevron-left"></i></button>
        <button class="btn btn-secondary btn-sm"><i class="fa-solid fa-chevron-right"></i></button>
        <button class="btn btn-primary btn-sm"><i class="fa-solid fa-plus"></i> Schedule Post</button>
      </div>
    </div>
    <div class="card-body">
      <div class="calendar-grid" style="margin-bottom:4px;">
        ${weekDays.map(d=>`<div class="calendar-day-header">${d}</div>`).join("")}
      </div>
      <div class="calendar-grid">
        ${Array.from({length: startDay}).map(()=>`<div class="calendar-day other-month"></div>`).join("")}
        ${days.map(d=>{
          const dayPosts = posts.filter(p=>p.day===d);
          const isToday = d === 9;
          return `<div class="calendar-day ${isToday?"today":""}">
            <div class="day-number">${d}</div>
            ${dayPosts.map(p=>`<div class="calendar-post" style="background:${p.color}20;color:${p.color};font-size:9px;border-radius:3px;padding:1px 4px;margin-bottom:2px;font-weight:600;">${p.caption}</div>`).join("")}
          </div>`;
        }).join("")}
      </div>
    </div>
  </div>`;
}


// ============================================================
// TIME TRACKING PAGE
// ============================================================
pages.time = function() {
  const el = document.getElementById("pageContent");
  const totalHours = DATA.timeEntries.reduce((s, t) => s + t.hours, 0);
  let timerRunning = false;
  let timerSecs = 0;
  let timerInterval = null;

  el.innerHTML = `
  <div class="section-header">
    <div><div class="section-title">Time Tracking</div><div class="section-subtitle">Track billable hours across all projects</div></div>
    <div class="section-actions">
      <button class="btn btn-secondary"><i class="fa-solid fa-download"></i> Export</button>
      <button class="btn btn-primary" onclick="showManualTimeEntry()"><i class="fa-solid fa-plus"></i> Log Time</button>
    </div>
  </div>
  <div class="dashboard-row cols-3-2">
    <div>
      <div class="stats-row" style="grid-template-columns:1fr 1fr 1fr;margin-bottom:20px;">
        <div class="glass-card" style="padding:16px;">
          <div style="font-size:11px;font-weight:600;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.4px;margin-bottom:8px;">Total Hours Today</div>
          <div style="font-size:24px;font-weight:800;color:var(--gray-900);">${totalHours.toFixed(1)}h</div>
          <div style="font-size:12px;color:var(--green-600);margin-top:4px;"><i class="fa-solid fa-arrow-trend-up"></i> +2.5h vs yesterday</div>
        </div>
        <div class="glass-card" style="padding:16px;">
          <div style="font-size:11px;font-weight:600;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.4px;margin-bottom:8px;">Billable Hours</div>
          <div style="font-size:24px;font-weight:800;color:var(--green-600);">${totalHours.toFixed(1)}h</div>
          <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">100% billable today</div>
        </div>
        <div class="glass-card" style="padding:16px;">
          <div style="font-size:11px;font-weight:600;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.4px;margin-bottom:8px;">This Week</div>
          <div style="font-size:24px;font-weight:800;color:var(--blue-600);">87.5h</div>
          <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">Team combined</div>
        </div>
      </div>
      <div class="glass-card">
        <div class="card-header">
          <div class="card-title">Today's Time Entries</div>
          <span style="font-size:12px;color:var(--text-muted);">9 March 2026</span>
        </div>
        <table class="data-table">
          <thead><tr><th>Team Member</th><th>Project</th><th>Task</th><th>Hours</th><th>Billable</th><th></th></tr></thead>
          <tbody>
            ${DATA.timeEntries.map(t=>`
            <tr>
              <td><div style="display:flex;align-items:center;gap:8px;">
                <div style="width:28px;height:28px;border-radius:8px;background:var(--blue-600);display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:white;">${t.user.split(' ').map(w=>w[0]).join('')}</div>
                <span style="font-size:13px;font-weight:600;">${t.user}</span>
              </div></td>
              <td style="font-size:13px;">${t.project}</td>
              <td style="font-size:13px;color:var(--text-muted);">${t.task}</td>
              <td style="font-size:14px;font-weight:800;color:var(--blue-700);">${t.hours}h</td>
              <td>${t.billable?`<span class="badge badge-green"><i class="fa-solid fa-check"></i> Yes</span>`:`<span class="badge badge-gray">No</span>`}</td>
              <td><button class="btn btn-ghost btn-sm btn-icon"><i class="fa-solid fa-pen"></i></button></td>
            </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>
    <div>
      <div class="glass-card" style="margin-bottom:20px;">
        <div class="card-header"><div class="card-title">Live Timer</div></div>
        <div class="timer-widget">
          <div class="timer-display" id="timerDisplay">00:00:00</div>
          <div style="font-size:13px;color:var(--text-muted);text-align:center;">Click Start to begin tracking</div>
          <select class="form-control" style="width:100%;text-align:center;"><option>Select Project...</option>${DATA.projects.map(p=>`<option>${p.name}</option>`).join("")}</select>
          <div class="timer-controls">
            <button class="btn btn-primary" id="timerBtn" onclick="toggleTimer()"><i class="fa-solid fa-play"></i> Start</button>
            <button class="btn btn-secondary" onclick="resetTimer()"><i class="fa-solid fa-stop"></i> Reset</button>
            <button class="btn btn-secondary" onclick="showManualTimeEntry()"><i class="fa-solid fa-plus"></i> Manual</button>
          </div>
        </div>
      </div>
      <div class="glass-card">
        <div class="card-header"><div class="card-title">Team Hours This Week</div></div>
        <div class="card-body" style="padding-top:4px;">
          ${DATA.team.map(m=>`
          <div style="padding:10px 0;border-bottom:1px solid var(--glass-border-subtle);">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
              <div style="display:flex;align-items:center;gap:8px;">
                <div style="width:26px;height:26px;border-radius:7px;background:${m.color};display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:white;">${m.avatar}</div>
                <span style="font-size:13px;font-weight:600;">${m.name}</span>
              </div>
              <span style="font-size:13px;font-weight:700;color:var(--blue-700);">${m.hours}h</span>
            </div>
            <div class="progress-bar" style="height:5px;"><div class="progress-fill" style="width:${Math.min(100,(m.hours/45)*100)}%;background:${m.color};"></div></div>
            <div style="font-size:11px;color:var(--text-muted);margin-top:3px;">${m.role}</div>
          </div>`).join("")}
        </div>
      </div>
    </div>
  </div>`;

  // Timer functions assigned globally
  window.toggleTimer = function() {
    timerRunning = !timerRunning;
    const btn = document.getElementById("timerBtn");
    if (timerRunning) {
      timerInterval = setInterval(() => {
        timerSecs++;
        const h = String(Math.floor(timerSecs/3600)).padStart(2,"0");
        const m = String(Math.floor((timerSecs%3600)/60)).padStart(2,"0");
        const s = String(timerSecs%60).padStart(2,"0");
        const disp = document.getElementById("timerDisplay");
        if (disp) disp.textContent = `${h}:${m}:${s}`;
      }, 1000);
      if (btn) { btn.innerHTML = '<i class="fa-solid fa-pause"></i> Pause'; btn.className = "btn btn-danger"; }
    } else {
      clearInterval(timerInterval);
      if (btn) { btn.innerHTML = '<i class="fa-solid fa-play"></i> Resume'; btn.className = "btn btn-primary"; }
    }
  };
  window.resetTimer = function() {
    clearInterval(timerInterval);
    timerRunning = false;
    timerSecs = 0;
    const disp = document.getElementById("timerDisplay");
    if (disp) disp.textContent = "00:00:00";
    const btn = document.getElementById("timerBtn");
    if (btn) { btn.innerHTML = '<i class="fa-solid fa-play"></i> Start'; btn.className = "btn btn-primary"; }
  };
};

function showManualTimeEntry() {
  showModal(`
    <div class="modal-header">
      <div class="modal-title">Log Time Manually</div>
      <button class="modal-close" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="modal-body">
      <div class="form-row">
        <div class="form-group"><label class="form-label">Project</label>
          <select class="form-control">${DATA.projects.map(p=>`<option>${p.name}</option>`).join("")}</select>
        </div>
        <div class="form-group"><label class="form-label">Task Description</label><input class="form-control" placeholder="What did you work on?" /></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Hours</label><input class="form-control" type="number" step="0.5" placeholder="2.5" /></div>
        <div class="form-group"><label class="form-label">Date</label><input class="form-control" type="date" value="2026-03-09" /></div>
      </div>
      <div class="form-group"><label style="display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer;"><input type="checkbox" checked style="accent-color:var(--blue-600);"> Billable hours</label></div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-primary" onclick="closeModal()"><i class="fa-solid fa-clock"></i> Log Time</button>
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
    </div>
  `);
}

// ============================================================
// INVOICES PAGE
// ============================================================
pages.invoices = function() {
  const el = document.getElementById("pageContent");
  const paid = DATA.invoices.filter(i=>i.status==="Paid").reduce((s,i)=>s+i.amount,0);
  const pending = DATA.invoices.filter(i=>i.status==="Pending").reduce((s,i)=>s+i.amount,0);
  const overdue = DATA.invoices.filter(i=>i.status==="Overdue").reduce((s,i)=>s+i.amount,0);

  el.innerHTML = `
  <div class="section-header">
    <div><div class="section-title">Invoices & Billing</div><div class="section-subtitle">${DATA.invoices.length} invoices · ${formatCurrency(paid+pending+overdue)} total invoiced</div></div>
    <div class="section-actions">
      <button class="btn btn-secondary"><i class="fa-solid fa-download"></i> Export</button>
      <button class="btn btn-primary" onclick="showCreateInvoiceModal()"><i class="fa-solid fa-plus"></i> Create Invoice</button>
    </div>
  </div>
  <div class="stats-row" style="grid-template-columns:repeat(4,1fr);margin-bottom:20px;">
    <div class="glass-card stat-card green" style="padding:16px;"><div class="stat-icon green"><i class="fa-solid fa-check-circle"></i></div><div class="stat-value" style="font-size:22px;">${formatCurrency(paid)}</div><div class="stat-label">Paid</div></div>
    <div class="glass-card stat-card orange" style="padding:16px;"><div class="stat-icon orange"><i class="fa-solid fa-hourglass-half"></i></div><div class="stat-value" style="font-size:22px;">${formatCurrency(pending)}</div><div class="stat-label">Pending</div></div>
    <div class="glass-card stat-card blue" style="padding:16px;"><div class="stat-icon blue"><i class="fa-solid fa-exclamation-circle"></i></div><div class="stat-value" style="font-size:22px;">${formatCurrency(overdue)}</div><div class="stat-label">Overdue</div></div>
    <div class="glass-card stat-card purple" style="padding:16px;"><div class="stat-icon purple"><i class="fa-solid fa-indian-rupee-sign"></i></div><div class="stat-value" style="font-size:22px;">${formatCurrency(paid+pending+overdue)}</div><div class="stat-label">Total Invoiced</div></div>
  </div>
  <div class="filter-bar">
    <div class="filter-search"><i class="fa-solid fa-search" style="color:var(--text-muted);"></i><input type="text" placeholder="Search invoices..." /></div>
    <div class="filter-chips">
      <span class="filter-chip active">All</span>
      <span class="filter-chip">Paid</span>
      <span class="filter-chip">Pending</span>
      <span class="filter-chip">Overdue</span>
    </div>
  </div>
  <div class="glass-card">
    <table class="data-table">
      <thead><tr><th>Invoice #</th><th>Client</th><th>Services</th><th>Amount</th><th>Issued</th><th>Due Date</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>
        ${DATA.invoices.map(i=>`
        <tr>
          <td style="font-size:13px;font-weight:700;color:var(--blue-600);">${i.id}</td>
          <td style="font-size:13px;font-weight:600;">${i.client}</td>
          <td style="font-size:12px;color:var(--text-muted);">${i.services.join(", ")}</td>
          <td style="font-size:15px;font-weight:800;color:var(--gray-900);">${formatCurrency(i.amount)}</td>
          <td style="font-size:13px;color:var(--text-muted);">${i.issued}</td>
          <td style="font-size:13px;color:${i.status==="Overdue"?"var(--red-500)":"var(--text-muted)"};">${i.due}</td>
          <td><span class="badge ${getStatusBadge(i.status)}">${i.status}</span></td>
          <td><div style="display:flex;gap:6px;">
            <button class="btn btn-ghost btn-sm btn-icon" title="View"><i class="fa-solid fa-eye"></i></button>
            <button class="btn btn-ghost btn-sm btn-icon" title="Download"><i class="fa-solid fa-download"></i></button>
            ${i.status!=="Paid"?`<button class="btn btn-primary btn-sm" style="padding:5px 10px;font-size:11px;">Mark Paid</button>`:""}
          </div></td>
        </tr>`).join("")}
      </tbody>
    </table>
  </div>`;
};

function showCreateInvoiceModal() {
  showModal(`
    <div class="modal-header">
      <div class="modal-title">Create Invoice</div>
      <button class="modal-close" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="modal-body">
      <div class="form-row">
        <div class="form-group"><label class="form-label">Client *</label><select class="form-control">${DATA.clients.map(c=>`<option>${c.name}</option>`).join("")}</select></div>
        <div class="form-group"><label class="form-label">Invoice Type</label><select class="form-control"><option>Monthly Retainer</option><option>Project Based</option><option>Hourly</option></select></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Issue Date</label><input class="form-control" type="date" value="2026-03-09" /></div>
        <div class="form-group"><label class="form-label">Due Date</label><input class="form-control" type="date" /></div>
      </div>
      <div class="form-group"><label class="form-label">Services / Line Items</label>
        <div style="border:1.5px solid var(--glass-border-subtle);border-radius:10px;overflow:hidden;">
          <div style="display:grid;grid-template-columns:2fr 1fr 1fr 32px;gap:0;background:var(--gray-50);padding:8px 12px;font-size:11px;font-weight:700;color:var(--text-muted);text-transform:uppercase;">
            <span>Description</span><span>Qty</span><span>Rate</span><span></span>
          </div>
          <div style="padding:8px 12px;display:grid;grid-template-columns:2fr 1fr 1fr 32px;gap:8px;align-items:center;">
            <input class="form-control" placeholder="e.g. Social Media Management" style="font-size:12px;" />
            <input class="form-control" type="number" placeholder="1" style="font-size:12px;" />
            <input class="form-control" type="number" placeholder="50000" style="font-size:12px;" />
            <button class="btn btn-ghost btn-sm btn-icon"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
        <button class="btn btn-ghost btn-sm" style="margin-top:8px;"><i class="fa-solid fa-plus"></i> Add Line Item</button>
      </div>
      <div style="display:flex;justify-content:flex-end;margin-top:8px;">
        <div style="background:var(--gray-50);border-radius:10px;padding:12px 16px;min-width:200px;">
          <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px;"><span>Subtotal</span><span>₹50,000</span></div>
          <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px;color:var(--text-muted);"><span>GST (18%)</span><span>₹9,000</span></div>
          <div class="divider" style="margin:8px 0;"></div>
          <div style="display:flex;justify-content:space-between;font-size:15px;font-weight:800;"><span>Total</span><span style="color:var(--blue-700);">₹59,000</span></div>
        </div>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()"><i class="fa-solid fa-file"></i> Save Draft</button>
      <button class="btn btn-primary" onclick="closeModal()"><i class="fa-solid fa-paper-plane"></i> Create &amp; Send</button>
    </div>
  `, "modal-lg");
}


// ============================================================
// REPORTS PAGE
// ============================================================
pages.reports = function() {
  const el = document.getElementById("pageContent");
  el.innerHTML = `
  <div class="section-header">
    <div><div class="section-title">Reports & Analytics</div><div class="section-subtitle">Performance insights for Digital Paaji</div></div>
    <div class="section-actions">
      <select class="form-control" style="width:auto;padding:8px 28px 8px 12px;font-size:13px;"><option>March 2026</option><option>February 2026</option><option>Q1 2026</option></select>
      <button class="btn btn-secondary"><i class="fa-solid fa-download"></i> Export PDF</button>
    </div>
  </div>
  <div class="stats-row" style="margin-bottom:20px;">
    <div class="glass-card stat-card blue" style="padding:16px;"><div class="stat-icon blue"><i class="fa-solid fa-funnel"></i></div><div class="stat-value" style="font-size:22px;">38.3%</div><div class="stat-label">Lead Conversion Rate</div><span class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> +5.2%</span></div>
    <div class="glass-card stat-card green" style="padding:16px;"><div class="stat-icon green"><i class="fa-solid fa-indian-rupee-sign"></i></div><div class="stat-value" style="font-size:22px;">${formatCurrency(350000)}</div><div class="stat-label">Revenue (March)</div><span class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> +18.4%</span></div>
    <div class="glass-card stat-card orange" style="padding:16px;"><div class="stat-icon orange"><i class="fa-solid fa-clock"></i></div><div class="stat-value" style="font-size:22px;">192h</div><div class="stat-label">Team Hours Billed</div><span class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> +12%</span></div>
    <div class="glass-card stat-card purple" style="padding:16px;"><div class="stat-icon purple"><i class="fa-solid fa-star"></i></div><div class="stat-value" style="font-size:22px;">4.8</div><div class="stat-label">Client Satisfaction</div><span class="stat-change up"><i class="fa-solid fa-arrow-trend-up"></i> +0.3</span></div>
  </div>
  <div class="dashboard-row cols-equal" style="margin-bottom:20px;">
    <div class="glass-card">
      <div class="card-header"><div class="card-title">Lead Funnel</div></div>
      <div class="card-body">
        ${[
          { stage: "Total Leads", value: 47, pct: 100, color: "var(--blue-500)" },
          { stage: "Contacted", value: 38, pct: 81, color: "var(--purple-500)" },
          { stage: "Qualified", value: 28, pct: 60, color: "var(--orange-500)" },
          { stage: "Proposal Sent", value: 22, pct: 47, color: "var(--yellow-500)" },
          { stage: "Negotiation", value: 15, pct: 32, color: "var(--blue-400)" },
          { stage: "Won (Converted)", value: 18, pct: 38, color: "var(--green-500)" }
        ].map(f=>`
        <div style="margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;margin-bottom:5px;">
            <span style="font-size:12.5px;font-weight:600;">${f.stage}</span>
            <span style="font-size:12px;font-weight:700;">${f.value} <span style="color:var(--text-muted);font-weight:500;">(${f.pct}%)</span></span>
          </div>
          <div class="progress-bar" style="height:9px;"><div class="progress-fill" style="width:${f.pct}%;background:${f.color};"></div></div>
        </div>`).join("")}
      </div>
    </div>
    <div class="glass-card">
      <div class="card-header"><div class="card-title">Revenue by Client</div></div>
      <div class="card-body">
        <div class="bar-chart-horizontal">
          ${DATA.clients.map(c=>{
            const pct = Math.round((c.monthlyValue / 95000) * 100);
            return `<div class="hbar-item">
              <div class="hbar-label">${c.name.split(" ")[0]}</div>
              <div class="hbar-track"><div class="hbar-fill" style="width:${pct}%;"></div></div>
              <div class="hbar-value">${formatCurrency(c.monthlyValue)}</div>
            </div>`;
          }).join("")}
        </div>
      </div>
    </div>
  </div>
  <div class="dashboard-row cols-equal" style="margin-bottom:20px;">
    <div class="glass-card">
      <div class="card-header"><div class="card-title">Campaign Performance</div></div>
      <div class="card-body">
        ${DATA.campaigns.filter(c=>c.status==="Active"||c.status==="Paused").map(c=>`
        <div style="padding:10px 0;border-bottom:1px solid var(--glass-border-subtle);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <div style="font-size:13px;font-weight:600;">${c.name}</div>
            <span class="badge ${getStatusBadge(c.status)}">${c.status}</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;text-align:center;">
            <div><div style="font-size:12px;font-weight:700;">${formatNumber(c.impressions)}</div><div style="font-size:10px;color:var(--text-muted);">Impressions</div></div>
            <div><div style="font-size:12px;font-weight:700;">${c.ctr}%</div><div style="font-size:10px;color:var(--text-muted);">CTR</div></div>
            <div><div style="font-size:12px;font-weight:700;">${c.conversions}</div><div style="font-size:10px;color:var(--text-muted);">Conversions</div></div>
            <div><div style="font-size:12px;font-weight:700;color:${c.roas>=4?"var(--green-600)":"var(--gray-900)"};">${c.roas>0?c.roas+"x":"—"}</div><div style="font-size:10px;color:var(--text-muted);">ROAS</div></div>
          </div>
        </div>`).join("")}
      </div>
    </div>
    <div class="glass-card">
      <div class="card-header"><div class="card-title">Team Productivity</div></div>
      <div class="card-body">
        ${DATA.team.map(m=>`
        <div style="padding:10px 0;border-bottom:1px solid var(--glass-border-subtle);">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:5px;">
            <div style="display:flex;align-items:center;gap:8px;">
              <div style="width:28px;height:28px;border-radius:8px;background:${m.color};display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:white;">${m.avatar}</div>
              <div><div style="font-size:13px;font-weight:600;">${m.name}</div><div style="font-size:11px;color:var(--text-muted);">${m.role}</div></div>
            </div>
            <div style="text-align:right;"><div style="font-size:13px;font-weight:700;color:var(--blue-700);">${m.hours}h</div><div style="font-size:11px;color:var(--green-600);">${m.tasks} tasks</div></div>
          </div>
          <div class="progress-bar" style="height:4px;"><div class="progress-fill" style="width:${Math.min(100,(m.hours/45)*100)}%;background:${m.color};"></div></div>
        </div>`).join("")}
      </div>
    </div>
  </div>`;
};

// ============================================================
// AUTOMATION PAGE
// ============================================================
pages.automation = function() {
  const el = document.getElementById("pageContent");
  el.innerHTML = `
  <div class="section-header">
    <div><div class="section-title">Automation Engine</div><div class="section-subtitle">Reduce manual work with smart workflows</div></div>
    <div class="section-actions">
      <button class="btn btn-primary" onclick="showNewAutomationModal()"><i class="fa-solid fa-plus"></i> Create Workflow</button>
    </div>
  </div>
  <div class="stats-row" style="grid-template-columns:repeat(4,1fr);margin-bottom:24px;">
    <div class="glass-card" style="padding:16px;display:flex;align-items:center;gap:14px;">
      <div style="width:42px;height:42px;border-radius:12px;background:var(--blue-50);display:flex;align-items:center;justify-content:center;color:var(--blue-600);font-size:18px;"><i class="fa-solid fa-bolt"></i></div>
      <div><div style="font-size:20px;font-weight:800;">${DATA.automations.length}</div><div style="font-size:12px;color:var(--text-muted);">Total Workflows</div></div>
    </div>
    <div class="glass-card" style="padding:16px;display:flex;align-items:center;gap:14px;">
      <div style="width:42px;height:42px;border-radius:12px;background:var(--green-100);display:flex;align-items:center;justify-content:center;color:var(--green-600);font-size:18px;"><i class="fa-solid fa-circle-check"></i></div>
      <div><div style="font-size:20px;font-weight:800;">${DATA.automations.filter(a=>a.active).length}</div><div style="font-size:12px;color:var(--text-muted);">Active</div></div>
    </div>
    <div class="glass-card" style="padding:16px;display:flex;align-items:center;gap:14px;">
      <div style="width:42px;height:42px;border-radius:12px;background:var(--orange-50);display:flex;align-items:center;justify-content:center;color:var(--orange-600);font-size:18px;"><i class="fa-solid fa-play"></i></div>
      <div><div style="font-size:20px;font-weight:800;">${DATA.automations.reduce((s,a)=>s+a.runs,0)}</div><div style="font-size:12px;color:var(--text-muted);">Total Runs</div></div>
    </div>
    <div class="glass-card" style="padding:16px;display:flex;align-items:center;gap:14px;">
      <div style="width:42px;height:42px;border-radius:12px;background:var(--purple-100);display:flex;align-items:center;justify-content:center;color:var(--purple-500);font-size:18px;"><i class="fa-solid fa-clock"></i></div>
      <div><div style="font-size:20px;font-weight:800;">~4h</div><div style="font-size:12px;color:var(--text-muted);">Saved This Week</div></div>
    </div>
  </div>
  <div style="display:flex;flex-direction:column;gap:12px;">
    ${DATA.automations.map(a=>`
    <div class="workflow-trigger">
      <div class="workflow-icon" style="background:${a.active?"var(--blue-50)":"var(--gray-100)"};color:${a.active?"var(--blue-600)":"var(--text-muted)"};">
        <i class="fa-solid fa-bolt"></i>
      </div>
      <div class="workflow-info">
        <div class="workflow-name">${a.name}</div>
        <div class="workflow-desc">${a.description}</div>
        <div style="display:flex;align-items:center;gap:12px;margin-top:8px;">
          <div style="display:flex;align-items:center;gap:6px;">
            <span style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.4px;color:var(--text-muted);">Trigger:</span>
            <span class="badge badge-blue" style="font-size:10px;">${a.trigger}</span>
          </div>
          <i class="fa-solid fa-arrow-right" style="font-size:11px;color:var(--text-muted);"></i>
          <div style="display:flex;align-items:center;gap:6px;">
            <span style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.4px;color:var(--text-muted);">Action:</span>
            <span class="badge badge-green" style="font-size:10px;">${a.action}</span>
          </div>
          <span style="font-size:11px;color:var(--text-muted);margin-left:auto;">${a.runs} runs</span>
        </div>
      </div>
      <div class="workflow-status">
        <label class="toggle-switch">
          <input type="checkbox" ${a.active?"checked":""}>
          <span class="toggle-slider"></span>
        </label>
        <button class="btn btn-ghost btn-sm btn-icon"><i class="fa-solid fa-pen"></i></button>
      </div>
    </div>`).join("")}
  </div>`;
};

// ============================================================
// AI ASSISTANT PAGE
// ============================================================
pages.ai = function() {
  const el = document.getElementById("pageContent");
  const aiResponses = {
    "leads": "You have <strong>47 leads</strong> this month. Of these, <strong>18 have been converted</strong> (38.3% conversion rate), which is up 5.2% from last month. The top lead sources are Website (40%), WhatsApp (25%), and Referral (20%).",
    "campaigns": "Your best performing campaign last month was <strong>EduSpark Admissions Drive</strong> with a ROAS of <strong>5.1x</strong>. The AutoDeal March Sale Push has generated <strong>214 conversions</strong> with a 4.2x ROAS. TechNova's Google Ads has the highest CTR at 3.06%.",
    "overdue": "There are <strong>3 overdue tasks</strong>: (1) Monthly analytics report - Feb (AutoDeal, Simran, 2 days overdue), (2) Logo approval from Bloom Interiors (pending client response), (3) ZestBrand homepage final review (waiting on PM sign-off).",
    "hours": "Total time logged for <strong>AutoDeal Hub</strong> this month is <strong>28.5 hours</strong> across 3 team members. Simran leads with 12h on ad management, Varun contributed 10.5h on Google Ads, and Priya logged 6h on reporting.",
    "default": "I found relevant data for your query. Here's a summary based on current CRM records..."
  };

  el.innerHTML = `
  <div style="max-width:860px;margin:0 auto;">
    <div style="text-align:center;margin-bottom:24px;">
      <div style="width:56px;height:56px;background:linear-gradient(135deg,var(--blue-600),var(--purple-500));border-radius:16px;display:flex;align-items:center;justify-content:center;margin:0 auto 12px;box-shadow:0 8px 24px rgba(59,130,246,0.3);">
        <i class="fa-solid fa-sparkles" style="color:white;font-size:22px;"></i>
      </div>
      <div style="font-size:20px;font-weight:800;color:var(--gray-900);">AI Assistant</div>
      <div style="font-size:13px;color:var(--text-muted);margin-top:4px;">Ask anything about your CRM data — leads, projects, campaigns, or team performance</div>
    </div>
    <div class="chat-container">
      <div class="chat-messages" id="chatMessages">
        <div class="chat-msg ai">
          <div class="chat-avatar ai"><i class="fa-solid fa-sparkles"></i></div>
          <div class="chat-bubble">
            Hello! I'm your Digital Paaji AI Assistant. I can help you analyze lead performance, campaign metrics, project status, team workload, revenue reports, and more.<br><br>
            What would you like to know today?
          </div>
        </div>
      </div>
      <div class="suggestions" id="chatSuggestions">
        <div class="suggestion-pill" onclick="sendAIMessage('Show leads generated this month')">Show leads this month</div>
        <div class="suggestion-pill" onclick="sendAIMessage('Which campaign performed best last month?')">Best campaign performance</div>
        <div class="suggestion-pill" onclick="sendAIMessage('What tasks are overdue?')">Overdue tasks</div>
        <div class="suggestion-pill" onclick="sendAIMessage('How many hours were spent on AutoDeal Hub?')">Hours on AutoDeal</div>
        <div class="suggestion-pill" onclick="sendAIMessage('Show me revenue summary')">Revenue summary</div>
        <div class="suggestion-pill" onclick="sendAIMessage('Which clients have pending invoices?')">Pending invoices</div>
      </div>
      <div class="chat-input-area">
        <textarea class="chat-input" id="chatInput" rows="1" placeholder="Ask anything about your CRM data..." onkeydown="handleChatKey(event)"></textarea>
        <button class="btn btn-primary" onclick="sendAIMessageFromInput()" style="flex-shrink:0;height:42px;">
          <i class="fa-solid fa-paper-plane"></i>
        </button>
      </div>
    </div>
  </div>`;

  window.sendAIMessage = function(msg) {
    const messages = document.getElementById("chatMessages");
    const suggestions = document.getElementById("chatSuggestions");
    if (!messages) return;

    // User message
    messages.innerHTML += `<div class="chat-msg user"><div class="chat-avatar user"><i class="fa-solid fa-user"></i></div><div class="chat-bubble">${msg}</div></div>`;

    // Hide suggestions after first use
    if (suggestions) suggestions.style.display = "none";

    // Thinking indicator
    const thinkId = "think_" + Date.now();
    messages.innerHTML += `<div class="chat-msg ai" id="${thinkId}"><div class="chat-avatar ai"><i class="fa-solid fa-sparkles"></i></div><div class="chat-bubble" style="display:flex;gap:6px;align-items:center;"><span style="display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--blue-400);animation:pulse 1s infinite;"></span><span style="display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--blue-400);animation:pulse 1s infinite 0.2s;"></span><span style="display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--blue-400);animation:pulse 1s infinite 0.4s;"></span></div></div>`;
    messages.scrollTop = messages.scrollHeight;

    setTimeout(() => {
      const think = document.getElementById(thinkId);
      if (think) {
        const key = msg.toLowerCase().includes("lead") ? "leads" :
                    msg.toLowerCase().includes("campaign") ? "campaigns" :
                    msg.toLowerCase().includes("overdue") || msg.toLowerCase().includes("task") ? "overdue" :
                    msg.toLowerCase().includes("hour") || msg.toLowerCase().includes("autodeal") ? "hours" : "default";
        const response = aiResponses[key] || aiResponses.default;
        think.querySelector(".chat-bubble").innerHTML = response + `<div style="margin-top:8px;display:flex;gap:6px;"><button class="btn btn-secondary btn-sm" style="font-size:11px;"><i class="fa-solid fa-chart-bar"></i> View in Reports</button></div>`;
      }
      messages.scrollTop = messages.scrollHeight;
    }, 1200);
  };

  window.sendAIMessageFromInput = function() {
    const input = document.getElementById("chatInput");
    if (input && input.value.trim()) {
      sendAIMessage(input.value.trim());
      input.value = "";
    }
  };

  window.handleChatKey = function(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendAIMessageFromInput();
    }
  };

  // Add pulse animation
  const style = document.createElement("style");
  style.textContent = "@keyframes pulse { 0%,100%{opacity:0.3;transform:scale(0.8)} 50%{opacity:1;transform:scale(1)} }";
  document.head.appendChild(style);
};


// ============================================================
// SETTINGS PAGE
// ============================================================
pages.settings = function() {
  const el = document.getElementById("pageContent");
  const roles = ["Super Admin","Admin","Relationship Manager","Project Manager","Designer","Ads Specialist","Content Manager","Finance","Client","Freelancer"];

  el.innerHTML = `
  <div class="section-header">
    <div><div class="section-title">Settings</div><div class="section-subtitle">Manage your CRM configuration</div></div>
  </div>
  <div class="dashboard-row cols-3-2">
    <div>
      <!-- Settings Tabs -->
      <div class="tab-bar" style="margin-bottom:20px;">
        <div class="tab-item active" onclick="switchTab(this,'s-users')"><i class="fa-solid fa-users"></i> Team</div>
        <div class="tab-item" onclick="switchTab(this,'s-roles')"><i class="fa-solid fa-shield-halved"></i> Roles</div>
        <div class="tab-item" onclick="switchTab(this,'s-integrations')"><i class="fa-solid fa-plug"></i> Integrations</div>
        <div class="tab-item" onclick="switchTab(this,'s-notif')"><i class="fa-solid fa-bell"></i> Notifications</div>
      </div>

      <!-- Team -->
      <div id="s-users" class="tab-content active">
        <div class="glass-card">
          <div class="card-header">
            <div class="card-title">Team Members</div>
            <button class="btn btn-primary btn-sm"><i class="fa-solid fa-plus"></i> Invite Member</button>
          </div>
          <table class="data-table">
            <thead><tr><th>Member</th><th>Role</th><th>Status</th><th>Last Active</th><th></th></tr></thead>
            <tbody>
              ${DATA.team.map(m=>`
              <tr>
                <td><div style="display:flex;align-items:center;gap:10px;">
                  <div style="width:32px;height:32px;border-radius:9px;background:${m.color};display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:white;">${m.avatar}</div>
                  <div><div style="font-size:13px;font-weight:600;">${m.name}</div><div style="font-size:11px;color:var(--text-muted);">member@digitalpaaji.in</div></div>
                </div></td>
                <td><span class="badge badge-blue">${m.role}</span></td>
                <td><span class="badge badge-green">Active</span></td>
                <td style="font-size:12px;color:var(--text-muted);">Today</td>
                <td><div style="display:flex;gap:4px;">
                  <button class="btn btn-ghost btn-sm btn-icon"><i class="fa-solid fa-pen"></i></button>
                  <button class="btn btn-ghost btn-sm btn-icon" style="color:var(--red-500);"><i class="fa-solid fa-trash"></i></button>
                </div></td>
              </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Roles -->
      <div id="s-roles" class="tab-content">
        <div class="glass-card">
          <div class="card-header"><div class="card-title">Role Permissions</div></div>
          <div class="card-body" style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;font-size:12px;">
              <thead>
                <tr style="background:var(--gray-50);">
                  <th style="text-align:left;padding:10px 12px;font-weight:700;color:var(--text-muted);font-size:11px;text-transform:uppercase;">Module</th>
                  ${["Super Admin","Admin","PM","RM","Designer","Finance"].map(r=>`<th style="text-align:center;padding:10px 8px;font-size:10px;font-weight:700;color:var(--text-muted);text-transform:uppercase;">${r}</th>`).join("")}
                </tr>
              </thead>
              <tbody>
                ${[
                  ["Leads", true,true,false,true,false,false],
                  ["Clients", true,true,true,true,false,false],
                  ["Projects", true,true,true,false,true,false],
                  ["Assets", true,true,true,false,true,false],
                  ["Campaigns", true,true,true,false,false,false],
                  ["Time Tracking", true,true,true,true,true,false],
                  ["Invoices", true,true,false,false,false,true],
                  ["Reports", true,true,true,false,false,true],
                  ["Automation", true,true,false,false,false,false],
                  ["Settings", true,false,false,false,false,false]
                ].map(row=>`
                <tr style="border-bottom:1px solid var(--glass-border-subtle);">
                  <td style="padding:10px 12px;font-size:13px;font-weight:600;">${row[0]}</td>
                  ${row.slice(1).map(v=>`<td style="text-align:center;padding:10px 8px;">${v?`<i class="fa-solid fa-check" style="color:var(--green-500);font-size:14px;"></i>`:`<i class="fa-solid fa-minus" style="color:var(--gray-200);font-size:14px;"></i>`}</td>`).join("")}
                </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Integrations -->
      <div id="s-integrations" class="tab-content">
        <div style="display:flex;flex-direction:column;gap:12px;">
          ${[
            { name:"Meta Business Suite", desc:"Connect your Meta Ads account for campaign sync", icon:"fa-brands fa-meta", connected:true, color:"#1877f2" },
            { name:"Google Ads", desc:"Sync Google Ads campaigns and performance data", icon:"fa-brands fa-google", connected:true, color:"#4285f4" },
            { name:"WhatsApp Business", desc:"Route WhatsApp inquiries directly as leads", icon:"fa-brands fa-whatsapp", connected:false, color:"#25d366" },
            { name:"Slack", desc:"Get CRM notifications in your Slack workspace", icon:"fa-brands fa-slack", connected:false, color:"#4a154b" },
            { name:"Google Analytics", desc:"Import website traffic and goal completion data", icon:"fa-brands fa-google", connected:true, color:"#e37400" },
            { name:"Stripe", desc:"Payment gateway for invoice collection", icon:"fa-brands fa-stripe", connected:false, color:"#635bff" }
          ].map(i=>`
          <div class="glass-card" style="padding:16px;">
            <div style="display:flex;align-items:center;gap:14px;">
              <div style="width:42px;height:42px;border-radius:12px;background:${i.color}15;display:flex;align-items:center;justify-content:center;color:${i.color};font-size:20px;flex-shrink:0;"><i class="${i.icon}"></i></div>
              <div style="flex:1;">
                <div style="font-size:14px;font-weight:700;">${i.name}</div>
                <div style="font-size:12px;color:var(--text-muted);">${i.desc}</div>
              </div>
              ${i.connected ?
                `<div style="display:flex;align-items:center;gap:10px;"><span class="badge badge-green"><i class="fa-solid fa-check"></i> Connected</span><button class="btn btn-secondary btn-sm">Disconnect</button></div>` :
                `<button class="btn btn-primary btn-sm"><i class="fa-solid fa-plug"></i> Connect</button>`
              }
            </div>
          </div>`).join("")}
        </div>
      </div>

      <!-- Notifications -->
      <div id="s-notif" class="tab-content">
        <div class="glass-card">
          <div class="card-header"><div class="card-title">Notification Preferences</div></div>
          <div class="card-body">
            ${[
              { title:"New Lead Assigned", desc:"When a lead is assigned to you", email:true, push:true },
              { title:"Task Due Reminder", desc:"24 hours before a task deadline", email:true, push:true },
              { title:"Invoice Paid", desc:"When a client pays an invoice", email:true, push:false },
              { title:"Campaign Report", desc:"Weekly campaign performance summary", email:true, push:false },
              { title:"Project Status Change", desc:"When project status is updated", email:false, push:true },
              { title:"Mention in Comment", desc:"When someone mentions you in a task comment", email:true, push:true }
            ].map(n=>`
            <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 0;border-bottom:1px solid var(--glass-border-subtle);">
              <div>
                <div style="font-size:13px;font-weight:600;">${n.title}</div>
                <div style="font-size:12px;color:var(--text-muted);">${n.desc}</div>
              </div>
              <div style="display:flex;align-items:center;gap:20px;">
                <div style="text-align:center;"><div style="font-size:10px;color:var(--text-muted);margin-bottom:4px;">Email</div>
                  <label class="toggle-switch"><input type="checkbox" ${n.email?"checked":""}><span class="toggle-slider"></span></label>
                </div>
                <div style="text-align:center;"><div style="font-size:10px;color:var(--text-muted);margin-bottom:4px;">Push</div>
                  <label class="toggle-switch"><input type="checkbox" ${n.push?"checked":""}><span class="toggle-slider"></span></label>
                </div>
              </div>
            </div>`).join("")}
          </div>
        </div>
      </div>
    </div>

    <!-- Profile Card -->
    <div>
      <div class="glass-card" style="margin-bottom:20px;">
        <div class="card-body" style="text-align:center;">
          <div style="width:64px;height:64px;border-radius:18px;background:linear-gradient(135deg,var(--blue-500),var(--purple-500));display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:700;color:white;margin:0 auto 12px;">SK</div>
          <div style="font-size:16px;font-weight:700;">Simran Kaur</div>
          <div style="font-size:13px;color:var(--text-muted);">Super Admin</div>
          <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">simran@digitalpaaji.in</div>
          <div class="divider"></div>
          <div class="form-group" style="text-align:left;"><label class="form-label">Full Name</label><input class="form-control" value="Simran Kaur" /></div>
          <div class="form-group" style="text-align:left;"><label class="form-label">Email</label><input class="form-control" value="simran@digitalpaaji.in" /></div>
          <div class="form-group" style="text-align:left;"><label class="form-label">Phone</label><input class="form-control" value="+91 98000 00001" /></div>
          <button class="btn btn-primary" style="width:100%;">Save Changes</button>
        </div>
      </div>
      <div class="glass-card">
        <div class="card-header"><div class="card-title">Agency Settings</div></div>
        <div class="card-body">
          <div class="form-group"><label class="form-label">Agency Name</label><input class="form-control" value="Digital Paaji" /></div>
          <div class="form-group"><label class="form-label">GST Number</label><input class="form-control" placeholder="27XXXXX0000X1ZX" /></div>
          <div class="form-group"><label class="form-label">Business Address</label><textarea class="form-control" style="min-height:70px;">Chandigarh, Punjab, India</textarea></div>
          <button class="btn btn-primary" style="width:100%;">Update Agency</button>
        </div>
      </div>
    </div>
  </div>`;
};

// ============================================================
// MODAL SYSTEM
// ============================================================
function showModal(html, sizeClass = "") {
  closeModal();
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  overlay.id = "modalOverlay";
  overlay.onclick = function(e) { if (e.target === overlay) closeModal(); };
  const modal = document.createElement("div");
  modal.className = `modal ${sizeClass}`;
  modal.innerHTML = html;
  overlay.appendChild(modal);
  document.body.appendChild(overlay);
}

function closeModal() {
  const existing = document.getElementById("modalOverlay");
  if (existing) existing.remove();
}

// ============================================================
// TAB SWITCHER
// ============================================================
function switchTab(el, targetId) {
  const bar = el.closest(".tab-bar");
  if (bar) bar.querySelectorAll(".tab-item").forEach(t => t.classList.remove("active"));
  el.classList.add("active");
  const modal = el.closest(".modal-body") || el.closest(".page-content") || document.body;
  modal.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
  const target = document.getElementById(targetId);
  if (target) target.classList.add("active");
}

// ============================================================
// FILTER CHIPS
// ============================================================
document.addEventListener("click", function(e) {
  if (e.target.classList.contains("filter-chip")) {
    const parent = e.target.closest(".filter-chips");
    if (parent) {
      parent.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
      e.target.classList.add("active");
    }
  }
});

// ============================================================
// STUB FUNCTIONS
// ============================================================
function filterLeads(val) {}
function showLeadList() {}
function showCampaignsList() { pages.campaigns && pages.campaigns(); }
function showNewAutomationModal() {
  showModal(`
    <div class="modal-header">
      <div class="modal-title">Create New Automation</div>
      <button class="modal-close" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="modal-body">
      <div class="form-group"><label class="form-label">Workflow Name</label><input class="form-control" placeholder="e.g. Welcome Email on Lead Creation" /></div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Trigger Event</label>
          <select class="form-control"><option>Lead Created</option><option>Lead Won</option><option>Task Overdue</option><option>Invoice Due</option><option>Asset Approved</option><option>Monthly Schedule</option></select>
        </div>
        <div class="form-group"><label class="form-label">Action</label>
          <select class="form-control"><option>Assign to Team Member</option><option>Send Email Notification</option><option>Create Project</option><option>Send Slack Alert</option><option>Schedule Post</option><option>Generate Report</option></select>
        </div>
      </div>
      <div class="form-group"><label class="form-label">Description</label><textarea class="form-control" placeholder="Describe what this workflow does..."></textarea></div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-primary" onclick="closeModal()"><i class="fa-solid fa-bolt"></i> Create Workflow</button>
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
    </div>
  `);
}

// ============================================================
// INIT
// ============================================================
document.addEventListener("DOMContentLoaded", function() {
  // Nav click handlers
  document.querySelectorAll(".nav-item[data-page]").forEach(item => {
    item.addEventListener("click", function(e) {
      e.preventDefault();
      router.navigate(this.dataset.page);
    });
  });

  // Load dashboard
  router.navigate("dashboard");

  // Search shortcut
  document.addEventListener("keydown", function(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === "k") {
      e.preventDefault();
      document.querySelector(".search-bar input")?.focus();
    }
    if (e.key === "Escape") closeModal();
  });
});

