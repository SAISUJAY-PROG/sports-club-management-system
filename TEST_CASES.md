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
| TC-21 | Database | Refresh page after adding data | Data still present (loaded back from Supabase) | |
| TC-22 | Validation | Register with invalid phone number | Form validation error | |
| TC-23 | Search | Search schedules by sport/coach/venue | Only matching sessions shown | |
| TC-24 | Responsive | Open site on narrow/mobile width | Menu collapses to ☰, no sideways scrolling | |

| TC-25 | Login window | Click Login in top bar | Login popup window opens; demo role buttons fill email/password | |
| TC-26 | Admin page | Open admin.html, login as member | "Access denied" — dashboard does not open | |
| TC-27 | Admin page | Open admin.html, login as admin | Admin dashboard with stats, members, reviews, notification log | |
| TC-28 | Reviews | Open Reviews page (default sort) | 5★ reviews on top, 1★ reviews at the bottom | |
| TC-29 | Reviews | Filter "Bad reviews (1–2 ★)" | Only 1–2 star reviews shown | |
| TC-30 | Reviews | Add a 5-star review | Review posted and appears near the top; average updates | |
| TC-31 | Forgot password | Enter member email, get code, set new password | Password changed; login works with new password, old fails | |
| TC-32 | WhatsApp/Gmail | Login as any role | Login-alert window with WhatsApp and Gmail buttons (message pre-filled) | |
| TC-33 | WhatsApp/Gmail | Admin saves club WhatsApp/Gmail in settings | Home-page contact buttons use the saved number/email | |
| TC-34 | Login page | Open login.html, sign in as member | Member dashboard opens; WhatsApp/Gmail alert window appears | |
| TC-35 | Database | Admin adds a schedule on one device, member opens site on another | New schedule visible on the second device (Supabase sync) | |
| TC-36 | Database | Check footer / login page status | Shows "Database: Supabase connected" | |
| TC-37 | Authorization | Login as coach, try to open admin.html | Access denied, admin dashboard does not open | |
| TC-38 | Reviews | Filter "Good reviews (4–5 ★)" then sort Worst first | Only 4–5 star reviews; order reverses with sort | |

Testing types used: functional (black-box) testing per user role, authentication
testing, authorization/role-access testing, form validation testing, and
database/persistence testing.
