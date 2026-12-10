-- Sports Club Management System — database design (Team C3-3)

CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('owner','admin','coach','member') NOT NULL,
  phone VARCHAR(15),
  sport VARCHAR(50)
);

CREATE TABLE training_schedules (
  id INT PRIMARY KEY AUTO_INCREMENT,
  sport VARCHAR(50) NOT NULL,
  coach_id INT REFERENCES users(id),
  day VARCHAR(10) NOT NULL,
  time TIME NOT NULL,
  venue VARCHAR(100) NOT NULL,
  level VARCHAR(30)
);

CREATE TABLE events (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(150) NOT NULL,
  sport VARCHAR(50),
  event_date DATE NOT NULL,
  venue VARCHAR(100),
  fee DECIMAL(10,2) DEFAULT 0,
  description TEXT
);

CREATE TABLE event_registrations (
  id INT PRIMARY KEY AUTO_INCREMENT,
  event_id INT REFERENCES events(id),
  member_id INT REFERENCES users(id),
  UNIQUE (event_id, member_id)   -- prevents duplicate registration
);

CREATE TABLE attendance (
  id INT PRIMARY KEY AUTO_INCREMENT,
  schedule_id INT REFERENCES training_schedules(id),
  member_id INT REFERENCES users(id),
  att_date DATE NOT NULL,
  present BOOLEAN DEFAULT TRUE,
  UNIQUE (schedule_id, member_id, att_date)  -- prevents duplicate attendance
);

CREATE TABLE announcements (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(150) NOT NULL,
  body TEXT NOT NULL,
  posted_by INT REFERENCES users(id),
  posted_on DATE NOT NULL
);

CREATE TABLE payments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  member_id INT REFERENCES users(id),
  plan VARCHAR(30),
  amount DECIMAL(10,2),
  status ENUM('Paid','Pending') DEFAULT 'Pending',
  due_date DATE
);
