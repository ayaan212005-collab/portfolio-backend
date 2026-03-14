-- ============================================================
--  Personal Portfolio Website — Database Schema
-- ============================================================

CREATE DATABASE IF NOT EXISTS portfolio_db;
USE portfolio_db;

-- ---------------------------------------------------------------
-- 1. USERS  (portfolio owners who register/login)
-- ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  full_name     VARCHAR(100)  NOT NULL,
  email         VARCHAR(150)  NOT NULL UNIQUE,
  password_hash VARCHAR(255)  NOT NULL,
  role          ENUM('owner','employer') DEFAULT 'owner',
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ---------------------------------------------------------------
-- 2. PROFILES  (About Me data tied to a user)
-- ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS profiles (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  user_id         INT NOT NULL UNIQUE,
  headline        VARCHAR(200),
  bio             TEXT,
  location        VARCHAR(100),
  phone           VARCHAR(20),
  linkedin_url    VARCHAR(255),
  github_url      VARCHAR(255),
  profile_photo   VARCHAR(255),   -- file path / URL
  resume_url      VARCHAR(255),   -- uploaded PDF path
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ---------------------------------------------------------------
-- 3. EDUCATION
-- ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS education (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  user_id      INT NOT NULL,
  institution  VARCHAR(200) NOT NULL,
  degree       VARCHAR(100),
  field        VARCHAR(100),
  cgpa         DECIMAL(4,2),
  start_year   YEAR,
  end_year     YEAR,
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ---------------------------------------------------------------
-- 4. EXPERIENCE
-- ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS experience (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  user_id      INT NOT NULL,
  company      VARCHAR(200) NOT NULL,
  role         VARCHAR(150) NOT NULL,
  description  TEXT,
  start_date   DATE,
  end_date     DATE,          -- NULL means "present"
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ---------------------------------------------------------------
-- 5. SKILLS
-- ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS skills (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  user_id    INT NOT NULL,
  name       VARCHAR(100) NOT NULL,
  category   VARCHAR(100),     -- e.g. "Programming", "Web", "Database"
  level      TINYINT UNSIGNED, -- 0-100 percentage
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ---------------------------------------------------------------
-- 6. PROJECTS
-- ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS projects (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  user_id      INT NOT NULL,
  title        VARCHAR(200) NOT NULL,
  description  TEXT,
  tech_stack   VARCHAR(500),   -- comma-separated tags
  role         VARCHAR(150),
  github_url   VARCHAR(255),
  live_url     VARCHAR(255),
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ---------------------------------------------------------------
-- 7. ACHIEVEMENTS / CERTIFICATIONS
-- ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS achievements (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  user_id      INT NOT NULL,
  title        VARCHAR(200) NOT NULL,
  issuer       VARCHAR(150),
  type         ENUM('achievement','certification') DEFAULT 'achievement',
  issued_date  DATE,
  cert_url     VARCHAR(255),
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ---------------------------------------------------------------
-- 8. CONTACT MESSAGES  (from employers/visitors)
-- ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS contact_messages (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  sender_name  VARCHAR(100) NOT NULL,
  sender_email VARCHAR(150) NOT NULL,
  subject      VARCHAR(255),
  message      TEXT NOT NULL,
  is_read      BOOLEAN DEFAULT FALSE,
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------------------------------------------------------------
-- Sample seed data (Harish Puli)
-- ---------------------------------------------------------------
INSERT IGNORE INTO users (id, full_name, email, password_hash, role)
VALUES (1, 'Harish Puli', 'harishpuli@gmail.com',
  '$2a$10$examplehashedpassword',   -- replace with real bcrypt hash
  'owner');

INSERT IGNORE INTO profiles (user_id, headline, bio, location, phone, linkedin_url)
VALUES (1, 'Software Developer',
  'Motivated engineering graduate with strong skills in Java, Python, and Web Development.',
  'Warangal, Telangana', '9392163022', 'https://linkedin.com/in/harishpuli');
