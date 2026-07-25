/* ==========================================================================
   Greenwood International School — Mock Data (frontend-only, no backend)
   ========================================================================== */

const SCHOOL = {
  name: "Greenwood International School",
  short: "Greenwood",
  tagline: "Where Curiosity Becomes Character",
  phone: "+92 21 3456 7890",
  whatsapp: "+92 300 1234567",
  email: "info@greenwoodschool.edu",
  address: "45 Garden Avenue, Clifton Block 4, Karachi, Sindh, Pakistan",
  mapEmbed: "https://www.google.com/maps?q=Karachi&output=embed"
};

const FACULTY = [
  { id:1, name:"Dr. Amina Farooqi", initials:"AF", dept:"Science", qual:"PhD Chemistry, PhD Univ.", exp:"14 yrs experience", email:"amina.farooqi@greenwoodschool.edu", hours:"Mon–Thu, 2:00–3:00 PM" },
  { id:2, name:"Mr. Bilal Sheikh", initials:"BS", dept:"Mathematics", qual:"M.Sc Mathematics", exp:"11 yrs experience", email:"bilal.sheikh@greenwoodschool.edu", hours:"Tue & Thu, 1:00–2:00 PM" },
  { id:3, name:"Ms. Sara Iqbal", initials:"SI", dept:"English", qual:"MA English Literature", exp:"9 yrs experience", email:"sara.iqbal@greenwoodschool.edu", hours:"Mon–Fri, 12:30–1:15 PM" },
  { id:4, name:"Mr. Danish Raza", initials:"DR", dept:"Computer Science", qual:"BS Software Eng., AWS Cert.", exp:"7 yrs experience", email:"danish.raza@greenwoodschool.edu", hours:"Wed, 3:00–4:00 PM" },
  { id:5, name:"Mrs. Farah Nasir", initials:"FN", dept:"Primary Wing", qual:"B.Ed, Montessori Dip.", exp:"16 yrs experience", email:"farah.nasir@greenwoodschool.edu", hours:"Mon–Fri, 1:30–2:15 PM" },
  { id:6, name:"Mr. Hamza Iqbal", initials:"HI", dept:"Physical Education", qual:"BS Sports Science", exp:"8 yrs experience", email:"hamza.iqbal@greenwoodschool.edu", hours:"Mon & Wed, 3:15–4:00 PM" },
  { id:7, name:"Ms. Zoya Khan", initials:"ZK", dept:"Arts & Design", qual:"BFA Visual Arts", exp:"6 yrs experience", email:"zoya.khan@greenwoodschool.edu", hours:"Thu, 2:00–3:00 PM" },
  { id:8, name:"Dr. Kashif Mehmood", initials:"KM", dept:"Science", qual:"PhD Physics", exp:"18 yrs experience", email:"kashif.mehmood@greenwoodschool.edu", hours:"Mon–Thu, 11:00–12:00 PM" },
  { id:9, name:"Mrs. Nida Aslam", initials:"NA", dept:"Social Studies", qual:"MA History", exp:"10 yrs experience", email:"nida.aslam@greenwoodschool.edu", hours:"Tue & Fri, 1:00–2:00 PM" },
  { id:10, name:"Mr. Omer Farooq", initials:"OF", dept:"Islamic Studies", qual:"Shahadat-ul-Aalamiyyah", exp:"12 yrs experience", email:"omer.farooq@greenwoodschool.edu", hours:"Mon–Fri, 8:00–8:40 AM" },
  { id:11, name:"Ms. Rabia Aftab", initials:"RA", dept:"Early Years", qual:"Early Childhood Ed. Dip.", exp:"5 yrs experience", email:"rabia.aftab@greenwoodschool.edu", hours:"Mon–Fri, 12:00–12:40 PM" },
  { id:12, name:"Mr. Saad Chaudhry", initials:"SC", dept:"Mathematics", qual:"M.Phil Applied Maths", exp:"13 yrs experience", email:"saad.chaudhry@greenwoodschool.edu", hours:"Wed & Fri, 2:30–3:30 PM" }
];

const FACILITIES = [
  { icon:"fa-desktop", name:"Computer Lab", desc:"60-seat lab with modern workstations for programming and digital literacy." },
  { icon:"fa-flask", name:"Science Lab", desc:"Shared prep space supporting integrated science demonstrations." },
  { icon:"fa-atom", name:"Physics Lab", desc:"Equipped for mechanics, optics and electricity experiments." },
  { icon:"fa-vial", name:"Chemistry Lab", desc:"Fume hoods and safety stations for hands-on chemistry." },
  { icon:"fa-dna", name:"Biology Lab", desc:"Microscopy stations and specimen library for life sciences." },
  { icon:"fa-robot", name:"AI Lab", desc:"GPU workstations for machine learning and applied AI electives." },
  { icon:"fa-microchip", name:"Robotics Lab", desc:"Kits and 3D printers for robotics club and STEM competitions." },
  { icon:"fa-chalkboard-user", name:"Smart Classrooms", desc:"Interactive panels and recorded-lecture capture in every room." },
  { icon:"fa-book-open-reader", name:"Digital Library", desc:"E-book catalogue and research databases accessible campus-wide." },
  { icon:"fa-book", name:"Physical Library", desc:"12,000+ titles across fiction, reference and periodicals." },
  { icon:"fa-person-running", name:"Sports Complex", desc:"Indoor courts, gymnasium and fitness area for all age groups." },
  { icon:"fa-futbol", name:"Football Ground", desc:"Full-size turf ground used for PE and inter-house matches." },
  { icon:"fa-basketball", name:"Basketball Court", desc:"Regulation outdoor court with evening floodlighting." },
  { icon:"fa-baseball-bat-ball", name:"Cricket Ground", desc:"Practice nets and a matting wicket for cricket coaching." },
  { icon:"fa-masks-theater", name:"Auditorium", desc:"500-seat auditorium for assemblies, functions and performances." },
  { icon:"fa-utensils", name:"Cafeteria", desc:"Hygienic, nutrition-checked meals and snacks on campus." },
  { icon:"fa-kit-medical", name:"Medical Room", desc:"On-site nurse and first-aid station during school hours." },
  { icon:"fa-bus", name:"Transport", desc:"GPS-tracked bus routes covering major city zones." },
  { icon:"fa-mosque", name:"Prayer Area", desc:"Dedicated, quiet prayer space for students and staff." },
  { icon:"fa-video", name:"CCTV Security", desc:"Monitored campus-wide surveillance with controlled entry points." },
  { icon:"fa-wifi", name:"Wi-Fi Campus", desc:"Filtered high-speed connectivity across all teaching blocks." }
];

const NEWS = [
  { id:1, cat:"news", tag:"Latest News", title:"Greenwood students win Regional Science Fair", date:"Jul 18, 2026", icon:"fa-newspaper" },
  { id:2, cat:"circular", tag:"Circular", title:"Revised summer uniform guidelines for Grades 1–5", date:"Jul 15, 2026", icon:"fa-file-lines" },
  { id:3, cat:"announcement", tag:"Announcement", title:"Parent-Teacher meeting scheduled for Aug 2", date:"Jul 12, 2026", icon:"fa-bullhorn" },
  { id:4, cat:"holiday", tag:"Holiday", title:"School closed — Independence Day, Aug 14", date:"Jul 10, 2026", icon:"fa-calendar-xmark" },
  { id:5, cat:"news", tag:"Latest News", title:"New AI Lab inaugurated by the Education Minister", date:"Jul 5, 2026", icon:"fa-newspaper" },
  { id:6, cat:"circular", tag:"Circular", title:"Fee submission deadline extended to Jul 30", date:"Jul 3, 2026", icon:"fa-file-lines" },
  { id:7, cat:"announcement", tag:"Announcement", title:"Online admission portal now open for 2026–27", date:"Jun 28, 2026", icon:"fa-bullhorn" },
  { id:8, cat:"holiday", tag:"Holiday", title:"Mid-term break: Jul 27–29", date:"Jun 20, 2026", icon:"fa-calendar-xmark" }
];

const EVENTS = [
  { id:1, day:"02", mon:"AUG", title:"Parent-Teacher Meeting", time:"9:00 AM – 1:00 PM", loc:"Main Auditorium" },
  { id:2, day:"14", mon:"AUG", title:"Independence Day Celebration", time:"8:30 AM", loc:"School Ground" },
  { id:3, day:"22", mon:"AUG", title:"Annual Sports Day", time:"8:00 AM – 3:00 PM", loc:"Sports Complex" },
  { id:4, day:"05", mon:"SEP", title:"Science Fair", time:"10:00 AM – 2:00 PM", loc:"Exhibition Hall" },
  { id:5, day:"18", mon:"SEP", title:"Annual Function Rehearsal", time:"3:00 PM", loc:"Auditorium" },
  { id:6, day:"30", mon:"SEP", title:"Term 1 Result Day", time:"9:00 AM – 12:00 PM", loc:"Respective Classrooms" }
];

const COURSES = [
  { level:"Play Group", age:"2.5–3 yrs", subjects:["Language Readiness","Motor Skills","Number Sense","Art & Play"], curriculum:"Montessori-inspired sensory curriculum with structured free play.", activities:"Story circles, sand & water play, music movement.", outcomes:"Comfort with routine, early social skills, basic vocabulary." },
  { level:"Nursery", age:"3–4 yrs", subjects:["Phonics","Numeracy Basics","Creative Art","Environmental Awareness"], curriculum:"Play-based early years framework aligned with EYFS principles.", activities:"Show & tell, puzzle stations, nature walks.", outcomes:"Letter-sound recognition, counting to 20, independent play." },
  { level:"KG", age:"4–5 yrs", subjects:["English","Mathematics","General Knowledge","Art & Craft"], curriculum:"Structured pre-primary curriculum building school readiness.", activities:"Rhyme time, shape sorting, guided reading.", outcomes:"Sight-word reading, simple addition, fine motor control." },
  { level:"Primary", age:"Grade 1–5", subjects:["English","Urdu","Mathematics","Science","Social Studies","Computer","Islamiyat"], curriculum:"National curriculum enriched with inquiry-based projects.", activities:"Science mini-fairs, reading challenge, class assemblies.", outcomes:"Fluent literacy & numeracy, project presentation skills." },
  { level:"Secondary", age:"Grade 6–8", subjects:["English","Urdu","Mathematics","Physics","Chemistry","Biology","Computer Science","Social Studies"], curriculum:"Cambridge-aligned curriculum with subject specialisation begins.", activities:"Debate club, robotics electives, inter-class quiz.", outcomes:"Analytical writing, lab safety & method, digital literacy." },
  { level:"Higher Secondary", age:"Grade 9–12", subjects:["Pre-Medical / Pre-Engineering / Commerce streams","English","Pakistan Studies","Islamiyat / Ethics"], curriculum:"O/A-Level and Matric/FSc streams with career counselling.", activities:"Model UN, career fair, university application support.", outcomes:"Exam readiness, portfolio building, career clarity." }
];

const FAQS = [
  { q:"What is the admission process at Greenwood?", a:"Submit the online form, attend an assessment/interview for the relevant grade, and receive an offer within 5 working days." },
  { q:"What is the school's uniform policy?", a:"Navy and white uniform with the school blazer for winter; house-colour PE kit is worn on sports days." },
  { q:"Are scholarships available?", a:"Merit and need-based scholarships of 25–100% are available; the Admissions Office reviews applications each term." },
  { q:"What are the school timings?", a:"Primary Wing: 7:45 AM – 1:15 PM. Secondary & Higher Secondary: 7:45 AM – 2:30 PM, Monday to Friday." },
  { q:"Is transport available?", a:"Yes, GPS-tracked buses cover major routes across the city; route details are shared at admission." },
  { q:"How do I contact my child's teacher?", a:"Use the Parent Portal messaging tab, or email the teacher directly during their listed office hours." }
];

const CHATBOT_QA = [
  { keys:["admission","apply","enroll","enrol"], a:"Admissions for 2026–27 are open! Head to the Admissions page to see eligibility, fees and to start the online form." },
  { keys:["fee","fees","tuition","cost"], a:"Fees vary by grade, from PKR 8,000/month (Play Group) to PKR 18,000/month (Higher Secondary). Full breakdown is on the Admissions page." },
  { keys:["timing","time","hours","schedule"], a:"Primary Wing runs 7:45 AM–1:15 PM; Secondary & Higher Secondary run 7:45 AM–2:30 PM, Monday–Friday." },
  { keys:["uniform","dress"], a:"Navy & white uniform with school blazer in winter, and house-colour kit on PE days. Details are in the Admissions section." },
  { keys:["course","subject","curriculum"], a:"We offer Play Group through Higher Secondary (O/A-Level and Matric/FSc). See the Academics page for subjects by level." },
  { keys:["faculty","teacher","staff"], a:"Our faculty page lists all departments with qualifications and office hours — check the Faculty menu." },
  { keys:["scholarship","financial aid"], a:"Merit and need-based scholarships from 25–100% are available each term via the Admissions Office." },
  { keys:["contact","phone","email","address"], a:`You can reach us at ${SCHOOL.phone}, ${SCHOOL.email}, or visit us at ${SCHOOL.address}.` },
  { keys:["facility","facilities","lab","library","sports"], a:"We have 20+ facilities including AI & Robotics labs, a digital library, and a full sports complex — see the Facilities page." },
  { keys:["event","events","function","sports day"], a:"Upcoming events include the Parent-Teacher Meeting, Independence Day, Annual Sports Day and the Science Fair — see Events." }
];
const CHATBOT_FALLBACK = "I don't have details on that yet — but I can help with admissions, fees, timings, uniform, courses, faculty, scholarships, contact info, facilities or events. Or reach the office directly at " + SCHOOL.email + ".";
const CHATBOT_SUGGESTIONS = ["Admission process","Fee structure","School timings","Facilities available"];

/* -------- Portal dummy data -------- */
const STUDENT = {
  name:"Ayesha Raza", roll:"GW-2026-0142", grade:"Grade 9 — Section B", dob:"14 Mar 2011",
  attendance:94, gpa:"3.8 / 4.0",
  subjects:[
    { name:"Mathematics", teacher:"Mr. Bilal Sheikh", marks:88, grade:"A" },
    { name:"Physics", teacher:"Dr. Kashif Mehmood", marks:81, grade:"A-" },
    { name:"Chemistry", teacher:"Dr. Amina Farooqi", marks:76, grade:"B+" },
    { name:"Biology", teacher:"Dr. Amina Farooqi", marks:85, grade:"A" },
    { name:"English", teacher:"Ms. Sara Iqbal", marks:90, grade:"A" },
    { name:"Computer Science", teacher:"Mr. Danish Raza", marks:93, grade:"A+" },
    { name:"Urdu", teacher:"Mrs. Nida Aslam", marks:79, grade:"B+" },
    { name:"Islamiyat", teacher:"Mr. Omer Farooq", marks:87, grade:"A" }
  ],
  attendanceMonthly:[96,92,98,90,95,94,93,97,91,94,96,94],
  homework:[
    { subject:"Mathematics", title:"Exercise 7.2 — Quadratic Equations", due:"Jul 26, 2026", status:"pending" },
    { subject:"Chemistry", title:"Lab report — Titration experiment", due:"Jul 27, 2026", status:"pending" },
    { subject:"English", title:"Essay — Climate Change", due:"Jul 22, 2026", status:"submitted" },
    { subject:"Computer Science", title:"Python — Loops worksheet", due:"Jul 20, 2026", status:"graded" }
  ],
  fees:{ total:180000, paid:135000, due:45000, nextDue:"Aug 5, 2026" },
  feeHistory:[
    { term:"Term 3, 2025–26", amount:45000, date:"Apr 3, 2026", status:"Paid" },
    { term:"Term 2, 2025–26", amount:45000, date:"Jan 5, 2026", status:"Paid" },
    { term:"Term 1, 2025–26", amount:45000, date:"Sep 4, 2025", status:"Paid" },
    { term:"Term 4, 2025–26", amount:45000, date:"Aug 5, 2026", status:"Due" }
  ],
  timetable:{
    days:["Mon","Tue","Wed","Thu","Fri"],
    slots:["8:00–8:45","8:50–9:35","9:40–10:25","10:45–11:30","11:35–12:20","12:25–1:10"],
    grid:[
      ["Math","Physics","English","Chemistry","Computer Sci."],
      ["English","Math","Biology","Physics","Urdu"],
      ["Chemistry","Urdu","Math","English","Islamiyat"],
      ["Biology","Computer Sci.","Physics","Math","English"],
      ["Islamiyat","Chemistry","Urdu","Biology","P.E."],
      ["Computer Sci.","English","Islamiyat","Math","Library"]
    ]
  },
  exams:[
    { subject:"Mathematics", date:"Aug 18, 2026", time:"9:00 AM", room:"Room 204" },
    { subject:"Physics", date:"Aug 20, 2026", time:"9:00 AM", room:"Room 204" },
    { subject:"Chemistry", date:"Aug 22, 2026", time:"9:00 AM", room:"Lab 1" },
    { subject:"English", date:"Aug 24, 2026", time:"9:00 AM", room:"Room 204" }
  ],
  notifications:[
    { text:"Marks for Term 3 Mathematics have been posted.", time:"2 hours ago", type:"info" },
    { text:"Fee for Term 4 is due on Aug 5, 2026.", time:"1 day ago", type:"warn" },
    { text:"Homework submitted for English has been graded: A.", time:"3 days ago", type:"success" }
  ],
  downloads:[
    { name:"Term 3 Report Card.pdf", size:"212 KB" },
    { name:"Fee Voucher — Term 4.pdf", size:"98 KB" },
    { name:"Annual Academic Calendar.pdf", size:"540 KB" },
    { name:"Science Fair Entry Form.pdf", size:"140 KB" }
  ],
  certificates:[
    { title:"Regional Science Fair — 1st Place", date:"Mar 2026" },
    { title:"Perfect Attendance — Term 2", date:"Jan 2026" },
    { title:"House Debate Champion", date:"Nov 2025" }
  ]
};

const PARENT = {
  name:"Mr. Raza Ahmed", children:[STUDENT],
  messages:[
    { from:"Dr. Amina Farooqi", role:"Chemistry Teacher", text:"Ayesha did very well in the titration lab — encourage her to review the write-up format before the report is due.", time:"Yesterday" },
    { from:"Mr. Bilal Sheikh", role:"Mathematics Teacher", text:"Reminder: Quadratic equations exercise is due Jul 26.", time:"2 days ago" },
    { from:"Front Office", role:"Administration", text:"Term 4 fee voucher has been generated and is available in Fee Details.", time:"3 days ago" }
  ],
  meetings:[
    { title:"Parent-Teacher Meeting — All Subjects", date:"Aug 2, 2026", time:"9:00 AM – 1:00 PM" },
    { title:"1:1 with Class Teacher (Section B)", date:"Aug 10, 2026", time:"3:00 PM" }
  ],
  transport:{ route:"Route 7 — Clifton / DHA", bus:"GW-Bus-07", driver:"Mr. Yasir Mehmood", status:"En route to school", eta:"12 minutes" }
};

const TEACHER = {
  name:"Dr. Amina Farooqi", subject:"Chemistry", classes:["Grade 9-B","Grade 10-A","Grade 10-B"],
  students:[
    { name:"Ayesha Raza", roll:"GW-2026-0142", cls:"Grade 9-B", attendance:94, avg:83 },
    { name:"Hassan Tariq", roll:"GW-2026-0118", cls:"Grade 9-B", attendance:88, avg:76 },
    { name:"Mahnoor Iqbal", roll:"GW-2026-0107", cls:"Grade 9-B", attendance:97, avg:91 },
    { name:"Usman Ali", roll:"GW-2026-0133", cls:"Grade 9-B", attendance:79, avg:64 },
    { name:"Zainab Sheikh", roll:"GW-2026-0121", cls:"Grade 9-B", attendance:91, avg:88 },
    { name:"Ibrahim Khan", roll:"GW-2026-0149", cls:"Grade 9-B", attendance:85, avg:72 }
  ],
  announcements:[
    { title:"Lab safety quiz moved to Friday", date:"Jul 22, 2026" },
    { title:"Bring safety goggles for next practical", date:"Jul 19, 2026" }
  ]
};

const ADMIN = {
  kpis:[
    { label:"Total Students", value:"2,140", icon:"fa-user-graduate", color:"var(--primary)" },
    { label:"Total Teachers", value:"186", icon:"fa-chalkboard-user", color:"var(--secondary-dark)" },
    { label:"Support Staff", value:"94", icon:"fa-people-group", color:"#a06a00" },
    { label:"New Admissions (2026)", value:"312", icon:"fa-user-plus", color:"#c62828" },
    { label:"Fee Collected (Term)", value:"PKR 38.4M", icon:"fa-sack-dollar", color:"var(--primary)" },
    { label:"Active Classes", value:"58", icon:"fa-school", color:"var(--secondary-dark)" },
    { label:"Avg. Attendance", value:"93.2%", icon:"fa-calendar-check", color:"#a06a00" },
    { label:"Open Notices", value:"7", icon:"fa-bell", color:"#c62828" }
  ],
  studentGrowth:{ labels:["2021","2022","2023","2024","2025","2026"], data:[1620,1740,1830,1955,2040,2140] },
  monthlyAdmissions:{ labels:["Feb","Mar","Apr","May","Jun","Jul"], data:[24,38,45,52,61,92] },
  attendancePct:{ labels:["Present","Late","Absent"], data:[86,7,7] },
  feeCollection:{ labels:["Term 1","Term 2","Term 3","Term 4"], data:[36.2,37.1,37.8,38.4] },
  recentAdmissions:[
    { name:"Zara Malik", grade:"Grade 3", date:"Jul 22, 2026", status:"Confirmed" },
    { name:"Ahmed Bilal", grade:"KG", date:"Jul 21, 2026", status:"Pending" },
    { name:"Meher Fatima", grade:"Grade 7", date:"Jul 20, 2026", status:"Confirmed" },
    { name:"Rayyan Sohail", grade:"Nursery", date:"Jul 19, 2026", status:"Confirmed" },
    { name:"Hiba Noor", grade:"Grade 5", date:"Jul 18, 2026", status:"Waitlisted" }
  ],
  recentPayments:[
    { name:"Ayesha Raza", grade:"Grade 9-B", amount:"PKR 45,000", date:"Jul 22, 2026", status:"Paid" },
    { name:"Hassan Tariq", grade:"Grade 9-B", amount:"PKR 45,000", date:"Jul 21, 2026", status:"Paid" },
    { name:"Usman Ali", grade:"Grade 9-B", amount:"PKR 45,000", date:"Jul 20, 2026", status:"Overdue" },
    { name:"Mahnoor Iqbal", grade:"Grade 9-B", amount:"PKR 45,000", date:"Jul 19, 2026", status:"Paid" }
  ],
  notices:[
    { title:"Revised summer uniform guidelines circulated", date:"Jul 15, 2026" },
    { title:"Fee submission deadline extended to Jul 30", date:"Jul 3, 2026" },
    { title:"AI Lab inauguration — press coverage approved", date:"Jul 5, 2026" }
  ]
};

/* -------- Global search index -------- */
const SEARCH_INDEX = [
  ...FACULTY.map(f=>({ title:f.name, cat:"Teacher", icon:"fa-chalkboard-user", url:"faculty.html" })),
  ...NEWS.map(n=>({ title:n.title, cat:"News", icon:"fa-newspaper", url:"news.html" })),
  ...EVENTS.map(e=>({ title:e.title, cat:"Event", icon:"fa-calendar-days", url:"events.html" })),
  ...COURSES.map(c=>({ title:c.level, cat:"Course", icon:"fa-graduation-cap", url:"academics.html" })),
  ...FACILITIES.map(f=>({ title:f.name, cat:"Facility", icon:"fa-building", url:"facilities.html" }))
];
