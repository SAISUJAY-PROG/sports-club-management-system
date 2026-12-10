"use strict";
/* Apex Sports Club — Admin login + dashboard (shares the website database) */
const KEY = "apexSportsClubDB";
let db = null;
try { db = JSON.parse(localStorage.getItem(KEY)); } catch { db = null; }
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const save = () => localStorage.setItem(KEY, JSON.stringify(db));
const fmtDate = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
let admin = null;
try { admin = JSON.parse(sessionStorage.getItem("apexAdminSession")); } catch { admin = null; }

function toast(msg, err = false) {
  const t = $("#toast");
  t.textContent = msg;
  t.className = "toast" + (err ? " err" : "");
  t.hidden = false;
  clearTimeout(t._h);
  t._h = setTimeout(() => (t.hidden = true), 3200);
}
const table = (head, rows) => rows.length
  ? `<div class="table-wrap"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div>`
  : `<p class="empty">Nothing here yet.</p>`;
const stars = (r) => `<span class="review-stars">${"★".repeat(r)}<span class="off">${"★".repeat(5 - r)}</span></span>`;

document.querySelectorAll("[data-ademo]").forEach((b) => b.addEventListener("click", () => {
  const role = b.dataset.ademo;
  $("#adminEmail").value = role + "@apex.club";
  $("#adminPassword").value = role + "123";
}));

$("#adminLoginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const msg = $("#adminMsg");
  if (!db) { msg.textContent = "Open the main website once first so the club database is created."; return; }
  const email = $("#adminEmail").value.trim().toLowerCase();
  const user = db.users.find((u) => u.email.toLowerCase() === email && u.password === $("#adminPassword").value);
  if (!user) { msg.textContent = "Invalid email or password."; msg.className = "form-msg"; return; }
  if (user.role !== "admin" && user.role !== "owner") {
    msg.textContent = "Access denied. This dashboard is only for admin and owner accounts.";
    msg.className = "form-msg"; return;
  }
  const typed = $("#adminName").value.trim();
  if (typed) { user.name = typed; save(); }
  admin = { id: user.id, name: user.name, role: user.role, email: user.email };
  sessionStorage.setItem("apexAdminSession", JSON.stringify(admin));
  if (Array.isArray(db.notifications)) {
    db.notifications.unshift({ id: db.notifications.reduce((m, n) => Math.max(m, n.id), 0) + 1,
      type: "admin-login", user: user.name, email: user.email,
      message: `Admin dashboard login by ${user.name} (${user.role})`, time: new Date().toISOString() });
    save();
  }
  toast(`Welcome, ${user.name}! Admin dashboard opened.`);
  render();

});

$("#adminLogout").addEventListener("click", () => {
  admin = null;
  sessionStorage.removeItem("apexAdminSession");
  toast("Admin logged out.");
  render();
});

function render() {
  const loggedIn = !!admin && !!db;
  $("#adminLoginView").hidden = loggedIn;
  $("#adminDashView").hidden = !loggedIn;
  $("#adminLogout").hidden = !loggedIn;
  if (!loggedIn) return;

  const members = db.users.filter((u) => u.role === "member");
  const coaches = db.users.filter((u) => u.role === "coach");
  const reviews = [...(db.reviews || [])].sort((a, b) => b.rating - a.rating);
  const avg = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : "-";
  const pending = (db.payments || []).filter((p) => p.status === "Pending").length;
  $("#adminTitle").textContent = "Welcome, " + admin.name;
  $("#adminStats").innerHTML = [
    [members.length, "Total members"], [coaches.length, "Coaches"],
    [(db.schedules || []).length, "Weekly sessions"], [(db.events || []).length, "Events"],
    [(db.registrations || []).length, "Event registrations"], [pending, "Payments pending"],
    ["⭐ " + avg, `Average review (${reviews.length})`],
    [(db.notifications || []).length, "Notifications logged"],
  ].map(([n, l]) => `<div class="stat-card"><b>${n}</b><span>${l}</span></div>`).join("");

  const userName = (id) => { const u = db.users.find((x) => x.id === id); return u ? u.name : "-"; };
  $("#adminContent").innerHTML = `
    <div class="panel"><h3>Members</h3>
      ${table(["Name", "Email", "Phone", "Sport", ""], members.map((m) =>
        `<tr><td>${esc(m.name)}</td><td>${esc(m.email)}</td><td>${esc(m.phone)}</td><td>${esc(m.sport)}</td>
         <td><button class="btn danger" data-del-member="${m.id}">Delete</button></td></tr>`))}
    </div>
    <div class="two-col">
      <div class="panel"><h3>Training schedules</h3>
        ${table(["Sport", "When", "Venue"], (db.schedules || []).map((s) =>
          `<tr><td>${esc(s.sport)}</td><td>${esc(s.day)} ${esc(s.time)}<br><span class="hint">Coach ${esc(s.coach)}</span></td><td>${esc(s.venue)}</td></tr>`))}
      </div>
      <div class="panel"><h3>Events &amp; registrations</h3>
        ${table(["Event", "Date", "Registered"], (db.events || []).map((ev) =>
          `<tr><td>${esc(ev.title)}</td><td>${fmtDate(ev.date)}</td>
           <td>${(db.registrations || []).filter((r) => r.eventId === ev.id).length}</td></tr>`))}
        <h3 class="mt">Recent registrations</h3>
        ${table(["Member", "Event"], (db.registrations || []).slice(-8).reverse().map((r) => {
          const ev = (db.events || []).find((e) => e.id === r.eventId);
          return `<tr><td>${esc(userName(r.memberId))}</td><td>${esc(ev ? ev.title : "-")}</td></tr>`;
        }))}
      </div>
    </div>
    <div class="two-col">
      <div class="panel"><h3>Reviews — good first, bad down</h3>
        ${table(["Rating", "Review", ""], reviews.map((r) =>
          `<tr><td>${stars(r.rating)} ${r.rating}/5</td>
           <td><strong>${esc(r.name)}</strong> · ${esc(r.sport)}<br>${esc(r.text)}</td>
           <td><button class="btn danger" data-del-review="${r.id}">Delete</button></td></tr>`))}
      </div>
      <div>
        <div class="panel"><h3>Announcements</h3>
          ${(db.announcements || []).map((a) => `<p><strong>${esc(a.title)}</strong> <span class="hint">${fmtDate(a.date)}</span><br>${esc(a.body)}</p>`).join("") || `<p class="empty">No announcements.</p>`}
        </div>
        <div class="panel"><h3>Notification log (login / reset alerts)</h3>
          ${table(["Type", "User", "Time"], (db.notifications || []).slice(0, 10).map((n) =>
            `<tr><td><span class="badge">${esc(n.type)}</span></td><td>${esc(n.user)}</td>
             <td>${new Date(n.time).toLocaleString("en-IN")}</td></tr>`))}
        </div>
      </div>
    </div>
    <p class="hint">To add members, schedules, events and announcements, use the Admin dashboard inside the
    <a class="link" href="index.html">main website</a> after logging in as admin.</p>`;
}

document.addEventListener("click", (e) => {
  const dm = e.target.closest("[data-del-member]");
  const dr = e.target.closest("[data-del-review]");
  if (dm) {
    const id = +dm.dataset.delMember;
    db.users = db.users.filter((u) => u.id !== id);
    db.registrations = (db.registrations || []).filter((r) => r.memberId !== id);
    db.attendance = (db.attendance || []).filter((a) => a.memberId !== id);
    db.payments = (db.payments || []).filter((p) => p.memberId !== id);
    save(); render(); toast("Member deleted.");
  }
  if (dr) {
    db.reviews = (db.reviews || []).filter((r) => r.id !== +dr.dataset.delReview);
    save(); render(); toast("Review deleted.");
  }
});

render();
/* Pull fresh data from Supabase when connected */
(async () => {
const FALLBACK_SUPABASE = { url: "https://grdlmrilmjofgkqgbcbv.supabase.co", anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdyZGxtcmlsbWpvZmdrcWdiY2J2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY4Njg4MDksImV4cCI6MjExMjQ0NDgwOX0.eU-jmVUdc7p4F6VDJL_STT6czP23kdLTOjV9vxe83jQ" };
const validCfg = (c) => c && c.url && !c.url.includes("YOUR-PROJECT") && c.anonKey && !c.anonKey.includes("YOUR-");
  const cfg = validCfg(window.SUPABASE_CONFIG) ? window.SUPABASE_CONFIG : FALLBACK_SUPABASE;
  const el = $("#dbStatus");
  if (el) el.textContent = "☁️ Connecting to Supabase…";
  if (!window.supabase) {
    if (el) el.textContent = "Supabase library not loaded — refresh the page";
    return;
  }
  try {
    const sb = window.supabase.createClient(cfg.url, cfg.anonKey);
    const tables = ["profiles","schedules","events","announcements","reviews",
                    "registrations","attendance","payments","notifications"];
    const out = {};
    for (const t of tables) {
      const { data, error } = await sb.from(t).select("*");
      if (error) throw error;
      out[t] = data || [];
    }
    if (out.profiles.length) {
      const localPw = Object.fromEntries(((db && db.users) || []).map((u) => [u.email.toLowerCase(), u.password]));
      db = db || {};
      db.users = out.profiles.map((r) => ({ ...r, password: localPw[r.email.toLowerCase()] ||
        ({ "owner@apex.club": "owner123", "admin@apex.club": "admin123",
           "coach@apex.club": "coach123", "member@apex.club": "member123" })[r.email.toLowerCase()] || "member123" }));
      db.schedules = out.schedules;
      db.events = out.events.map((r) => ({ ...r, date: r.event_date, desc: r.description, fee: +r.fee }));
      db.announcements = out.announcements.map((r) => ({ ...r, date: r.posted_on, by: r.posted_by }));
      db.reviews = out.reviews.map((r) => ({ ...r, text: r.body, date: r.review_date }));
      db.registrations = out.registrations.map((r) => ({ id: r.id, eventId: r.event_id, memberId: r.member_id }));
      db.attendance = out.attendance.map((r) => ({ id: r.id, scheduleId: r.schedule_id, memberId: r.member_id, date: r.att_date, present: r.present }));
      db.payments = out.payments.map((r) => ({ ...r, memberId: r.member_id, amount: +r.amount, due: r.due_date }));
      db.notifications = out.notifications.map((r) => ({ id: r.id, type: r.type, user: r.user_name, email: r.email, message: r.message, time: r.created_at }));
      save();
    }
    if (el) { el.textContent = "☁️ Database: Supabase connected"; el.classList.remove("off"); }
    render();
  } catch (err) {
    console.warn("Supabase load failed", err);
    if (el) el.textContent = "Supabase not reachable — using local demo data";
  }
})();
