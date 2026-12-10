# SEE Viva & Demo Guide — Team C3-3

Safa (R25EJ127) · Sahana (R25EJ128) · Sai (R25EJ129) · Saksham (R25EJ130)
**Live site:** https://saisujay-prog.github.io/sports-club-management-system/
**Login page:** …/login.html · **Admin login:** …/admin.html
Demo logins (tap a role button to auto-fill): owner@apex.club/owner123 ·
admin@apex.club/admin123 · coach@apex.club/coach123 · member@apex.club/member123

Demo order: **4 Problem → 2 Demo → 3 Testing → 1 Viva.** Assign names to
roles 1, 3, 4 before the exam; Sai (developer) takes role 2.

---

## Role 4 — Problem & solution (speak first, ~1 minute)

> Sports clubs usually manage members, training schedules, events and
> announcements through registers, phone calls and WhatsApp groups.
> Information gets missed, schedules clash, and members don't learn about
> changes on time. Our web app, Apex Sports Club, brings everything into one
> centralized platform. Each user — member, coach, admin, owner — logs in and
> sees only their own pages and actions. Admin creates schedules and events,
> members register, coaches mark attendance, and the owner sees membership
> and payment status, all from one shared database.

Users: **Member** (schedules, event registration, announcements, payment
status) · **Coach/Employee** (own sessions, members, attendance) ·
**Admin** (members, schedules with clash detection, events, announcements) ·
**Owner** (club stats, staff, payments/revenue).

## Role 2 — Demo script (Sai, ~3 minutes, in this exact order)

1. Open the live site. Point at the footer: **"☁️ Database: Supabase
   connected"** — data is in Supabase (PostgreSQL), not just this browser.
2. **Admin Login** (admin.html) → sign in as admin → add a training schedule
   → try adding a clashing schedule (same day/time/venue) → clash is blocked.
3. Add an event + post an announcement.
4. Logout → **Login Page** → sign in as member → show the WhatsApp/Gmail
   login-alert window → member sees the new schedule, registers for the
   event, tries registering again → duplicate blocked. Show Reviews:
   good reviews on top, bad at the bottom, use the Good/Bad filter.
5. Logout → sign in as coach → mark attendance → mark again → duplicate blocked.
6. Logout → sign in as owner → show stats + mark a pending payment Paid →
   revenue updates.
7. If asked about WhatsApp: "The alert message is ready-made and the user
   taps Send. Fully automatic sending needs a WhatsApp Business API — our
   admin dashboard has a webhook setting to connect one." Do **not** claim
   it sends automatically by itself.

Fallback if the exam-room internet fails: the site still opens on cached
demo data; say so plainly and continue the same flow.

## Role 3 — Testing (speak third, ~1 minute)

- 38 test cases in `TEST_CASES.md`, grouped by module: authentication,
  authorization, admin, member, coach, owner, database, validation, search,
  responsive, login window/page, admin page, reviews, forgot password,
  WhatsApp/Gmail.
- Types: functional (black-box) testing per role, authentication testing,
  authorization/role-access testing, form validation, database persistence
  and cross-device sync testing.
- Key cases to name: wrong password rejected (TC-02), member/coach denied
  on admin page (TC-26/37), schedule clash blocked (TC-12), duplicate event
  registration and duplicate attendance prevented (TC-16/19), reviews sorted
  good-first with Bad filter (TC-28/29), forgot-password reset (TC-31),
  admin's schedule visible on another device via Supabase (TC-35).
- Mark Pass only for cases actually run in front of / before the examiner.

## Role 1 — Viva answers (everyone should know these)

- **Authentication vs authorization:** authentication = who you are;
  authorization = what you're allowed to access.
- **Why role-based access?** Each role needs different permissions; members
  must not reach admin/owner pages or data.
- **Where is data stored?** Supabase (PostgreSQL) tables — profiles,
  schedules, events, announcements, reviews, registrations, attendance,
  payments, notifications, settings — with Row Level Security. localStorage
  is only an offline fallback cache.
- **Login security:** Supabase Auth handles sign-in; passwords are hashed by
  the auth service, never stored as plain text in our tables.
- **Primary / foreign key:** primary key uniquely identifies a record;
  foreign key links tables (e.g. member_id in registrations/attendance).
- **CRUD:** Create, Read, Update, Delete — e.g. admin creates a schedule,
  members read it, owner updates payment status, admin deletes a member.
- **Client vs server validation:** client-side is quick feedback; server-side
  (database constraints/RLS) is the real check because browser checks can be
  bypassed.
- **How did you prevent duplicates/clashes?** Checks before insert:
  same day+time+venue/coach for schedules; existing registration/attendance
  row for duplicates.
- **Reviews sorting:** default order is rating descending (good up, bad
  down), with Good/Average/Bad filters and Best/Worst/Newest sort.
- **Future scope:** online fee payment, push/email notifications, QR
  attendance, performance tracking, mobile app, automatic WhatsApp via
  Business API.
