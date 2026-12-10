"use strict";
/* Apex Sports Club — Sports Club Management System (Team C3-3)
   Demo database: browser localStorage. Roles: owner, admin, coach, member. */

const SPORTS = [
  { name: "Football", icon: "⚽", desc: "Team training, leagues and weekend matches on the main turf." },
  { name: "Cricket", icon: "🏏", desc: "Batting, bowling and fielding sessions with match practice." },
  { name: "Badminton", icon: "🏸", desc: "Indoor courts with coaching for beginners to advanced players." },
  { name: "Basketball", icon: "🏀", desc: "Skills training, 3x3 games and inter-club tournaments." },
  { name: "Athletics", icon: "🏃", desc: "Sprint, endurance and fitness conditioning on the track." },
  { name: "Swimming", icon: "🏊", desc: "Learn-to-swim batches and competitive squad training." },
];

const DEMO = {
  owner:  { email: "owner@apex.club",  password: "owner123" },
  admin:  { email: "admin@apex.club",  password: "admin123" },
  coach:  { email: "coach@apex.club",  password: "coach123" },
  member: { email: "member@apex.club", password: "member123" },
};

function seed() {
  return {
    users: [
      { id: 1, name: "Arun Kumar", email: DEMO.owner.email, password: DEMO.owner.password, role: "owner", phone: "9845000001", sport: "-" },
      { id: 2, name: "Priya Nair", email: DEMO.admin.email, password: DEMO.admin.password, role: "admin", phone: "9845000002", sport: "-" },
      { id: 3, name: "Ravi Shankar", email: DEMO.coach.email, password: DEMO.coach.password, role: "coach", phone: "9845000003", sport: "Football" },
      { id: 4, name: "Meena Joseph", email: "meena@apex.club", password: "coach123", role: "coach", phone: "9845000004", sport: "Badminton" },
      { id: 5, name: "Sai Sujay", email: DEMO.member.email, password: DEMO.member.password, role: "member", phone: "9845000005", sport: "Football" },
      { id: 6, name: "Safa", email: "safa@apex.club", password: "member123", role: "member", phone: "9845000006", sport: "Badminton" },
      { id: 7, name: "Sahana", email: "sahana@apex.club", password: "member123", role: "member", phone: "9845000007", sport: "Athletics" },
      { id: 8, name: "Saksham", email: "saksham@apex.club", password: "member123", role: "member", phone: "9845000008", sport: "Cricket" },
      { id: 9, name: "Divya Rao", email: "divya@apex.club", password: "member123", role: "member", phone: "9845000009", sport: "Swimming" },
      { id: 10, name: "Karthik M", email: "karthik@apex.club", password: "member123", role: "member", phone: "9845000010", sport: "Basketball" },
    ],
    schedules: [
      { id: 1, sport: "Football", coach: "Ravi Shankar", day: "Monday", time: "06:00", venue: "Main Turf", level: "All levels" },
      { id: 2, sport: "Football", coach: "Ravi Shankar", day: "Wednesday", time: "06:00", venue: "Main Turf", level: "Advanced" },
      { id: 3, sport: "Badminton", coach: "Meena Joseph", day: "Tuesday", time: "17:30", venue: "Indoor Court 1", level: "Beginner" },
      { id: 4, sport: "Cricket", coach: "Ravi Shankar", day: "Saturday", time: "07:00", venue: "Cricket Ground", level: "All levels" },
      { id: 5, sport: "Athletics", coach: "Meena Joseph", day: "Friday", time: "06:30", venue: "Running Track", level: "All levels" },
      { id: 6, sport: "Swimming", coach: "Meena Joseph", day: "Sunday", time: "08:00", venue: "Pool", level: "Beginner" },
    ],
    events: [
      { id: 1, title: "Inter-Club Football Cup", sport: "Football", date: "2026-12-20", venue: "Main Turf", fee: 200, desc: "Knockout tournament for registered club teams." },
      { id: 2, title: "Badminton Singles Championship", sport: "Badminton", date: "2026-12-27", venue: "Indoor Court 1", fee: 150, desc: "Singles draw for beginner and advanced categories." },
      { id: 3, title: "Annual Sports Day", sport: "Athletics", date: "2027-01-10", venue: "Running Track", fee: 0, desc: "Track events, relays and prize distribution for all members." },
    ],
    announcements: [
      { id: 1, title: "New morning football batch", body: "A new 6 AM football batch starts Monday on the Main Turf. Members can view the updated schedule after login.", date: "2026-12-09", by: "Priya Nair (Admin)" },
      { id: 2, title: "Annual Sports Day registrations open", body: "Registrations for Annual Sports Day are open. Register from the Events page before 5 January.", date: "2026-12-08", by: "Priya Nair (Admin)" },
    ],
    registrations: [ { id: 1, eventId: 1, memberId: 5 } ],
    attendance: [ { id: 1, scheduleId: 1, memberId: 5, date: "2026-12-08", present: true } ],
    payments: [
      { id: 1, memberId: 5, plan: "Monthly", amount: 1000, status: "Paid", due: "2027-01-05" },
      { id: 2, memberId: 6, plan: "Monthly", amount: 1000, status: "Paid", due: "2027-01-06" },
      { id: 3, memberId: 7, plan: "Quarterly", amount: 2700, status: "Pending", due: "2026-12-15" },
      { id: 4, memberId: 8, plan: "Monthly", amount: 1000, status: "Pending", due: "2026-12-14" },
      { id: 5, memberId: 9, plan: "Quarterly", amount: 2700, status: "Paid", due: "2027-02-01" },
      { id: 6, memberId: 10, plan: "Monthly", amount: 1000, status: "Paid", due: "2027-01-02" },
    ],
    reviews: [
      { id: 1, name: "Safa", sport: "Badminton", rating: 5, text: "Best badminton coaching. Courts are clean and the coach gives personal attention.", date: "2026-12-06" },
      { id: 2, name: "Sai Sujay", sport: "Football", rating: 5, text: "Morning football sessions are excellent. Schedule and event updates come on time.", date: "2026-12-07" },
      { id: 3, name: "Sahana", sport: "Athletics", rating: 4, text: "Good track and structured training. Wish there were more evening batches.", date: "2026-12-05" },
      { id: 4, name: "Saksham", sport: "Cricket", rating: 4, text: "Nice ground and match practice every Saturday. Booking nets can be faster.", date: "2026-12-04" },
      { id: 5, name: "Divya Rao", sport: "Swimming", rating: 3, text: "Pool is good but weekend batches get crowded.", date: "2026-12-03" },
      { id: 6, name: "Karthik M", sport: "Basketball", rating: 2, text: "Court lights were not working for two days. Management should fix faster.", date: "2026-12-02" },
      { id: 7, name: "Anonymous Member", sport: "Football", rating: 1, text: "My event registration update came late last month.", date: "2026-12-01" },
    ],
    notifications: [],
    settings: {
      clubWhatsApp: "919845000002",
      clubGmail: "apex.sportsclub@gmail.com",
      webhookUrl: "",
    },
  };
}

const KEY = "apexSportsClubDB";
let db;
try { db = JSON.parse(localStorage.getItem(KEY)) || seed(); } catch { db = seed(); }
/* Migration for browsers that saved the older version */
{
  const fresh = seed();
  for (const k of Object.keys(fresh)) if (db[k] === undefined) db[k] = fresh[k];
  db.settings = { ...fresh.settings, ...(db.settings || {}) };
  try {
    const pending = JSON.parse(localStorage.getItem("apexPendingRegistration"));
    if (pending && !db.users.some((u) => u.email.toLowerCase() === pending.email.toLowerCase())) {
      db.users.push(pending);
      db.payments.push({ id: pending.id + 1, memberId: pending.id, plan: "Monthly", amount: 1000,
        status: "Pending", due: new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10) });
    }
    localStorage.removeItem("apexPendingRegistration");
  } catch {}
}
let session = null;
try { session = JSON.parse(sessionStorage.getItem("apexSession")); } catch { session = null; }

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const saveLocal = () => localStorage.setItem(KEY, JSON.stringify(db));
function save() { saveLocal(); scheduleSupabaseSync(); }
const nextId = (arr) => arr.reduce((m, x) => Math.max(m, x.id), 0) + 1;
const members = () => db.users.filter((u) => u.role === "member");
const coaches = () => db.users.filter((u) => u.role === "coach");
const userById = (id) => db.users.find((u) => u.id === id);
const fmtDate = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

function toast(msg, err = false) {
  const t = $("#toast");
  t.textContent = msg;
  t.className = "toast" + (err ? " err" : "");
  t.hidden = false;
  clearTimeout(t._h);
  t._h = setTimeout(() => (t.hidden = true), 3200);
}

/* ---------- Supabase connection (cloud database + auth) ---------- */
const FALLBACK_SUPABASE = { url: "https://grdlmrilmjofgkqgbcbv.supabase.co", anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdyZGxtcmlsbWpvZmdrcWdiY2J2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY4Njg4MDksImV4cCI6MjExMjQ0NDgwOX0.eU-jmVUdc7p4F6VDJL_STT6czP23kdLTOjV9vxe83jQ" };
const validCfg = (c) => c && c.url && !c.url.includes("YOUR-PROJECT") && c.anonKey && !c.anonKey.includes("YOUR-");
let sb = null;
{
  const cfg = validCfg(window.SUPABASE_CONFIG) ? window.SUPABASE_CONFIG : FALLBACK_SUPABASE;
  if (window.supabase) sb = window.supabase.createClient(cfg.url, cfg.anonKey);
}
function setDbStatus(text, ok) {
  const el = document.querySelector("#dbStatus");
  if (!el) return;
  el.textContent = text;
  el.classList.toggle("off", !ok);
}
const SB_TABLES = {
  profiles: {
    get: () => db.users.map((u) => ({ id: u.id, name: u.name, email: u.email, role: u.role, phone: u.phone, sport: u.sport })),
    set: (rows) => {
      const localPw = Object.fromEntries(db.users.map((u) => [u.email.toLowerCase(), u.password]));
      const demoPw = Object.fromEntries(Object.values(DEMO).map((d) => [d.email, d.password]));
      db.users = rows.map((r) => ({ ...r, password: localPw[r.email.toLowerCase()] || demoPw[r.email.toLowerCase()] || "member123" }));
    },
  },
  schedules: { get: () => db.schedules, set: (rows) => (db.schedules = rows) },
  events: {
    get: () => db.events.map((e) => ({ id: e.id, title: e.title, sport: e.sport, event_date: e.date, venue: e.venue, fee: e.fee, description: e.desc })),
    set: (rows) => (db.events = rows.map((r) => ({ id: r.id, title: r.title, sport: r.sport, date: r.event_date, venue: r.venue, fee: +r.fee, desc: r.description }))),
  },
  announcements: {
    get: () => db.announcements.map((a) => ({ id: a.id, title: a.title, body: a.body, posted_on: a.date, posted_by: a.by })),
    set: (rows) => (db.announcements = rows.map((r) => ({ id: r.id, title: r.title, body: r.body, date: r.posted_on, by: r.posted_by }))),
  },
  reviews: {
    get: () => db.reviews.map((r) => ({ id: r.id, name: r.name, sport: r.sport, rating: r.rating, body: r.text, review_date: r.date })),
    set: (rows) => (db.reviews = rows.map((r) => ({ id: r.id, name: r.name, sport: r.sport, rating: r.rating, text: r.body, date: r.review_date }))),
  },
  registrations: {
    get: () => db.registrations.map((r) => ({ id: r.id, event_id: r.eventId, member_id: r.memberId })),
    set: (rows) => (db.registrations = rows.map((r) => ({ id: r.id, eventId: r.event_id, memberId: r.member_id }))),
  },
  attendance: {
    get: () => db.attendance.map((a) => ({ id: a.id, schedule_id: a.scheduleId, member_id: a.memberId, att_date: a.date, present: a.present })),
    set: (rows) => (db.attendance = rows.map((r) => ({ id: r.id, scheduleId: r.schedule_id, memberId: r.member_id, date: r.att_date, present: r.present }))),
  },
  payments: {
    get: () => db.payments.map((p) => ({ id: p.id, member_id: p.memberId, plan: p.plan, amount: p.amount, status: p.status, due_date: p.due })),
    set: (rows) => (db.payments = rows.map((r) => ({ id: r.id, memberId: r.member_id, plan: r.plan, amount: +r.amount, status: r.status, due: r.due_date }))),
  },
  notifications: {
    get: () => db.notifications.map((n) => ({ id: n.id, type: n.type, user_name: n.user, email: n.email, message: n.message, created_at: n.time })),
    set: (rows) => (db.notifications = rows.map((r) => ({ id: r.id, type: r.type, user: r.user_name, email: r.email, message: r.message, time: r.created_at }))),
  },
  settings: {
    get: () => [{ id: 1, club_whatsapp: db.settings.clubWhatsApp, club_gmail: db.settings.clubGmail, webhook_url: db.settings.webhookUrl }],
    set: (rows) => { if (rows[0]) db.settings = { clubWhatsApp: rows[0].club_whatsapp || "", clubGmail: rows[0].club_gmail || "", webhookUrl: rows[0].webhook_url || "" }; },
  },
};
let sbSyncTimer = null, sbSyncing = false;
function scheduleSupabaseSync() {
  if (!sb) return;
  clearTimeout(sbSyncTimer);
  sbSyncTimer = setTimeout(syncToSupabase, 700);
}
async function syncToSupabase() {
  if (!sb || sbSyncing) return;
  sbSyncing = true;
  try {
    for (const [table, map] of Object.entries(SB_TABLES)) {
      const rows = map.get();
      if (rows.length) {
        const { error } = await sb.from(table).upsert(rows);
        if (error) throw error;
      }
      const { data: existing } = await sb.from(table).select("id");
      const keep = new Set(rows.map((r) => r.id));
      const remove = (existing || []).map((r) => r.id).filter((id) => !keep.has(id));
      if (remove.length) await sb.from(table).delete().in("id", remove);
    }
    setDbStatus("☁️ Database: Supabase connected & synced", true);
  } catch (err) {
    console.warn("Supabase sync failed", err);
    setDbStatus("☁️ Database: Supabase (sync pending — check connection)", false);
  } finally { sbSyncing = false; }
}
async function initSupabase() {
  if (!sb) { setDbStatus("☁️ Connecting to Supabase…", false); return; }
  try {
    const results = await Promise.all(Object.keys(SB_TABLES).map(async (table) => {
      const { data, error } = await sb.from(table).select("*");
      if (error) throw error;
      return [table, data || []];
    }));
    const byTable = Object.fromEntries(results);
    if (!byTable.profiles.length) {
      await syncToSupabase();           // first run: upload seed data
    } else {
      for (const [table, map] of Object.entries(SB_TABLES)) map.set(byTable[table]);
      db.announcements.sort((a, b) => b.id - a.id);
      db.notifications.sort((a, b) => new Date(b.time) - new Date(a.time));
      saveLocal();
    }
    setDbStatus("☁️ Database: Supabase connected & synced", true);
    syncAuthUI(); renderPublic();
    if (session && !document.querySelector("#view-dashboard").hidden) renderDashboard();
  } catch (err) {
    console.warn("Supabase load failed, using local data", err);
    setDbStatus("Supabase not reachable — using local demo data", false);
  }
}
async function supabaseAuth(email, password, localUser) {
  if (!sb) return false;
  try {
    let { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error && localUser) {
      await sb.auth.signUp({ email, password });
      ({ data, error } = await sb.auth.signInWithPassword({ email, password }));
    }
    return !error && !!data.user;
  } catch { return false; }
}

/* ---------- WhatsApp / Gmail helpers ---------- */
const cleanPhone = (p) => {
  let d = String(p || "").replace(/\D/g, "");
  if (d.length === 10) d = "91" + d;
  return d;
};
const waLink = (phone, text) => `https://wa.me/${cleanPhone(phone)}?text=${encodeURIComponent(text)}`;
const gmailLink = (to, subject, body) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

function logNotification(type, user, message) {
  db.notifications.unshift({ id: nextId(db.notifications), type, user: user.name, email: user.email,
    message, time: new Date().toISOString() });
  db.notifications = db.notifications.slice(0, 50);
  save();
}

/* If the club connects a webhook (Make/Zapier/Twilio function etc.),
   every login is POSTed there so WhatsApp/Gmail alerts can be sent automatically. */
function fireWebhook(event, user) {
  const url = (db.settings.webhookUrl || "").trim();
  if (!url) return;
  fetch(url, { method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ event, club: "Apex Sports Club", name: user.name,
      email: user.email, phone: user.phone, role: user.role, time: new Date().toISOString() }) })
    .then(() => toast("Login alert sent to the connected WhatsApp/Gmail webhook."))
    .catch(() => toast("Webhook alert could not be sent. Check the webhook URL in settings.", true));
}

function showLoginAlert(user) {
  const time = new Date().toLocaleString("en-IN");
  const message = `🏆 Apex Sports Club login alert\n\nHi ${user.name}, you logged in as ${user.role} on ${time}.\nIf this was not you, please contact the club office immediately.`;
  logNotification("login", user, message);
  fireWebhook("login", user);
  $("#alertTitle").textContent = `Welcome, ${user.name}!`;
  $("#alertText").textContent = `You logged in as ${user.role}. Get this login alert on your WhatsApp or Gmail:`;
  $("#alertWhatsApp").href = waLink(user.phone, message);
  $("#alertGmail").href = gmailLink(user.email, "Apex Sports Club — Login Alert", message);
  $("#alertModal").hidden = false;
}

/* ---------- Navigation ---------- */
function show(view) {
  if (view === "dashboard" && !session) view = "login";
  document.querySelectorAll(".view").forEach((v) => (v.hidden = v.id !== "view-" + view));
  $("#mainNav").classList.remove("open");
  window.scrollTo({ top: 0 });
  if (view === "dashboard") renderDashboard();
}
document.addEventListener("click", (e) => {
  const nav = e.target.closest("[data-nav]");
  if (nav) { e.preventDefault(); show(nav.dataset.nav); }
});
$("#burger").addEventListener("click", () => $("#mainNav").classList.toggle("open"));
$("#authBtn").addEventListener("click", () => session ? show("dashboard") : openLoginModal());
$("#heroLoginBtn").addEventListener("click", () => session ? show("dashboard") : openLoginModal());
function openLoginModal() { $("#loginModal").hidden = false; $("#mLoginEmail").focus(); }
function closeModals() { $("#loginModal").hidden = true; $("#alertModal").hidden = true; }
document.addEventListener("click", (e) => {
  if (e.target.closest("[data-close-modal]") || e.target.classList.contains("modal-backdrop")) closeModals();
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModals(); });
$("#mForgot").addEventListener("click", (e) => { e.preventDefault(); closeModals(); show("forgot"); });
$("#mRegister").addEventListener("click", (e) => { e.preventDefault(); closeModals(); show("login"); setTab(false); });
document.querySelectorAll("[data-mdemo]").forEach((b) => b.addEventListener("click", () => {
  const d = DEMO[b.dataset.mdemo];
  $("#mLoginEmail").value = d.email;
  $("#mLoginPassword").value = d.password;
  $("#mLoginMsg").textContent = `${b.dataset.mdemo}: ${d.email} / ${d.password} — tap Sign In.`;
  $("#mLoginMsg").className = "form-msg good";
}));
document.querySelectorAll("[data-join]").forEach((b) => b.addEventListener("click", () => {
  show("login"); setTab(false);
  toast(`Create your member account to join the ${b.dataset.join} plan.`);
}));

function syncAuthUI() {
  $("#dashLink").hidden = !session;
  $("#authBtn").textContent = session ? session.name.split(" ")[0] + " · " + session.role : "Login";
}

/* ---------- Public pages ---------- */
function renderHome() {
  $("#heroStats").innerHTML = [
    [members().length, "Members"], [coaches().length, "Coaches"],
    [db.schedules.length, "Weekly sessions"], [db.events.length, "Upcoming events"],
  ].map(([n, l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join("");
  const s = db.schedules[0];
  $("#nextSession").innerHTML = s
    ? `<p><span class="badge">${esc(s.sport)}</span></p><p><strong>${esc(s.day)} · ${esc(s.time)}</strong><br>${esc(s.venue)} with Coach ${esc(s.coach)}</p>` : "<p>No sessions yet.</p>";
  const a = db.announcements[0];
  $("#latestAnnouncement").innerHTML = a ? `<p><strong>${esc(a.title)}</strong><br>${esc(a.body)}</p>` : "<p>No announcements yet.</p>";
  $("#sportsGrid").innerHTML = SPORTS.map((s) =>
    `<article class="card"><div class="icon">${s.icon}</div><h3>${s.name}</h3><p>${s.desc}</p>
     <p><span class="badge">${db.schedules.filter((x) => x.sport === s.name).length} sessions/week</span></p></article>`).join("");
}

function scheduleCard(s) {
  return `<article class="card"><span class="badge">${esc(s.sport)}</span>
    <h3>${esc(s.day)} · ${esc(s.time)}</h3>
    <p>📍 ${esc(s.venue)}<br>🧑‍🏫 Coach ${esc(s.coach)}<br>🎯 ${esc(s.level)}</p></article>`;
}
function renderSchedules() {
  const q = $("#scheduleSearch").value.toLowerCase(), sport = $("#scheduleSport").value;
  const list = db.schedules.filter((s) =>
    (!sport || s.sport === sport) &&
    (s.sport + s.coach + s.venue + s.day).toLowerCase().includes(q));
  $("#scheduleGrid").innerHTML = list.length ? list.map(scheduleCard).join("") : `<p class="empty">No training sessions match your search.</p>`;
}

function eventCard(ev) {
  const count = db.registrations.filter((r) => r.eventId === ev.id).length;
  const mine = session && db.registrations.some((r) => r.eventId === ev.id && r.memberId === session.id);
  let action;
  if (!session) action = `<button class="btn" data-nav="login">Login to register</button>`;
  else if (session.role !== "member") action = `<span class="badge">${count} registered</span>`;
  else if (mine) action = `<button class="btn ghost" data-cancel="${ev.id}">Registered ✓ — Cancel</button>`;
  else action = `<button class="btn" data-register="${ev.id}">Register</button>`;
  return `<article class="card"><span class="badge">${esc(ev.sport)}</span>
    <h3>${esc(ev.title)}</h3>
    <p>📅 ${fmtDate(ev.date)}<br>📍 ${esc(ev.venue)}<br>🎟️ ${ev.fee ? "₹" + ev.fee : "Free"} · ${count} registered</p>
    <p>${esc(ev.desc)}</p>${action}</article>`;
}
function renderEvents() {
  const q = $("#eventSearch").value.toLowerCase();
  const list = db.events.filter((e) => (e.title + e.sport + e.venue).toLowerCase().includes(q));
  $("#eventGrid").innerHTML = list.length ? list.map(eventCard).join("") : `<p class="empty">No events match your search.</p>`;
}

function renderAnnouncements() {
  $("#announcementList").innerHTML = db.announcements.length
    ? db.announcements.map((a) => `<article class="card"><span class="badge">${fmtDate(a.date)}</span>
        <h3>${esc(a.title)}</h3><p>${esc(a.body)}</p><p class="hint">Posted by ${esc(a.by)}</p></article>`).join("")
    : `<p class="empty">No announcements yet.</p>`;
}
/* ---------- Reviews: good up, bad down ---------- */
const starHtml = (r) => `<span class="review-stars">${"★".repeat(r)}<span class="off">${"★".repeat(5 - r)}</span></span>`;
function reviewCard(r) {
  const tag = r.rating >= 4 ? `<span class="badge green">Good review</span>`
    : r.rating === 3 ? `<span class="badge">Average</span>` : `<span class="badge red">Bad review</span>`;
  return `<article class="card">${tag}<h3>${esc(r.name)}</h3>
    <p>${starHtml(r.rating)} <strong>${r.rating}/5</strong></p>
    <p>${esc(r.text)}</p>
    <p class="hint">${esc(r.sport)} · ${fmtDate(r.date)}</p></article>`;
}
function reviewSummaryText() {
  if (!db.reviews.length) return "No reviews yet.";
  const avg = db.reviews.reduce((s, r) => s + r.rating, 0) / db.reviews.length;
  const good = db.reviews.filter((r) => r.rating >= 4).length;
  const bad = db.reviews.filter((r) => r.rating <= 2).length;
  return `⭐ ${avg.toFixed(1)} average from ${db.reviews.length} reviews · ${good} good · ${bad} bad. Good reviews are shown first, bad reviews go down.`;
}
function sortedReviews(list, mode) {
  const arr = [...list];
  if (mode === "worst") arr.sort((a, b) => a.rating - b.rating || b.date.localeCompare(a.date));
  else if (mode === "newest") arr.sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
  else arr.sort((a, b) => b.rating - a.rating || b.date.localeCompare(a.date)); // best first
  return arr;
}
function renderReviews() {
  const filter = $("#reviewFilter").value, sort = $("#reviewSort").value;
  const q = $("#reviewSearch").value.toLowerCase();
  let list = db.reviews.filter((r) =>
    (filter === "all" || (filter === "good" && r.rating >= 4) ||
     (filter === "average" && r.rating === 3) || (filter === "bad" && r.rating <= 2)) &&
    (r.name + r.sport + r.text).toLowerCase().includes(q));
  list = sortedReviews(list, sort);
  $("#reviewSummary").textContent = reviewSummaryText();
  $("#reviewGrid").innerHTML = list.length ? list.map(reviewCard).join("")
    : `<p class="empty">No reviews match this filter.</p>`;
  $("#homeReviewSummary").textContent = reviewSummaryText();
  $("#homeReviews").innerHTML = sortedReviews(db.reviews, "best").slice(0, 3).map(reviewCard).join("");
}
let chosenRating = 5;
function paintStars() {
  document.querySelectorAll("#rvStars button").forEach((b) =>
    b.classList.toggle("on", +b.dataset.star <= chosenRating));
  $("#rvStarHint").textContent = chosenRating + " / 5 stars";
}
document.querySelectorAll("#rvStars button").forEach((b) =>
  b.addEventListener("click", () => { chosenRating = +b.dataset.star; paintStars(); }));
$("#reviewForm").addEventListener("submit", (e) => {
  e.preventDefault();
  db.reviews.unshift({ id: nextId(db.reviews), name: $("#rvName").value.trim(),
    sport: $("#rvSport").value, rating: chosenRating, text: $("#rvText").value.trim(),
    date: new Date().toISOString().slice(0, 10) });
  save(); e.target.reset(); chosenRating = 5; paintStars();
  $("#reviewFilter").value = "all"; $("#reviewSort").value = "best";
  renderReviews();
  toast("Thank you! Your review is posted — good reviews come up first.");
});

function renderCoachesAndContact() {
  $("#coachesGrid").innerHTML = coaches().map((c) => {
    const sessions = db.schedules.filter((s) => s.coach === c.name).length;
    const count = members().filter((m) => m.sport === c.sport).length;
    return `<article class="card"><div class="icon">🧑‍🏫</div><h3>${esc(c.name)}</h3>
      <p><span class="badge">${esc(c.sport)} Coach</span></p>
      <p>${sessions} sessions/week · ${count} members</p>
      <a class="btn ghost ok-link" target="_blank" rel="noopener" href="${waLink(c.phone, `Hi Coach ${c.name}, I want to know about ${c.sport} training at Apex Sports Club.`)}">💬 WhatsApp Coach</a></article>`;
  }).join("");
  $("#clubWhatsApp").href = waLink(db.settings.clubWhatsApp,
    "Hi Apex Sports Club, I want to know about membership, training timings and events.");
  $("#clubGmail").href = gmailLink(db.settings.clubGmail,
    "Apex Sports Club enquiry", "Hi Apex Sports Club,\n\nI want to know about membership, training timings and events.\n\nThank you.");
}

function renderPublic() {
  renderHome(); renderSchedules(); renderEvents(); renderAnnouncements();
  renderReviews(); renderCoachesAndContact();
  setupReveal();
}

/* ---------- Animation: ticker + scroll reveal ---------- */
{
  const items = ["⚽ Football", "🏏 Cricket", "🏸 Badminton", "🏀 Basketball",
    "🏃 Athletics", "🏊 Swimming", "🏆 Inter-Club Football Cup — 20 Dec",
    "⭐ Good reviews first", "💬 WhatsApp alerts", "☁️ Powered by Supabase"];
  const track = document.querySelector("#tickerTrack");
  if (track) track.innerHTML = [...items, ...items]
    .map((t) => `<span>${t.split(" ").slice(0, 1).join("")} <b>${t.split(" ").slice(1).join(" ")}</b></span>`).join("");
}
let revealObserver = null;
function setupReveal() {
  const els = document.querySelectorAll(".card, .panel, .stat-card, .section-title");
  if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in-view")); return; }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((en, i) => {
        if (en.isIntersecting) {
          en.target.style.transitionDelay = Math.min(i * 60, 300) + "ms";
          en.target.classList.add("in-view");
          revealObserver.unobserve(en.target);
        }
      });
    }, { threshold: 0.08 });
  }
  els.forEach((e) => { if (!e.classList.contains("in-view")) { e.classList.add("reveal"); revealObserver.observe(e); } });
}

/* ---------- Auth ---------- */
function setTab(login) {
  $("#tabLogin").classList.toggle("active", login);
  $("#tabRegister").classList.toggle("active", !login);
  $("#loginForm").hidden = !login;
  $("#registerForm").hidden = login;
}
$("#tabLogin").addEventListener("click", () => setTab(true));
$("#tabRegister").addEventListener("click", () => setTab(false));

document.querySelectorAll("[data-demo]").forEach((b) => b.addEventListener("click", () => {
  const d = DEMO[b.dataset.demo];
  setTab(true);
  $("#loginEmail").value = d.email;
  $("#loginPassword").value = d.password;
  $("#demoHint").textContent = `${b.dataset.demo}: ${d.email} / ${d.password} — now tap Sign In.`;
}));

async function doLogin(email, password, msg) {
  const user = db.users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password);
  if (!user) { msg.textContent = "Invalid email or password. Please try again."; msg.className = "form-msg"; return false; }
  if (sb) {
    msg.textContent = "Signing in…"; msg.className = "form-msg good";
    await supabaseAuth(email.trim().toLowerCase(), password, user);
  }
  session = { id: user.id, name: user.name, email: user.email, role: user.role };
  sessionStorage.setItem("apexSession", JSON.stringify(session));
  msg.textContent = "";
  closeModals();
  syncAuthUI(); renderPublic();
  show("dashboard");
  showLoginAlert(user);   // WhatsApp + Gmail login alert window
  return true;
}
$("#loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const typedName = $("#loginName").value.trim();
  const email = $("#loginEmail").value.trim().toLowerCase();
  const user = db.users.find((u) => u.email.toLowerCase() === email);
  if (typedName && user && user.password === $("#loginPassword").value) { user.name = typedName; save(); }
  doLogin(email, $("#loginPassword").value, $("#loginMsg"));
});
$("#modalLoginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  doLogin($("#mLoginEmail").value, $("#mLoginPassword").value, $("#mLoginMsg"));
});

/* ---------- Forgot password ---------- */
let pendingReset = null; // { email, code }
$("#forgotForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = $("#forgotEmail").value.trim().toLowerCase();
  const user = db.users.find((u) => u.email.toLowerCase() === email);
  const msg = $("#forgotMsg");
  if (!user) { msg.textContent = "No account found with this email."; msg.className = "form-msg"; return; }
  const code = String(Math.floor(100000 + Math.random() * 900000));
  pendingReset = { email, code };
  const text = `🏆 Apex Sports Club password reset\n\nHi ${user.name}, your reset code is ${code}. It is valid for this session only. If you did not request this, ignore this message.`;
  $("#resetCodeShown").textContent = code;
  $("#resetWhatsApp").href = waLink(user.phone, text);
  $("#resetGmail").href = gmailLink(user.email, "Apex Sports Club — Password Reset Code", text);
  $("#resetBox").hidden = false;
  msg.textContent = "Reset code generated. Send it to yourself on WhatsApp/Gmail, then enter it below.";
  msg.className = "form-msg good";
  logNotification("password-reset", user, text);
});
$("#resetForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const msg = $("#resetMsg");
  if (!pendingReset || $("#resetCode").value.trim() !== pendingReset.code) {
    msg.textContent = "Wrong reset code. Please check and try again."; msg.className = "form-msg"; return;
  }
  const user = db.users.find((u) => u.email.toLowerCase() === pendingReset.email);
  user.password = $("#resetPassword").value;
  save();
  pendingReset = null;
  $("#resetBox").hidden = true;
  e.target.reset();
  toast("Password changed successfully. Please sign in with your new password.");
  show("login"); setTab(true);
  $("#loginEmail").value = user.email;
});

$("#registerForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = $("#regEmail").value.trim().toLowerCase();
  const msg = $("#regMsg");
  if (db.users.some((u) => u.email.toLowerCase() === email)) {
    msg.textContent = "An account with this email already exists. Please sign in."; msg.className = "form-msg"; return;
  }
  const user = { id: nextId(db.users), name: $("#regName").value.trim(), email,
    password: $("#regPassword").value, role: "member",
    phone: $("#regPhone").value.trim(), sport: $("#regSport").value };
  db.users.push(user);
  db.payments.push({ id: nextId(db.payments), memberId: user.id, plan: "Monthly", amount: 1000, status: "Pending", due: new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10) });
  save();
  msg.textContent = "Account created! Please sign in with your email and password.";
  msg.className = "form-msg good";
  e.target.reset();
  setTab(true);
  $("#loginEmail").value = email;
});

function logout() {
  session = null;
  sessionStorage.removeItem("apexSession");
  syncAuthUI(); renderPublic();
  toast("Logged out successfully.");
  show("home");
}
$("#logoutBtn").addEventListener("click", logout);

/* ---------- Event registration (member) ---------- */
document.addEventListener("click", (e) => {
  const reg = e.target.closest("[data-register]");
  const can = e.target.closest("[data-cancel]");
  if (reg) {
    const eventId = +reg.dataset.register;
    if (db.registrations.some((r) => r.eventId === eventId && r.memberId === session.id))
      return toast("You are already registered for this event.", true);
    db.registrations.push({ id: nextId(db.registrations), eventId, memberId: session.id });
    save(); renderPublic(); if (!$("#view-dashboard").hidden) renderDashboard();
    toast("Registered successfully! See you at the event.");
  }
  if (can) {
    db.registrations = db.registrations.filter((r) => !(r.eventId === +can.dataset.cancel && r.memberId === session.id));
    save(); renderPublic(); if (!$("#view-dashboard").hidden) renderDashboard();
    toast("Registration cancelled.");
  }
});

/* ---------- Dashboards ---------- */
const statCards = (arr) => arr.map(([n, l]) => `<div class="stat-card"><b>${n}</b><span>${l}</span></div>`).join("");
const table = (head, rows) => rows.length
  ? `<div class="table-wrap"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div>`
  : `<p class="empty">Nothing here yet.</p>`;

function renderDashboard() {
  if (!session) return show("login");
  $("#dashRole").textContent = session.role + " dashboard";
  $("#dashTitle").textContent = "Welcome, " + session.name;
  ({ member: memberDash, coach: coachDash, admin: adminDash, owner: ownerDash })[session.role]();
  if (session.role === "admin" || session.role === "owner") appendIntegrationPanel();
}

/* WhatsApp/Gmail connection settings + notification log (admin & owner) */
function appendIntegrationPanel() {
  const s = db.settings;
  $("#dashContent").insertAdjacentHTML("beforeend", `
    <div class="panel"><h3>💬 WhatsApp &amp; ✉️ Gmail connection</h3>
      <p class="hint">Login alerts and password-reset codes are ready-made messages the user sends on WhatsApp/Gmail.
      For fully automatic sending, connect a webhook (Make / Zapier / Twilio function) — every login will be sent to it.</p>
      <form id="settingsForm" class="form-grid">
        <label>Club WhatsApp number<input id="setWhatsApp" value="${esc(s.clubWhatsApp)}" placeholder="919876543210"></label>
        <label>Club Gmail<input id="setGmail" type="email" value="${esc(s.clubGmail)}" placeholder="club@gmail.com"></label>
        <label class="wide">Automatic alert webhook URL (optional)<input id="setWebhook" value="${esc(s.webhookUrl)}" placeholder="https://hook.example.com/..."></label>
        <button class="btn wide" type="submit">Save Connection Settings</button>
      </form>
      <div class="demo-btns mt-form">
        <a class="btn ok-link" target="_blank" rel="noopener" href="${waLink(s.clubWhatsApp, "Hi Apex Sports Club, this is a test message from the website.")}">💬 Test WhatsApp</a>
        <a class="btn ghost ok-link" target="_blank" rel="noopener" href="${gmailLink(s.clubGmail, "Apex Sports Club — Test", "This is a test email from the Apex Sports Club website.")}">✉️ Test Gmail</a>
        <a class="btn ghost ok-link" href="admin.html">🛠️ Open Admin Dashboard page</a>
      </div>
    </div>
    <div class="panel"><h3>Notification log</h3>
      ${table(["Type", "User", "Time"], db.notifications.slice(0, 10).map((n) =>
        `<tr><td><span class="badge">${esc(n.type)}</span></td><td>${esc(n.user)}<br><span class="hint">${esc(n.email)}</span></td>
         <td>${new Date(n.time).toLocaleString("en-IN")}</td></tr>`))}
    </div>
    <div class="panel"><h3>Reviews (${db.reviews.length}) — good first, bad down</h3>
      ${table(["Rating", "Review", ""], sortedReviews(db.reviews, "best").map((r) =>
        `<tr><td>${starHtml(r.rating)} ${r.rating}/5</td>
         <td><strong>${esc(r.name)}</strong> · ${esc(r.sport)}<br>${esc(r.text)}</td>
         <td><button class="btn danger" data-del-review="${r.id}">Delete</button></td></tr>`))}
    </div>`);
  $("#settingsForm").addEventListener("submit", (e) => {
    e.preventDefault();
    db.settings = { clubWhatsApp: cleanPhone($("#setWhatsApp").value),
      clubGmail: $("#setGmail").value.trim(), webhookUrl: $("#setWebhook").value.trim() };
    save(); renderPublic();
    toast("WhatsApp/Gmail connection settings saved.");
  });
}

function memberDash() {
  const me = userById(session.id);
  const myEvents = db.registrations.filter((r) => r.memberId === me.id)
    .map((r) => db.events.find((e) => e.id === r.eventId)).filter(Boolean);
  const mySessions = db.schedules.filter((s) => s.sport === me.sport);
  const pay = db.payments.find((p) => p.memberId === me.id);
  const present = db.attendance.filter((a) => a.memberId === me.id && a.present).length;
  $("#dashStats").innerHTML = statCards([
    [mySessions.length, `Weekly ${me.sport} sessions`], [myEvents.length, "Events registered"],
    [present, "Sessions attended"], [pay ? pay.status : "-", "Membership payment"],
  ]);
  $("#dashContent").innerHTML = `
    <div class="two-col">
      <div class="panel"><h3>My training schedule (${esc(me.sport)})</h3>
        ${mySessions.length ? mySessions.map((s) => `<p><strong>${esc(s.day)} ${esc(s.time)}</strong> · ${esc(s.venue)} · Coach ${esc(s.coach)}</p>`).join("") : `<p class="empty">No sessions for your sport yet.</p>`}
      </div>
      <div class="panel"><h3>My profile &amp; membership</h3>
        <p>👤 ${esc(me.name)}<br>✉️ ${esc(me.email)}<br>📱 ${esc(me.phone)}<br>🏅 Sport: ${esc(me.sport)}</p>
        ${pay ? `<p>Plan: <strong>${esc(pay.plan)}</strong> · ₹${pay.amount} · <span class="badge ${pay.status === "Paid" ? "green" : "red"}">${pay.status}</span><br><span class="hint">Due ${fmtDate(pay.due)}</span></p>` : ""}
      </div>
    </div>
    <div class="panel"><h3>Events — register here</h3><div class="grid cards">${db.events.map(eventCard).join("")}</div></div>
    <div class="panel"><h3>Latest announcements</h3>
      ${db.announcements.slice(0, 3).map((a) => `<p><strong>${esc(a.title)}</strong> — ${esc(a.body)}</p>`).join("") || `<p class="empty">No announcements.</p>`}
    </div>`;
}

function coachDash() {
  const me = userById(session.id);
  const mySessions = db.schedules.filter((s) => s.coach === me.name);
  const myMembers = members().filter((m) => m.sport === me.sport);
  $("#dashStats").innerHTML = statCards([
    [mySessions.length, "My weekly sessions"], [myMembers.length, `My ${me.sport} members`],
    [db.attendance.filter((a) => mySessions.some((s) => s.id === a.scheduleId)).length, "Attendance records"],
    [db.events.length, "Upcoming club events"],
  ]);
  $("#dashContent").innerHTML = `
    <div class="two-col">
      <div class="panel"><h3>My sessions</h3>
        ${mySessions.length ? mySessions.map((s) => `<p><span class="badge">${esc(s.sport)}</span> <strong>${esc(s.day)} ${esc(s.time)}</strong> · ${esc(s.venue)} · ${esc(s.level)}</p>`).join("") : `<p class="empty">No sessions assigned to you yet. Ask the admin to add one.</p>`}
      </div>
      <div class="panel"><h3>Mark attendance</h3>
        <form id="attendanceForm">
          <label>Session<select id="attSession" required>${mySessions.map((s) => `<option value="${s.id}">${esc(s.sport)} — ${esc(s.day)} ${esc(s.time)}, ${esc(s.venue)}</option>`).join("")}</select></label>
          <label>Date<input type="date" id="attDate" required value="${new Date().toISOString().slice(0, 10)}"></label>
          <div id="attMembers">${myMembers.length ? myMembers.map((m) =>
            `<label class="check-row"><input type="checkbox" value="${m.id}" checked> ${esc(m.name)} <span class="hint">${esc(m.email)}</span></label>`).join("")
            : `<p class="empty">No members in your sport yet.</p>`}</div>
          <button class="btn full" type="submit" ${mySessions.length ? "" : "disabled"}>Save Attendance</button>
        </form>
      </div>
    </div>
    <div class="panel"><h3>My members</h3>
      ${table(["Name", "Email", "Phone", "Sport"], myMembers.map((m) =>
        `<tr><td>${esc(m.name)}</td><td>${esc(m.email)}</td><td>${esc(m.phone)}</td><td>${esc(m.sport)}</td></tr>`))}
    </div>`;
  $("#attendanceForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const scheduleId = +$("#attSession").value, date = $("#attDate").value;
    const checked = [...document.querySelectorAll("#attMembers input:checked")].map((c) => +c.value);
    let added = 0, skipped = 0;
    myMembers.forEach((m) => {
      if (db.attendance.some((a) => a.scheduleId === scheduleId && a.memberId === m.id && a.date === date)) { skipped++; return; }
      db.attendance.push({ id: nextId(db.attendance), scheduleId, memberId: m.id, date, present: checked.includes(m.id) });
      added++;
    });
    save();
    toast(added ? `Attendance saved for ${added} member(s).` : "Attendance already marked for this session and date.", !added);
    renderDashboard();
  });
}

function adminDash() {
  $("#dashStats").innerHTML = statCards([
    [members().length, "Total members"], [coaches().length, "Coaches"],
    [db.schedules.length, "Weekly sessions"], [db.registrations.length, "Event registrations"],
  ]);
  const sportOpts = SPORTS.map((s) => `<option>${s.name}</option>`).join("");
  const coachOpts = coaches().map((c) => `<option>${esc(c.name)}</option>`).join("");
  $("#dashContent").innerHTML = `
    <div class="panel"><h3>Members</h3>
      ${table(["Name", "Email", "Phone", "Sport", ""], members().map((m) =>
        `<tr><td>${esc(m.name)}</td><td>${esc(m.email)}</td><td>${esc(m.phone)}</td><td>${esc(m.sport)}</td>
         <td><button class="btn danger" data-del-member="${m.id}">Delete</button></td></tr>`))}
      <h3 class="mt">Add member</h3>
      <form id="addMemberForm" class="form-grid">
        <label>Name<input id="amName" required></label>
        <label>Email<input id="amEmail" type="email" required></label>
        <label>Phone<input id="amPhone" required pattern="[0-9+ -]{10,15}"></label>
        <label>Sport<select id="amSport">${sportOpts}</select></label>
        <button class="btn wide" type="submit">Add Member</button>
      </form>
    </div>
    <div class="two-col">
      <div class="panel"><h3>Training schedules</h3>
        ${table(["Sport", "When", "Venue", ""], db.schedules.map((s) =>
          `<tr><td>${esc(s.sport)}</td><td>${esc(s.day)} ${esc(s.time)}<br><span class="hint">Coach ${esc(s.coach)}</span></td><td>${esc(s.venue)}</td>
           <td><button class="btn danger" data-del-schedule="${s.id}">Delete</button></td></tr>`))}
        <h3 class="mt">Add schedule</h3>
        <form id="addScheduleForm" class="form-grid">
          <label>Sport<select id="asSport">${sportOpts}</select></label>
          <label>Coach<select id="asCoach">${coachOpts}</select></label>
          <label>Day<select id="asDay">${["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].map((d) => `<option>${d}</option>`).join("")}</select></label>
          <label>Time<input id="asTime" type="time" required></label>
          <label>Venue<input id="asVenue" required placeholder="Main Turf"></label>
          <label>Level<select id="asLevel"><option>All levels</option><option>Beginner</option><option>Advanced</option></select></label>
          <button class="btn wide" type="submit">Add Schedule</button>
        </form>
      </div>
      <div>
        <div class="panel"><h3>Events</h3>
          ${table(["Event", "Date", "Registered", ""], db.events.map((ev) =>
            `<tr><td>${esc(ev.title)}</td><td>${fmtDate(ev.date)}</td><td>${db.registrations.filter((r) => r.eventId === ev.id).length}</td>
             <td><button class="btn danger" data-del-event="${ev.id}">Delete</button></td></tr>`))}
          <h3 class="mt">Add event</h3>
          <form id="addEventForm" class="form-grid">
            <label class="wide">Title<input id="aeTitle" required></label>
            <label>Sport<select id="aeSport">${sportOpts}</select></label>
            <label>Date<input id="aeDate" type="date" required></label>
            <label>Venue<input id="aeVenue" required></label>
            <label>Fee (₹)<input id="aeFee" type="number" min="0" value="0" required></label>
            <label class="wide">Description<textarea id="aeDesc" rows="2"></textarea></label>
            <button class="btn wide" type="submit">Add Event</button>
          </form>
        </div>
        <div class="panel"><h3>Post announcement</h3>
          <form id="addAnnouncementForm">
            <label>Title<input id="aaTitle" required></label>
            <label>Message<textarea id="aaBody" rows="3" required></textarea></label>
            <button class="btn full" type="submit">Post Announcement</button>
          </form>
          ${db.announcements.map((a) => `<p><strong>${esc(a.title)}</strong> <span class="hint">${fmtDate(a.date)}</span>
            <button class="btn danger" data-del-announcement="${a.id}">Delete</button></p>`).join("")}
        </div>
      </div>
    </div>`;
  bindAdminForms();
}

function bindAdminForms() {
  $("#addMemberForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("#amEmail").value.trim().toLowerCase();
    if (db.users.some((u) => u.email.toLowerCase() === email)) return toast("A user with this email already exists.", true);
    const u = { id: nextId(db.users), name: $("#amName").value.trim(), email, password: "member123",
      role: "member", phone: $("#amPhone").value.trim(), sport: $("#amSport").value };
    db.users.push(u);
    db.payments.push({ id: nextId(db.payments), memberId: u.id, plan: "Monthly", amount: 1000, status: "Pending", due: new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10) });
    save(); renderPublic(); renderDashboard();
    toast(`Member ${u.name} added. Default password: member123`);
  });
  $("#addScheduleForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const s = { id: nextId(db.schedules), sport: $("#asSport").value, coach: $("#asCoach").value,
      day: $("#asDay").value, time: $("#asTime").value, venue: $("#asVenue").value.trim(), level: $("#asLevel").value };
    const clash = db.schedules.some((x) => x.day === s.day && x.time === s.time &&
      (x.venue.toLowerCase() === s.venue.toLowerCase() || x.coach === s.coach));
    if (clash) return toast("Schedule clash: same day/time at this venue or with this coach.", true);
    db.schedules.push(s); save(); renderPublic(); renderDashboard();
    toast("Training schedule added and visible to members.");
  });
  $("#addEventForm").addEventListener("submit", (e) => {
    e.preventDefault();
    db.events.push({ id: nextId(db.events), title: $("#aeTitle").value.trim(), sport: $("#aeSport").value,
      date: $("#aeDate").value, venue: $("#aeVenue").value.trim(), fee: +$("#aeFee").value, desc: $("#aeDesc").value.trim() });
    save(); renderPublic(); renderDashboard();
    toast("Event added. Members can now register.");
  });
  $("#addAnnouncementForm").addEventListener("submit", (e) => {
    e.preventDefault();
    db.announcements.unshift({ id: nextId(db.announcements), title: $("#aaTitle").value.trim(),
      body: $("#aaBody").value.trim(), date: new Date().toISOString().slice(0, 10), by: session.name + " (Admin)" });
    save(); renderPublic(); renderDashboard();
    toast("Announcement posted for all members and coaches.");
  });
}

function ownerDash() {
  const paid = db.payments.filter((p) => p.status === "Paid");
  const revenue = paid.reduce((sum, p) => sum + p.amount, 0);
  const pending = db.payments.filter((p) => p.status === "Pending").length;
  $("#dashStats").innerHTML = statCards([
    [members().length, "Total members"], [coaches().length, "Coaches"],
    ["₹" + revenue.toLocaleString("en-IN"), "Membership revenue"], [pending, "Payments pending"],
  ]);
  const bySport = SPORTS.map((s) => [s.name, members().filter((m) => m.sport === s.name).length]);
  const max = Math.max(1, ...bySport.map(([, n]) => n));
  const staff = db.users.filter((u) => u.role !== "member");
  $("#dashContent").innerHTML = `
    <div class="two-col">
      <div class="panel"><h3>Members by sport</h3>
        ${bySport.map(([name, n]) => `<div class="bar-row"><span>${name}</span><span class="bar"><i style="width:${(n / max) * 100}%"></i></span><b>${n}</b></div>`).join("")}
        <h3 class="mt">Club overview</h3>
        <p>📅 ${db.schedules.length} weekly training sessions<br>🏆 ${db.events.length} upcoming events · ${db.registrations.length} registrations<br>📣 ${db.announcements.length} announcements posted<br>✅ ${db.attendance.filter((a) => a.present).length} attendance records marked present</p>
      </div>
      <div class="panel"><h3>Staff</h3>
        ${table(["Name", "Role", "Email"], staff.map((u) =>
          `<tr><td>${esc(u.name)}</td><td><span class="badge">${esc(u.role)}</span></td><td>${esc(u.email)}</td></tr>`))}
        <h3 class="mt">Add coach / admin</h3>
        <form id="addStaffForm" class="form-grid">
          <label>Name<input id="stName" required></label>
          <label>Email<input id="stEmail" type="email" required></label>
          <label>Role<select id="stRole"><option value="coach">Coach</option><option value="admin">Admin</option></select></label>
          <label>Sport (for coach)<select id="stSport">${SPORTS.map((s) => `<option>${s.name}</option>`).join("")}</select></label>
          <button class="btn wide" type="submit">Add Staff</button>
        </form>
      </div>
    </div>
    <div class="panel"><h3>Membership payments</h3>
      ${table(["Member", "Plan", "Amount", "Status", "Due", ""], db.payments.map((p) => {
        const m = userById(p.memberId);
        return `<tr><td>${esc(m ? m.name : "-")}</td><td>${esc(p.plan)}</td><td>₹${p.amount}</td>
          <td><span class="badge ${p.status === "Paid" ? "green" : "red"}">${p.status}</span></td><td>${fmtDate(p.due)}</td>
          <td>${p.status === "Pending" ? `<button class="btn ok" data-pay="${p.id}">Mark Paid</button>` : ""}</td></tr>`;
      }))}
    </div>`;
  $("#addStaffForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("#stEmail").value.trim().toLowerCase();
    if (db.users.some((u) => u.email.toLowerCase() === email)) return toast("A user with this email already exists.", true);
    const role = $("#stRole").value;
    db.users.push({ id: nextId(db.users), name: $("#stName").value.trim(), email,
      password: role + "123", role, phone: "-", sport: role === "coach" ? $("#stSport").value : "-" });
    save(); renderPublic(); renderDashboard();
    toast(`${role} added. Default password: ${role}123`);
  });
}

/* ---------- Admin/owner delete + payment actions ---------- */
document.addEventListener("click", (e) => {
  const del = (attr, fn, msg) => {
    const el = e.target.closest(`[data-${attr}]`);
    if (!el) return false;
    fn(+el.dataset[attr.replace(/-([a-z])/g, (_, c) => c.toUpperCase())]);
    save(); renderPublic(); renderDashboard(); toast(msg);
    return true;
  };
  if (del("del-member", (id) => {
    db.users = db.users.filter((u) => u.id !== id);
    db.registrations = db.registrations.filter((r) => r.memberId !== id);
    db.attendance = db.attendance.filter((a) => a.memberId !== id);
    db.payments = db.payments.filter((p) => p.memberId !== id);
  }, "Member deleted.")) return;
  if (del("del-schedule", (id) => { db.schedules = db.schedules.filter((s) => s.id !== id); }, "Schedule deleted.")) return;
  if (del("del-event", (id) => {
    db.events = db.events.filter((ev) => ev.id !== id);
    db.registrations = db.registrations.filter((r) => r.eventId !== id);
  }, "Event deleted.")) return;
  if (del("del-announcement", (id) => { db.announcements = db.announcements.filter((a) => a.id !== id); }, "Announcement deleted.")) return;
  if (del("del-review", (id) => { db.reviews = db.reviews.filter((r) => r.id !== id); }, "Review deleted.")) return;
  const pay = e.target.closest("[data-pay]");
  if (pay) {
    const p = db.payments.find((x) => x.id === +pay.dataset.pay);
    if (p) { p.status = "Paid"; save(); renderDashboard(); toast("Payment marked as Paid."); }
  }
});

/* ---------- Init ---------- */
$("#scheduleSport").innerHTML = `<option value="">All sports</option>` + SPORTS.map((s) => `<option>${s.name}</option>`).join("");
$("#regSport").innerHTML = SPORTS.map((s) => `<option>${s.name}</option>`).join("");
$("#rvSport").innerHTML = SPORTS.map((s) => `<option>${s.name}</option>`).join("");
$("#reviewFilter").addEventListener("change", renderReviews);
$("#reviewSort").addEventListener("change", renderReviews);
$("#reviewSearch").addEventListener("input", renderReviews);
paintStars();
$("#scheduleSearch").addEventListener("input", renderSchedules);
$("#scheduleSport").addEventListener("change", renderSchedules);
$("#eventSearch").addEventListener("input", renderEvents);
saveLocal();
syncAuthUI();
renderPublic();
{
  const hash = location.hash.replace("#", "");
  show(["reviews", "events", "schedules", "announcements", "dashboard", "login"].includes(hash) ? hash : "home");
}
initSupabase();
