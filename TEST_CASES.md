# Test Cases — Sports Club Management System (Team C3-3)

Run each case on the website and mark the actual result. Do not mark Pass without running it.

| ID | Module | Test case | Expected result | Actual |
|----|--------|-----------|-----------------|--------|
| TC-01 | Authentication | Login with valid member email/password | Member dashboard opens | |
| TC-02 | Authentication | Login with wrong password | "Invalid email or password" error, no login | |
| TC-03 | Authentication | Submit login with empty fields | Browser validation blocks submit | |
| TC-04 | Authentication | Register with an already-used email | "Account already exists" error | |
| TC-05 | Authentication | Register new member, then sign in | Account created, sign-in works, payment shows Pending | |
| TC-06 | Authorization | Login as member and check dashboard | Only member pages shown, no admin controls | |
| TC-07 | Authorization | Login as coach | Only coach sessions/members/attendance shown | |
| TC-08 | Authorization | Logout, then check top bar | Dashboard link hidden, back to public pages | |
| TC-09 | Admin | Admin adds a new member | Member appears in member table and owner count increases | |
| TC-10 | Admin | Admin deletes a member | Member removed from table, registrations/payments cleaned | |
| TC-11 | Admin | Admin adds a training schedule | Schedule appears on public Training page and member dashboard | |
| TC-12 | Admin | Add schedule clashing same day/time/venue | "Schedule clash" error, not saved | |
| TC-13 | Admin | Admin adds an event | Event appears on Events page for members | |
| TC-14 | Admin | Admin posts an announcement | Announcement visible on home and Announcements page | |
| TC-15 | Member | Member registers for an event | Button changes to Registered, count increases | |
| TC-16 | Member | Member tries to register again for same event | Duplicate prevented (cancel option shown instead) | |
| TC-17 | Member | Member cancels registration | Registration removed, count decreases | |
| TC-18 | Coach | Coach marks attendance and saves | "Attendance saved" message, member attendance count updates | |
| TC-19 | Coach | Coach marks same session/date again | "Already marked" message, no duplicate records | |
| TC-20 | Owner | Owner marks a pending payment as Paid | Status becomes Paid, revenue total increases | |
| TC-21 | Database | Refresh page after adding data | Data still present (localStorage persistence) | |
| TC-22 | Validation | Register with invalid phone number | Form validation error | |
| TC-23 | Search | Search schedules by sport/coach/venue | Only matching sessions shown | |
| TC-24 | Responsive | Open site on narrow/mobile width | Menu collapses to ☰, no sideways scrolling | |

Testing types used: functional (black-box) testing per user role, authentication
testing, authorization/role-access testing, form validation testing, and
database/persistence testing.
