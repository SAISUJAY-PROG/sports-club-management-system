# Apex Sports Club — Sports Club Management System

Team **C3-3**: Safa (R25EJ127) · Sahana (R25EJ128) · Sai (R25EJ129) · Saksham (R25EJ130)

## Problem statement
Sports clubs need a centralized platform for members, training schedules, events, and communication.

## Live website
https://saisujay-prog.github.io/sports-club-management-system/
Source: https://github.com/SAISUJAY-PROG/sports-club-management-system

## How to run locally
Open `index.html` in any browser. No server or internet needed.
Data is stored in the browser's localStorage, so changes you make (new members,
schedules, events, registrations, attendance, payments) stay saved on that browser.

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
- `index.html` — pages and layout
- `style.css` — styling (responsive, mobile menu)
- `app.js` — logic, role-based dashboards, localStorage database
- `schema.sql` — relational database design for the viva/report
- `TEST_CASES.md` — 20 test cases

## Note for viva
This demo stores data in localStorage to run anywhere without a server.
In production the same tables (`schema.sql`) would live in MySQL/PostgreSQL,
passwords would be hashed, and role checks would also run on the server.
