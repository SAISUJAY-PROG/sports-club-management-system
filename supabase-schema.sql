-- Apex Sports Club — Supabase schema (Team C3-3)
-- Run this in Supabase Dashboard -> SQL Editor -> New query -> Run.

create table if not exists public.profiles (
  id bigint primary key,
  auth_id uuid unique,
  name text not null,
  email text unique not null,
  role text not null check (role in ('owner','admin','coach','member')),
  phone text,
  sport text
);
create table if not exists public.schedules (
  id bigint primary key, sport text not null, coach text, day text,
  time text, venue text, level text
);
create table if not exists public.events (
  id bigint primary key, title text not null, sport text,
  event_date date, venue text, fee numeric default 0, description text
);
create table if not exists public.announcements (
  id bigint primary key, title text not null, body text,
  posted_on date, posted_by text
);
create table if not exists public.reviews (
  id bigint primary key, name text not null, sport text,
  rating int check (rating between 1 and 5), body text, review_date date
);
create table if not exists public.registrations (
  id bigint primary key, event_id bigint, member_id bigint,
  unique (event_id, member_id)
);
create table if not exists public.attendance (
  id bigint primary key, schedule_id bigint, member_id bigint,
  att_date date, present boolean default true,
  unique (schedule_id, member_id, att_date)
);
create table if not exists public.payments (
  id bigint primary key, member_id bigint, plan text,
  amount numeric, status text default 'Pending', due_date date
);
create table if not exists public.notifications (
  id bigint primary key, type text, user_name text, email text,
  message text, created_at timestamptz default now()
);
create table if not exists public.settings (
  id int primary key, club_whatsapp text, club_gmail text, webhook_url text
);

-- Row Level Security: demo policies (public read/write so the class demo works
-- without a server). In production, restrict writes by role.
do $$
declare t text;
begin
  foreach t in array array['profiles','schedules','events','announcements','reviews',
                           'registrations','attendance','payments','notifications','settings']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "demo public access" on public.%I', t);
    execute format('create policy "demo public access" on public.%I for all to anon, authenticated using (true) with check (true)', t);
    execute format('grant select, insert, update, delete on table public.%I to anon, authenticated', t);
  end loop;
end $$;

-- Seed data (same as the website demo data)
insert into public.profiles (id,name,email,role,phone,sport) values
(1,'Arun Kumar','owner@apex.club','owner','9845000001','-'),
(2,'Priya Nair','admin@apex.club','admin','9845000002','-'),
(3,'Ravi Shankar','coach@apex.club','coach','9845000003','Football'),
(4,'Meena Joseph','meena@apex.club','coach','9845000004','Badminton'),
(5,'Sai Sujay','member@apex.club','member','9845000005','Football'),
(6,'Safa','safa@apex.club','member','9845000006','Badminton'),
(7,'Sahana','sahana@apex.club','member','9845000007','Athletics'),
(8,'Saksham','saksham@apex.club','member','9845000008','Cricket'),
(9,'Divya Rao','divya@apex.club','member','9845000009','Swimming'),
(10,'Karthik M','karthik@apex.club','member','9845000010','Basketball')
on conflict (id) do nothing;

insert into public.schedules (id,sport,coach,day,time,venue,level) values
(1,'Football','Ravi Shankar','Monday','06:00','Main Turf','All levels'),
(2,'Football','Ravi Shankar','Wednesday','06:00','Main Turf','Advanced'),
(3,'Badminton','Meena Joseph','Tuesday','17:30','Indoor Court 1','Beginner'),
(4,'Cricket','Ravi Shankar','Saturday','07:00','Cricket Ground','All levels'),
(5,'Athletics','Meena Joseph','Friday','06:30','Running Track','All levels'),
(6,'Swimming','Meena Joseph','Sunday','08:00','Pool','Beginner')
on conflict (id) do nothing;

insert into public.events (id,title,sport,event_date,venue,fee,description) values
(1,'Inter-Club Football Cup','Football','2026-12-20','Main Turf',200,'Knockout tournament for registered club teams.'),
(2,'Badminton Singles Championship','Badminton','2026-12-27','Indoor Court 1',150,'Singles draw for beginner and advanced categories.'),
(3,'Annual Sports Day','Athletics','2027-01-10','Running Track',0,'Track events, relays and prize distribution for all members.')
on conflict (id) do nothing;

insert into public.announcements (id,title,body,posted_on,posted_by) values
(1,'New morning football batch','A new 6 AM football batch starts Monday on the Main Turf. Members can view the updated schedule after login.','2026-12-09','Priya Nair (Admin)'),
(2,'Annual Sports Day registrations open','Registrations for Annual Sports Day are open. Register from the Events page before 5 January.','2026-12-08','Priya Nair (Admin)')
on conflict (id) do nothing;

insert into public.reviews (id,name,sport,rating,body,review_date) values
(1,'Safa','Badminton',5,'Best badminton coaching. Courts are clean and the coach gives personal attention.','2026-12-06'),
(2,'Sai Sujay','Football',5,'Morning football sessions are excellent. Schedule and event updates come on time.','2026-12-07'),
(3,'Sahana','Athletics',4,'Good track and structured training. Wish there were more evening batches.','2026-12-05'),
(4,'Saksham','Cricket',4,'Nice ground and match practice every Saturday. Booking nets can be faster.','2026-12-04'),
(5,'Divya Rao','Swimming',3,'Pool is good but weekend batches get crowded.','2026-12-03'),
(6,'Karthik M','Basketball',2,'Court lights were not working for two days. Management should fix faster.','2026-12-02'),
(7,'Anonymous Member','Football',1,'My event registration update came late last month.','2026-12-01')
on conflict (id) do nothing;

insert into public.registrations (id,event_id,member_id) values (1,1,5) on conflict (id) do nothing;
insert into public.attendance (id,schedule_id,member_id,att_date,present) values (1,1,5,'2026-12-08',true) on conflict (id) do nothing;

insert into public.payments (id,member_id,plan,amount,status,due_date) values
(1,5,'Monthly',1000,'Paid','2027-01-05'),
(2,6,'Monthly',1000,'Paid','2027-01-06'),
(3,7,'Quarterly',2700,'Pending','2026-12-15'),
(4,8,'Monthly',1000,'Pending','2026-12-14'),
(5,9,'Quarterly',2700,'Paid','2027-02-01'),
(6,10,'Monthly',1000,'Paid','2027-01-02')
on conflict (id) do nothing;

insert into public.settings (id,club_whatsapp,club_gmail,webhook_url)
values (1,'919845000002','apex.sportsclub@gmail.com','')
on conflict (id) do nothing;
