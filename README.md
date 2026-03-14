# 🌐 Personal Portfolio Website — Full Stack

A complete Node.js + Express + MySQL backend for the Personal Portfolio Website.

---

## 📁 Project Structure

```
portfolio-backend/
├── server.js                  ← Entry point
├── package.json
├── .env.example               ← Copy this to .env and fill in values
├── .gitignore
│
├── config/
│   └── db.js                  ← MySQL connection pool
│
├── middleware/
│   └── auth.js                ← JWT auth middleware
│
├── routes/
│   ├── auth.js                ← POST /api/auth/register, /api/auth/login
│   ├── profile.js             ← GET/PUT /api/profile/:userId
│   ├── skills.js              ← CRUD /api/skills
│   ├── projects.js            ← CRUD /api/projects
│   ├── education.js           ← CRUD /api/education & /api/experience
│   ├── achievements.js        ← CRUD /api/achievements
│   └── contact.js             ← POST /api/contact  (sends email)
│
├── database/
│   └── schema.sql             ← Run this first to create DB tables
│
└── public/
    └── index.html             ← Your frontend (served by Express)
```

---

## 🚀 Local Setup (Step-by-Step)

### 1. Install Prerequisites

| Tool | Download |
|------|----------|
| Node.js (v18+) | https://nodejs.org |
| MySQL (v8+) | https://dev.mysql.com/downloads/ |
| Git | https://git-scm.com |

---

### 2. Clone / Setup the Project

```bash
# If using Git
git clone https://github.com/YOUR_USERNAME/portfolio-backend.git
cd portfolio-backend

# OR just open the folder you extracted
cd portfolio-backend
```

---

### 3. Install Dependencies

```bash
npm install
```

---

### 4. Setup MySQL Database

Open MySQL Workbench or MySQL command line, then run:

```bash
mysql -u root -p < database/schema.sql
```

Or paste the contents of `database/schema.sql` into MySQL Workbench and execute.

---

### 5. Configure Environment Variables

```bash
# Copy the example file
cp .env.example .env
```

Open `.env` and fill in your values:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD
DB_NAME=portfolio_db

JWT_SECRET=pick_a_long_random_secret_string_here

EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password    # See note below
OWNER_EMAIL=harishpuli@gmail.com

FRONTEND_URL=http://localhost:5000
```

> **📧 Gmail App Password Setup:**
> 1. Go to https://myaccount.google.com/security
> 2. Enable **2-Step Verification**
> 3. Search "App passwords" → Create one for "Mail"
> 4. Use that 16-character password as `EMAIL_PASS`

---

### 6. Run the Server

```bash
# Development (auto-restarts on file change)
npm run dev

# OR production
npm start
```

Open your browser: **http://localhost:5000**

---

## 📡 API Reference

### Auth
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Create account | No |
| POST | `/api/auth/login` | Login, returns JWT | No |

### Profile
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/profile/:userId` | View profile | No |
| PUT | `/api/profile` | Update profile + photo/resume upload | ✅ Yes |

### Skills
| Method | Endpoint | Auth |
|--------|----------|------|
| GET | `/api/skills/:userId` | No |
| POST | `/api/skills` | ✅ Yes |
| PUT | `/api/skills/:id` | ✅ Yes |
| DELETE | `/api/skills/:id` | ✅ Yes |

### Projects
| Method | Endpoint | Auth |
|--------|----------|------|
| GET | `/api/projects/:userId` | No |
| POST | `/api/projects` | ✅ Yes |
| PUT | `/api/projects/:id` | ✅ Yes |
| DELETE | `/api/projects/:id` | ✅ Yes |

### Contact
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/contact` | Send message (fires email) | No |
| GET | `/api/contact/messages` | View inbox | ✅ Yes |
| PATCH | `/api/contact/messages/:id/read` | Mark read | ✅ Yes |

### Education & Experience
| Method | Endpoint | Auth |
|--------|----------|------|
| GET | `/api/education/:userId` | No |
| POST | `/api/education` | ✅ Yes |
| DELETE | `/api/education/:id` | ✅ Yes |
| GET | `/api/experience/:userId` | No |
| POST | `/api/experience` | ✅ Yes |
| DELETE | `/api/experience/:id` | ✅ Yes |

### Achievements
| Method | Endpoint | Auth |
|--------|----------|------|
| GET | `/api/achievements/:userId` | No |
| POST | `/api/achievements` | ✅ Yes |
| DELETE | `/api/achievements/:id` | ✅ Yes |

> **How to send JWT:** Add `Authorization: Bearer YOUR_TOKEN` header to protected requests.

---

## ☁️ Deployment Guide

### Option A — Render.com (Free, Recommended for Students)

1. Push your code to GitHub
2. Go to https://render.com → **New Web Service**
3. Connect your GitHub repo
4. Set:
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
5. Add all your `.env` variables under **Environment**
6. For MySQL, use **Railway** (free MySQL): https://railway.app
   - Create a MySQL service → copy the connection URL → split into `DB_HOST`, `DB_USER`, etc.
7. Click **Deploy** — your site will be live at `https://your-app.onrender.com`

---

### Option B — Railway.app (Free Tier)

1. Go to https://railway.app → New Project → Deploy from GitHub
2. Add a **MySQL** plugin in the same project
3. Railway auto-injects `MYSQLHOST`, `MYSQLUSER`, `MYSQLPASSWORD`, `MYSQLDATABASE` env vars
4. Update `config/db.js` to use those if needed, or map them in your `.env`
5. Set `PORT` env var → Railway auto-assigns a public URL

---

### Option C — VPS / DigitalOcean Droplet

```bash
# On your server (Ubuntu)
sudo apt update && sudo apt install nodejs npm mysql-server -y

# Clone your project
git clone https://github.com/YOUR_USERNAME/portfolio-backend.git
cd portfolio-backend
npm install

# Setup DB
mysql -u root -p < database/schema.sql

# Create .env (fill values)
cp .env.example .env
nano .env

# Install PM2 (keeps app alive)
sudo npm install -g pm2
pm2 start server.js --name portfolio
pm2 save
pm2 startup

# Optionally setup Nginx as reverse proxy on port 80/443
```

---

### Option D — Hostinger / cPanel (Shared Hosting with Node.js support)

1. Upload all files via File Manager (exclude `node_modules`)
2. Go to **Node.js App** section in cPanel
3. Set entry point to `server.js`
4. Set environment variables in cPanel
5. Run `npm install` via the terminal
6. Create MySQL DB via cPanel → run `schema.sql`

---

## 🔒 Security Checklist Before Going Live

- [ ] Change `JWT_SECRET` to a long random string (30+ chars)
- [ ] Set a strong MySQL password
- [ ] Use a Gmail App Password (not your main password)
- [ ] Set `NODE_ENV=production` in `.env`
- [ ] Set `FRONTEND_URL` to your actual domain for CORS
- [ ] Never commit `.env` to GitHub (it's in `.gitignore`)

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, JavaScript (Vanilla) |
| Backend | Node.js, Express.js |
| Database | MySQL (mysql2 driver) |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| Email | Nodemailer (Gmail SMTP) |
| File Uploads | Multer |
| Validation | express-validator |
