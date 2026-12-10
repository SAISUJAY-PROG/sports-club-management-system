# Apex Sports Club — Sports Club Management System

Team **C3-3**: Safa (R25EJ127) · Sahana (R25EJ128) · Sai (R25EJ129) · Saksham (R25EJ130)

## Problem statement
Sports clubs need a centralized platform for members, training schedules, events, and communication.

## Live website
https://saisujay-prog.github.io/sports-club-management-system/
Source: https://github.com/SAISUJAY-PROG/sports-club-management-system

## How to run
Use the live link above (internet needed for Supabase). The site loads its data
from Supabase (PostgreSQL) and syncs changes back, so a schedule added by the
admin on one laptop is visible to a member on another phone. localStorage is
only a fallback cache so the demo still opens if the network/Supabase is down.
You can also open `index.html` locally; without internet it runs on that
fallback demo data.

## Demo accounts (tap a role button on the login page to auto-fill)
| Role   | Email            | Password  |
|--------|------------------|-----------|
| Owner  | owner@apex.club  | owner123  |
| Admin  | admin@apex.club  | admin123  |
| Coach  | coach@apex.club  | coach123  |
| Member | member@apex.club | member123 |

New members can also create their own account from the login page.
Members added by the admin get the default password `member123`;
staff added by the owner get `coach123` / `admin123`.

## Features by role
- **Member:** training schedule for their sport, event registration/cancellation,
  announcements, profile and membership payment status, attendance count.
- **Coach:** own sessions, own members, mark attendance (duplicate marking prevented).
- **Admin:** add/delete members, add/delete training schedules (clash detection for
  same day/time/venue or coach), add/delete events, post/delete announcements.
- **Owner:** club statistics, members-by-sport chart, staff list, add coach/admin,
  membership payments with Mark Paid, revenue total.
- **Public:** home page, training schedules with search/filter, events, announcements.

## Demo flow (golden flow)
1. Member 4 explains the problem and solution.
2. Admin logs in → adds a training schedule and an event → posts an announcement.
3. Member logs in → sees the schedule, registers for the event (try registering twice —
   duplicate is blocked).
4. Coach logs in → marks attendance for the session.
5. Owner logs in → shows updated member/revenue/payment numbers.
6. Member 3 explains the test cases. Member 1 handles viva.

## Files
- `index.html` — home, training, events, announcements, reviews, dashboards
- `login.html` / `login.js` — separate login page (sign in, create account, forgot password)
- `admin.html` / `admin.js` — admin-only login + dashboard
- `style.css` — styling (responsive, animated theme)
- `app.js` — logic, role-based dashboards, Supabase load/sync + local fallback
- `supabase-config.js` / `supabase-schema.sql` — live Supabase connection + tables/RLS
- `schema.sql` — relational database design for the viva/report
- `TEST_CASES.md` — 38 test cases
- `VIVA_AND_DEMO_GUIDE.md` — one sheet per team role: problem, demo script, testing, viva

## Note for viva (say it exactly like this)
Data lives in Supabase (PostgreSQL) with Row Level Security, and sign-in uses
Supabase Auth. localStorage is only an offline fallback cache. WhatsApp/Gmail
alerts are ready-made messages the user taps to send; fully automatic sending
needs a WhatsApp Business API / mail service, which the webhook setting in the
admin dashboard is there to connect.

## New features (v2)
- **Login window:** clicking Login opens a popup login window (demo role buttons inside).
- **Admin page:** `admin.html` — separate admin login page + admin dashboard
  (members, schedules, events, registrations, reviews, notification log).
  Only admin/owner accounts can open it; member/coach accounts get "Access denied".
- **Reviews:** public Reviews page with star ratings. Default order is
  **good reviews up, bad reviews down**; filter by Good (4–5★) / Average (3★) /
  Bad (1–2★), sort Best/Worst/Newest, search, average rating, add your own review.
  Admin/owner can delete reviews from their dashboard.
- **Forgot password:** generates a 6-digit reset code with WhatsApp and Gmail
  buttons to send the code to yourself, then set a new password.
  (Demo shows the code on screen because there is no mail server.)
- **WhatsApp + Gmail login alert:** after every login, a window appears with
  ready-made "Get this alert on WhatsApp" and "Get this alert on Gmail" buttons.
  Club contact buttons and coach WhatsApp buttons are on the home page.
  Admin/Owner dashboard has WhatsApp/Gmail connection settings and a notification log.
- **Fully automatic alerts:** paste a webhook URL (Make/Zapier/Twilio function)
  in Admin/Owner → WhatsApp & Gmail connection. Every login is then POSTed to it,
  and that service sends the actual WhatsApp/Gmail message. A static website
  cannot send WhatsApp/Gmail by itself without such a service/API keys.
- Home page also has coaches, membership plans (Monthly ₹1,000 / Quarterly ₹2,700 /
  Yearly ₹9,600), top reviews and contact section.

## v3 — contrasting design, pages, Supabase
- New high-contrast design: light background, deep navy header and hero,
  vivid orange buttons, yellow/green accents, strong borders and shadows.
- Clear separate pages in the top menu and footer: Home Page (`index.html`),
  **Login Page (`login.html`)**, Admin Login Page (`admin.html`), Reviews, Events, Training.
- `login.html` is a full login page: sign in, create account, forgot password,
  demo role buttons, WhatsApp/Gmail login alert, then go to dashboard.
- **Supabase connected** via `supabase-config.js` + `supabase-schema.sql`:
  tables `profiles, schedules, events, announcements, reviews, registrations,
  attendance, payments, notifications, settings` with Row Level Security.
  The website loads data from Supabase, syncs every change back, and uses
  Supabase Auth for sign-in/sign-up (demo accounts are created in Auth on first login).
  If Supabase is unreachable, the site falls back to local demo data so the demo never breaks.
  Database status is shown in the footer / login page / admin page.

## v4 — animated lively theme
Light sky-blue/lavender/peach animated gradient background (replacing snuff),
animated navy→violet→pink→orange hero, floating sports icons, scrolling
sports ticker, hover lift/tilt on cards, button shine sweep, nav underline
animation, icon wiggle, scroll-reveal cards, glowing featured plan.
Respects prefers-reduced-motion.
