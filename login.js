"use strict";
/* Apex Sports Club — Login Page (Supabase Auth + demo fallback) */
const $ = (s) => document.querySelector(s);
const KEY = "apexSportsClubDB";
const DEMO = {
  owner:  { email: "owner@apex.club",  password: "owner123",  name: "Arun Kumar",   role: "owner",  phone: "9845000001" },
  admin:  { email: "admin@apex.club",  password: "admin123",  name: "Priya Nair",   role: "admin",  phone: "9845000002" },
  coach:  { email: "coach@apex.club",  password: "coach123",  name: "Ravi Shankar", role: "coach",  phone: "9845000003" },
  member: { email: "member@apex.club", password: "member123", name: "Sai Sujay",    role: "member", phone: "9845000005" },
};
let db = null;
try { db = JSON.parse(localStorage.getItem(KEY)); } catch { db = null; }
const saveDb = () => { if (db) localStorage.setItem(KEY, JSON.stringify(db)); };

/* Supabase client (only when real config is present) */
const FALLBACK_SUPABASE = { url: "https://grdlmrilmjofgkqgbcbv.supabase.co", anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdyZGxtcmlsbWpvZmdrcWdiY2J2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY4Njg4MDksImV4cCI6MjExMjQ0NDgwOX0.eU-jmVUdc7p4F6VDJL_STT6czP23kdLTOjV9vxe83jQ" };
const validCfg = (c) => c && c.url && !c.url.includes("YOUR-PROJECT") && c.anonKey && !c.anonKey.includes("YOUR-");
let sb = null;
const cfg = validCfg(window.SUPABASE_CONFIG) ? window.SUPABASE_CONFIG : FALLBACK_SUPABASE;
if (window.supabase) sb = window.supabase.createClient(cfg.url, cfg.anonKey);
function setDbStatus() {
  const el = $("#dbStatus");
  if (sb) { el.textContent = "☁️ Database: Supabase connected"; el.classList.remove("off"); }
  else { el.textContent = "☁️ Connecting to Supabase…"; el.classList.add("off"); }
}
setDbStatus();

const cleanPhone = (p) => { let d = String(p || "").replace(/\D/g, ""); if (d.length === 10) d = "91" + d; return d; };
const waLink = (phone, text) => `https://wa.me/${cleanPhone(phone)}?text=${encodeURIComponent(text)}`;
const gmailLink = (to, subject, body) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

$("#burger").addEventListener("click", () => $("#mainNav").classList.toggle("open"));
function setTab(login) {
  $("#tabLogin").classList.toggle("active", login);
  $("#tabRegister").classList.toggle("active", !login);
  $("#loginForm").hidden = !login;
  $("#registerForm").hidden = login;
  if (login) $("#forgotBox").hidden = true;
}
$("#tabLogin").addEventListener("click", () => setTab(true));
$("#tabRegister").addEventListener("click", () => setTab(false));
$("#showForgot").addEventListener("click", (e) => { e.preventDefault(); $("#forgotBox").hidden = false; });

document.querySelectorAll("[data-demo]").forEach((b) => b.addEventListener("click", () => {
  const d = DEMO[b.dataset.demo];
  setTab(true);
  $("#loginEmail").value = d.email;
  $("#loginPassword").value = d.password;
  $("#demoHint").textContent = `${b.dataset.demo}: ${d.email} / ${d.password} — tap Sign In.`;
}));

function findLocalUser(email, password) {
  if (db && Array.isArray(db.users)) {
    const u = db.users.find((x) => x.email.toLowerCase() === email && x.password === password);
    if (u) return u;
  }
  const d = Object.values(DEMO).find((x) => x.email === email && x.password === password);
  return d ? { id: 0, ...d, sport: "-" } : null;
}

async function supabaseLogin(email, password) {
  if (!sb) return null;
  try {
    let { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error && /invalid login credentials/i.test(error.message)) {
      // First time for a demo/new account: create it in Supabase Auth, then sign in.
      const local = findLocalUser(email, password);
      if (local) {
        await sb.auth.signUp({ email, password });
        ({ data, error } = await sb.auth.signInWithPassword({ email, password }));
      }
    }
    if (error || !data.user) return null;
    const { data: profile } = await sb.from("profiles").select("*").eq("email", email).maybeSingle();
    return { authUser: data.user, profile };
  } catch { return null; }
}

$("#loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = $("#loginEmail").value.trim().toLowerCase();
  const password = $("#loginPassword").value;
  const msg = $("#loginMsg");
  msg.textContent = "Signing in…"; msg.className = "form-msg good";

  const local = findLocalUser(email, password);
  const remote = await supabaseLogin(email, password);
  let user = null;
  if (remote && remote.profile) {
    user = { id: remote.profile.id, name: remote.profile.name, email,
             role: remote.profile.role, phone: remote.profile.phone || (local && local.phone) || "" };
  } else if (local) {
    user = local;
  } else if (remote) {
    user = { id: 0, name: email.split("@")[0], email, role: "member", phone: "" };
  }
  if (!user) {
    msg.textContent = "Invalid email or password. Please try again.";
    msg.className = "form-msg"; return;
  }
  const typed = $("#loginName").value.trim();
  if (typed) user.name = typed;
  sessionStorage.setItem("apexSession", JSON.stringify(
    { id: user.id, name: user.name, email: user.email, role: user.role }));
  msg.textContent = "";

  const time = new Date().toLocaleString("en-IN");
  const message = `🏆 Apex Sports Club login alert\n\nHi ${user.name}, you logged in as ${user.role} on ${time}.\nIf this was not you, please contact the club office immediately.`;
  $("#alertTitle").textContent = `Welcome, ${user.name}!`;
  $("#alertText").textContent =
    `Logged in as ${user.role}${remote ? " via Supabase" : ""}. Get this login alert on WhatsApp or Gmail:`;
  $("#alertWhatsApp").href = waLink(user.phone, message);
  $("#alertGmail").href = gmailLink(user.email, "Apex Sports Club — Login Alert", message);
  $("#alertModal").hidden = false;
});

$("#registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = $("#regEmail").value.trim().toLowerCase();
  const msg = $("#regMsg");
  const existsLocal = db && db.users.some((u) => u.email.toLowerCase() === email);
  if (existsLocal || Object.values(DEMO).some((d) => d.email === email)) {
    msg.textContent = "An account with this email already exists. Please sign in.";
    msg.className = "form-msg"; return;
  }
  const user = { id: Date.now() % 1000000000, name: $("#regName").value.trim(), email,
    password: $("#regPassword").value, role: "member",
    phone: $("#regPhone").value.trim(), sport: $("#regSport").value };
  if (db) {
    db.users.push(user);
    db.payments.push({ id: Date.now() % 1000000000, memberId: user.id, plan: "Monthly",
      amount: 1000, status: "Pending",
      due: new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10) });
    saveDb();
  } else {
    localStorage.setItem("apexPendingRegistration", JSON.stringify(user));
  }
  if (sb) {
    try {
      await sb.auth.signUp({ email, password: user.password });
      await sb.from("profiles").upsert({ id: user.id, name: user.name, email,
        role: "member", phone: user.phone, sport: user.sport });
    } catch { /* local account still works */ }
  }
  msg.textContent = "Account created! Please sign in with your email and password.";
  msg.className = "form-msg good";
  e.target.reset();
  setTab(true);
  $("#loginEmail").value = email;
});

/* Forgot password */
let pendingReset = null;
$("#forgotForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = $("#forgotEmail").value.trim().toLowerCase();
  const msg = $("#forgotMsg");
  let user = (db && db.users.find((u) => u.email.toLowerCase() === email)) ||
             Object.values(DEMO).find((d) => d.email === email);
  if (!user && sb) {
    const { data } = await sb.from("profiles").select("*").eq("email", email).maybeSingle();
    if (data) user = data;
  }
  if (!user) { msg.textContent = "No account found with this email."; msg.className = "form-msg"; return; }
  if (sb) { try { await sb.auth.resetPasswordForEmail(email,
    { redirectTo: location.origin + location.pathname }); } catch {} }
  const code = String(Math.floor(100000 + Math.random() * 900000));
  pendingReset = { email, code };
  const text = `🏆 Apex Sports Club password reset\n\nHi ${user.name}, your reset code is ${code}. If you did not request this, ignore this message.`;
  $("#resetCodeShown").textContent = code;
  $("#resetWhatsApp").href = waLink(user.phone, text);
  $("#resetGmail").href = gmailLink(email, "Apex Sports Club — Password Reset Code", text);
  $("#resetBox").hidden = false;
  msg.textContent = "Reset code generated. Send it on WhatsApp/Gmail, then enter it below.";
  msg.className = "form-msg good";
});
$("#resetForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const msg = $("#resetMsg");
  if (!pendingReset || $("#resetCode").value.trim() !== pendingReset.code) {
    msg.textContent = "Wrong reset code. Please check and try again."; msg.className = "form-msg"; return;
  }
  const newPassword = $("#resetPassword").value;
  if (db) {
    const u = db.users.find((x) => x.email.toLowerCase() === pendingReset.email);
    if (u) { u.password = newPassword; saveDb(); }
  }
  if (sb) { try { await sb.auth.updateUser({ password: newPassword }); } catch {} }
  $("#loginEmail").value = pendingReset.email;
  pendingReset = null;
  $("#resetBox").hidden = true;
  $("#forgotBox").hidden = true;
  e.target.reset();
  setTab(true);
  $("#loginMsg").textContent = "Password changed successfully. Sign in with your new password.";
  $("#loginMsg").className = "form-msg good";
});
