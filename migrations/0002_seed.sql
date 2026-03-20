-- ============================================================
-- DIGITAL PAAJI CRM - Seed Data
-- ============================================================

-- USERS
INSERT OR IGNORE INTO users (id,name,email,password_hash,role,avatar,color) VALUES
(1,'Simran Kaur','simran@digitalpaaji.com','$2a$10$demo','super_admin','SK','#3b82f6'),
(2,'Arjun Kumar','arjun@digitalpaaji.com','$2a$10$demo','web_dev','AK','#a855f7'),
(3,'Priya Mehta','priya@digitalpaaji.com','$2a$10$demo','content_manager','PM','#22c55e'),
(4,'Varun Rawat','varun@digitalpaaji.com','$2a$10$demo','ads_specialist','VR','#f97316'),
(5,'Riya Kapoor','riya@digitalpaaji.com','$2a$10$demo','designer','RK','#ec4899');

-- CLIENTS
INSERT OR IGNORE INTO clients (id,name,contact_person,email,phone,services,status,since,monthly_value,avatar) VALUES
(1,'HealthPlus Clinic','Ananya Roy','ananya@healthplus.in','+91 91001 66778','["Social Media","Content"]','Active','Jan 2025',25000,'HC'),
(2,'AutoDeal Hub','Vikram Singh','vikram@autodealhub.com','+91 90001 55667','["Meta Ads","Google Ads"]','Active','Oct 2024',95000,'AD'),
(3,'ZestBrand Co.','Arjun Mehta','arjun@zestbrand.com','+91 98100 11223','["Social Media","Reels","Brand"]','Active','Dec 2024',55000,'ZB'),
(4,'TechNova Ltd','Priya Sharma','priya@technova.in','+91 99001 22334','["Google Ads","SEO"]','Active','Feb 2025',80000,'TN'),
(5,'Bloom Interiors','Meera Nair','meera@bloominteriors.in','+91 93001 88990','["Brand","Social Media"]','On Hold','Nov 2024',35000,'BI'),
(6,'EduSpark Academy','Karan Bhatia','karan@eduspark.in','+91 92001 77889','["Google Ads","Website"]','Active','Mar 2025',60000,'EA');

-- LEADS
INSERT OR IGNORE INTO leads (id,name,company,email,phone,service,source,budget,status,notes,assigned_to) VALUES
(1,'Arjun Mehta','ZestBrand Co.','arjun@zestbrand.com','+91 98100 11223','Social Media + Reels','Website',45000,'Qualified','Very interested in Meta Ads package',1),
(2,'Priya Sharma','TechNova Ltd','priya@technova.in','+91 99001 22334','Google Ads','WhatsApp',80000,'Proposal Sent','Budget is flexible, targeting e-commerce',1),
(3,'Rahul Verma','GreenLeaf Organics','rahul@greenleaf.com','+91 97001 33445','Website + SEO','Referral',120000,'Negotiation','Wants full digital overhaul',1),
(4,'Sneha Kapoor','ModaFashion','sneha@modafashion.in','+91 88001 44556','Reels Production','Instagram',30000,'New Lead','Startup, needs content strategy',1),
(5,'Vikram Singh','AutoDeal Hub','vikram@autodealhub.com','+91 90001 55667','Meta Ads','LinkedIn',95000,'Contacted','Running Google Ads already',1),
(6,'Ananya Roy','HealthPlus Clinic','ananya@healthplus.in','+91 91001 66778','Social Media Management','Website',25000,'Won','Converted to client - monthly retainer',1),
(7,'Karan Bhatia','EduSpark Academy','karan@eduspark.in','+91 92001 77889','Google Ads + Landing Page','Referral',60000,'Lost','Went with a competitor',1),
(8,'Meera Nair','Bloom Interiors','meera@bloominteriors.in','+91 93001 88990','Brand Identity + Social','Instagram',55000,'Qualified','Interior design brand, premium market',1),
(9,'Rohan Das','FoodieBox','rohan@foodiebox.in','+91 94001 99001','Reels + Meta Ads','WhatsApp',40000,'Contacted','D2C food brand, needs organic + paid',1),
(10,'Divya Agarwal','WellnessWave','divya@wellnesswave.in','+91 95001 00112','Full Digital Package','Website',150000,'Proposal Sent','Wellness app, wants aggressive growth',1);

-- PROJECTS
INSERT OR IGNORE INTO projects (id,name,client_id,type,status,progress,priority,budget,deadline) VALUES
(1,'HealthPlus Social Media Q1',1,'Social Media','In Progress',68,'High',75000,'2026-03-31'),
(2,'AutoDeal Meta Ads Campaign',2,'Paid Ads','In Progress',45,'Critical',285000,'2026-04-15'),
(3,'ZestBrand Website Redesign',3,'Web Dev','Review',85,'High',120000,'2026-03-20'),
(4,'TechNova Google Ads Setup',4,'Paid Ads','Planning',15,'Medium',240000,'2026-04-30'),
(5,'Bloom Interiors Brand Kit',5,'Branding','On Hold',30,'Low',45000,'2026-05-15'),
(6,'ZestBrand Reels March',3,'Content','In Progress',55,'Medium',35000,'2026-03-28'),
(7,'EduSpark Landing Page',6,'Web Dev','In Progress',40,'High',55000,'2026-04-10');

-- PROJECT MEMBERS
INSERT OR IGNORE INTO project_members (project_id,user_id) VALUES
(1,1),(1,5),(1,3),
(2,4),(2,1),
(3,2),(3,3),(3,5),
(4,4),
(5,2),(5,1),
(6,3),(6,5),
(7,2);

-- TASKS
INSERT OR IGNORE INTO tasks (id,title,project_id,assignee_id,status,priority,deadline) VALUES
(1,'Design homepage wireframe',3,2,'Done','High','2026-03-10'),
(2,'Write ad copies for Meta campaign',2,1,'In Progress','Critical','2026-03-12'),
(3,'Create 8 Instagram posts for March',1,3,'In Progress','Medium','2026-03-15'),
(4,'Set up Google Ads account structure',4,4,'Todo','High','2026-03-18'),
(5,'Client approval on logo concepts',5,2,'Review','Medium','2026-03-14'),
(6,'Shoot product reels - Day 1',6,5,'Done','High','2026-03-08'),
(7,'Keyword research for TechNova',4,4,'Todo','Medium','2026-03-20'),
(8,'Build responsive header section',7,2,'In Progress','High','2026-03-16'),
(9,'Monthly analytics report - Feb',2,1,'Review','Medium','2026-03-11'),
(10,'Caption writing for 12 reels',6,3,'In Progress','Medium','2026-03-17'),
(11,'Set up pixel tracking for AutoDeal',2,4,'Todo','High','2026-03-13'),
(12,'Design social templates HealthPlus',1,5,'Done','Medium','2026-03-07'),
(13,'Build contact form EduSpark',7,2,'In Progress','Medium','2026-03-18'),
(14,'Client feedback revision - ZestBrand',3,2,'In Progress','High','2026-03-19'),
(15,'Upload approved content to scheduler',1,3,'Todo','Low','2026-03-22');

-- CAMPAIGNS
INSERT OR IGNORE INTO campaigns (id,name,client_id,platform,status,budget,spent,impressions,clicks,conversions,ctr,roas,start_date,end_date) VALUES
(1,'AutoDeal March Sale Push',2,'Meta','Active',85000,52000,842000,18400,214,2.18,4.2,'2026-03-01','2026-03-31'),
(2,'TechNova Lead Gen Campaign',4,'Google','Active',60000,28000,320000,9800,87,3.06,3.8,'2026-03-05','2026-04-05'),
(3,'ZestBrand Brand Awareness',3,'Meta','Active',40000,22000,1200000,14200,0,1.18,0,'2026-03-01','2026-03-31'),
(4,'HealthPlus April Campaign',1,'Meta','Scheduled',30000,0,0,0,0,0,0,'2026-04-01','2026-04-30'),
(5,'EduSpark Admissions Drive',6,'Google','Paused',45000,18000,185000,6400,42,3.46,5.1,'2026-02-15','2026-03-15');

-- ASSETS
INSERT OR IGNORE INTO assets (id,name,type,client_id,project_id,size_bytes,size_label,tags,status,uploaded_by) VALUES
(1,'AutoDeal_March_Banner_v2.jpg','image',2,2,2516582,'2.4 MB','["banner","march","sale"]','Approved',1),
(2,'ZestBrand_Reel_01_Final.mp4','video',3,6,50554470,'48.2 MB','["reel","product","final"]','Approved',5),
(3,'HealthPlus_Post_Set_March.psd','design',1,1,19503309,'18.6 MB','["social","march","posts"]','In Review',3),
(4,'Bloom_Logo_Concept_A.ai','design',5,5,4299161,'4.1 MB','["logo","brand","concept"]','Draft',2),
(5,'TechNova_Campaign_Brief.pdf','doc',4,4,913408,'892 KB','["brief","strategy"]','Approved',1),
(6,'EduSpark_Hero_Image.jpg','image',6,7,1887436,'1.8 MB','["hero","website"]','Approved',5),
(7,'AutoDeal_Carousel_v1.jpg','image',2,2,3354828,'3.2 MB','["carousel","ads"]','In Review',2),
(8,'ZestBrand_Brand_Guidelines.pdf','doc',3,3,6710886,'6.4 MB','["brand","guidelines"]','Approved',1);

-- TIME ENTRIES
INSERT OR IGNORE INTO time_entries (id,user_id,project_id,description,hours,date,billable) VALUES
(1,1,2,'Ad copywriting and campaign setup',3.5,'2026-03-09',1),
(2,2,3,'Frontend development - homepage',6.0,'2026-03-09',1),
(3,3,1,'Content creation - March posts',4.5,'2026-03-09',1),
(4,4,4,'Keyword research and account structure',2.5,'2026-03-09',1),
(5,5,6,'Video editing - reel 01',5.0,'2026-03-08',1),
(6,1,1,'Strategy call with HealthPlus',1.5,'2026-03-08',1),
(7,2,7,'Landing page hero section build',4.0,'2026-03-08',1),
(8,4,2,'Pixel tracking setup',2.0,'2026-03-07',1),
(9,3,6,'Caption writing for reels',3.0,'2026-03-07',1),
(10,5,3,'Logo concepts - Bloom Interiors',4.5,'2026-03-07',1),
(11,1,2,'Client call - AutoDeal performance review',1.0,'2026-03-06',1),
(12,2,3,'Website responsiveness fixes',3.5,'2026-03-06',1),
(13,3,1,'Scheduling posts via Buffer',1.5,'2026-03-06',1),
(14,4,4,'Google Ads account audit',3.0,'2026-03-05',1),
(15,5,6,'Reel day 2 footage edit',5.5,'2026-03-05',1);

-- INVOICES
INSERT OR IGNORE INTO invoices (id,invoice_number,client_id,amount,tax,total,status,type,services,issued_date,due_date) VALUES
(1,'INV-2026-041',2,95000,0,95000,'Paid','Retainer','["Meta Ads Management","Google Ads Management"]','2026-03-01','2026-03-15'),
(2,'INV-2026-042',3,55000,0,55000,'Paid','Retainer','["Social Media Management","Reels Production"]','2026-03-01','2026-03-15'),
(3,'INV-2026-043',1,25000,0,25000,'Pending','Retainer','["Social Media Management"]','2026-03-01','2026-03-20'),
(4,'INV-2026-044',4,80000,0,80000,'Pending','Retainer','["Google Ads Management","SEO"]','2026-03-05','2026-03-25'),
(5,'INV-2026-045',5,35000,0,35000,'Overdue','Fixed','["Brand Identity Design"]','2026-02-20','2026-03-07'),
(6,'INV-2026-046',6,60000,0,60000,'Paid','Fixed','["Google Ads","Landing Page"]','2026-03-08','2026-03-22'),
(7,'INV-2026-047',3,120000,0,120000,'Pending','Project','["Website Redesign"]','2026-03-09','2026-03-30');

-- AUTOMATIONS
INSERT OR IGNORE INTO automations (id,name,description,trigger_event,action,active,runs) VALUES
(1,'New Lead Auto-Assign','When a new lead is created, assign it to the next available Relationship Manager','lead_created','assign_rm',1,47),
(2,'Proposal Won to Project','When a lead is marked as Won, automatically create a project and notify the PM','lead_won','create_project',1,18),
(3,'Overdue Task Alert','When a task passes its deadline without completion, notify the Project Manager','task_overdue','send_notification',1,23),
(4,'Asset Approved → Schedule','When a creative asset is approved by the client, move it to the publishing queue','asset_approved','schedule_post',0,0),
(5,'Invoice Overdue Alert','When an invoice passes its due date, send a reminder to the Finance team','invoice_overdue','send_alert',1,8),
(6,'Monthly Report Generator','On the 1st of every month, generate and send performance reports to all active clients','monthly_schedule','generate_report',0,3);

-- ACTIVITY LOG
INSERT OR IGNORE INTO activity_log (user_id,entity_type,entity_id,action,description,created_at) VALUES
(1,'lead',1,'created','New lead Arjun Mehta from ZestBrand added','2026-03-09 09:10:00'),
(2,'task',1,'completed','Task completed: Homepage wireframe by Arjun','2026-03-09 08:28:00'),
(1,'invoice',2,'paid','Invoice INV-2026-042 paid by ZestBrand','2026-03-09 07:45:00'),
(1,'campaign',1,'launched','Campaign launched: AutoDeal March Sale Push','2026-03-09 05:30:00'),
(2,'project',3,'review','Project review: ZestBrand Website ready for client','2026-03-09 03:15:00'),
(3,'task',6,'completed','Task completed: Shoot product reels Day 1','2026-03-08 17:00:00'),
(1,'lead',9,'created','New lead Rohan Das from FoodieBox added','2026-03-08 14:30:00'),
(4,'campaign',2,'updated','TechNova campaign: 87 conversions this week','2026-03-08 11:00:00');

-- SETTINGS
INSERT OR IGNORE INTO settings (key,value) VALUES
('company_name','Digital Paaji'),
('company_email','hello@digitalpaaji.com'),
('company_phone','+91 98765 43210'),
('currency','INR'),
('timezone','Asia/Kolkata'),
('invoice_prefix','INV-'),
('invoice_next_number','48'),
('notification_email','1'),
('notification_slack','0');
