# 💸 ExpenseIQ — MEAN Stack Expense Tracker

A production-ready expense tracking application built with **MongoDB, Express.js, Angular 17, and Node.js** following strict **MVC architecture** with full CRUD operations, real-time filtering, dashboard analytics, and toast notifications.

---

## 📋 Table of Contents

1. [Tech Stack](#tech-stack)
2. [Project Structure](#project-structure)
3. [Prerequisites — Install Everything First](#prerequisites)
4. [Install Angular CLI](#install-angular-cli)
5. [MongoDB Setup](#mongodb-setup)
6. [Backend Setup](#backend-setup)
7. [Frontend Setup](#frontend-setup)
8. [Running Both Servers](#running-both-servers)
9. [API Reference](#api-reference)
10. [MVC Architecture Explained](#mvc-architecture)
11. [Features](#features)
12. [Troubleshooting](#troubleshooting)

---

## 🛠 Tech Stack

| Layer      | Technology            | Version  | Purpose                          |
|------------|-----------------------|----------|----------------------------------|
| Database   | MongoDB               | 7.x      | NoSQL document storage           |
| ODM        | Mongoose              | 8.x      | Schema modeling & validation     |
| Backend    | Node.js               | 18+      | JavaScript runtime               |
| Framework  | Express.js            | 4.x      | REST API server                  |
| Validation | express-validator     | 7.x      | Server-side input validation     |
| Frontend   | Angular               | 17.x     | SPA framework                    |
| HTTP       | Angular HttpClient    | Built-in | API communication                |
| Forms      | Angular Reactive Forms| Built-in | Client-side form validation      |
| Routing    | Angular Router        | Built-in | Client-side navigation           |
| Styles     | Custom CSS            | —        | Dark theme, responsive layout    |

---

## 📁 Project Structure

```
expense-tracker/
│
├── backend/                          # Node.js + Express.js + MongoDB
│   ├── config/
│   │   └── database.js               # ← MongoDB connection & error handling
│   ├── controllers/
│   │   └── expenseController.js      # ← MVC Controller: all business logic
│   ├── middleware/
│   │   └── validation.js             # ← express-validator input sanitization
│   ├── models/
│   │   └── Expense.js                # ← MVC Model: Mongoose schema + statics
│   ├── routes/
│   │   └── expenseRoutes.js          # ← REST endpoint definitions
│   ├── .env                          # ← Environment variables (edit this!)
│   ├── .gitignore
│   ├── package.json
│   └── server.js                     # ← Express app entry point
│
├── frontend/                         # Angular 17 Application
│   ├── proxy.conf.json               # ← Dev proxy: forwards /api → localhost:3000
│   ├── angular.json                  # ← Angular workspace configuration
│   ├── tsconfig.json                 # ← TypeScript compiler options
│   ├── tsconfig.app.json
│   ├── package.json
│   ├── index.html                    # ← Standalone demo (no install needed)
│   └── src/
│       ├── main.ts                   # ← Angular bootstrap entry point
│       ├── index.html                # ← Angular host HTML
│       ├── styles.css                # ← Global styles & design tokens
│       ├── environments/
│       │   ├── environment.ts        # ← Dev config (API URL)
│       │   └── environment.prod.ts   # ← Prod config
│       └── app/
│           ├── app.module.ts         # ← Root NgModule
│           ├── app.component.ts/html # ← Root component (layout shell)
│           ├── app-routing.module.ts # ← Route definitions
│           ├── models/
│           │   └── expense.model.ts  # ← TypeScript interfaces & enums
│           ├── services/
│           │   ├── expense.service.ts# ← HTTP CRUD service layer
│           │   └── toast.service.ts  # ← Global notification service
│           └── components/           # ← MVC Views
│               ├── navbar/           # ← Sidebar navigation
│               ├── dashboard/        # ← Stats overview
│               ├── expense-list/     # ← Expense table + delete confirm
│               ├── expense-form/     # ← Add / Edit reactive form
│               └── toast/            # ← Toast notification overlay
│
└── README.md
```

---

## ✅ Prerequisites

Before starting, install these tools. Click each link for the official installer.

### 1. Node.js (v18 or higher — REQUIRED for both backend and Angular CLI)

**Check if already installed:**
```bash
node --version    # Must show v18.x.x or higher
npm --version     # Must show 9.x or higher
```

**Install Node.js:**
- **All platforms:** Download from https://nodejs.org/en/download (choose LTS)
- **macOS (Homebrew):** `brew install node`
- **Ubuntu/Debian:** `sudo apt install nodejs npm`
- **Windows:** Use the .msi installer from nodejs.org — it installs both `node` and `npm`

---

### 2. MongoDB

Choose **one** of these options:

#### Option A — MongoDB Compass (Local, recommended for beginners)
1. Download **MongoDB Community Server** from https://www.mongodb.com/try/download/community
2. Install it (keep all default settings)
3. Also download **MongoDB Compass** (the GUI) — it bundles with the installer on Windows
4. Start MongoDB:
   - **macOS:** `brew services start mongodb-community` (if installed via Homebrew)
   - **Ubuntu:** `sudo systemctl start mongod`
   - **Windows:** MongoDB runs as a Windows Service automatically after install
5. Verify: open MongoDB Compass and connect to `mongodb://localhost:27017`

#### Option B — MongoDB Atlas (Cloud, free tier — no local install)
1. Sign up free at https://www.mongodb.com/atlas
2. Click **"Build a Database"** → choose **M0 Free**
3. Set a username and password (save these!)
4. Under **Network Access**, click **"Add IP Address"** → **"Allow Access from Anywhere"**
5. Click **"Connect"** → **"Connect your application"**
6. Copy the connection string — it looks like:
   ```
   mongodb+srv://myuser:mypassword@cluster0.abc123.mongodb.net/?retryWrites=true&w=majority
   ```
7. You'll paste this into `backend/.env` in the next step

---

## ⚙️ Install Angular CLI

The Angular CLI (`ng`) is required to `ng serve` and `ng build` the frontend.

```bash
# Install globally (run once, works for all projects)
npm install -g @angular/cli@17

# Verify installation
ng version
# Should show: Angular CLI: 17.x.x
```

> **Windows users:** If you get a script execution policy error, run PowerShell as Administrator and type:
> `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`

---

## 🗄 Backend Setup

### Step 1 — Navigate to backend folder

```bash
cd expense-tracker/backend
```

### Step 2 — Install dependencies

```bash
npm install
```

This installs: `express`, `mongoose`, `cors`, `dotenv`, `express-validator`, `morgan`, `nodemon`

### Step 3 — Configure environment variables

Open `backend/.env` in any text editor:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# ─── LOCAL MongoDB ───────────────────────────────────────────
MONGODB_URI=mongodb://localhost:27017/expense_tracker

# ─── MongoDB Atlas (replace with YOUR connection string) ─────
# MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/expense_tracker?retryWrites=true&w=majority
```

- For **local MongoDB**: the default `MONGODB_URI` already works. No changes needed.
- For **MongoDB Atlas**: comment out the local line and uncomment the Atlas line, replacing `username`, `password`, and the cluster URL with yours.

### Step 4 — Start the backend

```bash
# Development mode (auto-restarts on file changes)
npm run dev

# OR production mode
npm start
```

**Expected output:**
```
✅ MongoDB Connected: localhost
📦 Database: expense_tracker

🚀 ========================================
🚀  Expense Tracker API Server Started
🚀 ========================================
📡 Server:      http://localhost:3000
📊 API:         http://localhost:3000/api/expenses
💚 Health:      http://localhost:3000/api/health
🌍 Environment: development
🚀 ========================================
```

**Quick health check:**
```bash
curl http://localhost:3000/api/health
# {"success":true,"message":"Expense Tracker API is running",...}
```

---

## 🅰️ Frontend Setup

> **Leave the backend terminal running.** Open a new terminal tab/window.

### Step 1 — Navigate to frontend folder

```bash
cd expense-tracker/frontend
```

### Step 2 — Install Angular dependencies

```bash
npm install
```

This downloads ~300MB of packages into `node_modules/`. It may take 2–5 minutes.

### Step 3 — Start Angular dev server

```bash
npm start
# equivalent to: ng serve --proxy-config proxy.conf.json --open
```

This will:
- Compile TypeScript → JavaScript
- Proxy all `/api/*` requests to `http://localhost:3000` (so no CORS issues)
- Auto-open your browser at `http://localhost:4200`

**Expected output:**
```
✔ Browser application bundle generation complete.

Initial chunk files | Names         | Raw size
main.js             | main          | 280.12 kB
polyfills.js        | polyfills     |  32.81 kB
styles.css          | styles        |  14.22 kB

Application bundle generation complete. [4.201 seconds]
** Angular Live Development Server is listening on localhost:4200 **
✔ Compiled successfully.
```

---

## 🚀 Running Both Servers

You need **two terminals** running simultaneously:

| Terminal 1 — Backend               | Terminal 2 — Frontend                      |
|------------------------------------|--------------------------------------------|
| `cd expense-tracker/backend`       | `cd expense-tracker/frontend`              |
| `npm run dev`                      | `npm start`                                |
| Runs on **http://localhost:3000**  | Runs on **http://localhost:4200**          |

Then open **http://localhost:4200** in your browser.

---

## 📡 API Reference

### Base URL: `http://localhost:3000/api`

| Method   | Endpoint                   | Description                        |
|----------|----------------------------|------------------------------------|
| `GET`    | `/expenses`                | Get all expenses                   |
| `GET`    | `/expenses?category=Food%20%26%20Dining` | Filter by category    |
| `GET`    | `/expenses?startDate=2024-01-01&endDate=2024-12-31` | Date range filter |
| `GET`    | `/expenses?sortBy=amount&order=desc` | Sort results              |
| `GET`    | `/expenses/stats`          | Dashboard statistics               |
| `GET`    | `/expenses/:id`            | Get single expense by ID           |
| `POST`   | `/expenses`                | Create new expense                 |
| `PUT`    | `/expenses/:id`            | Update existing expense            |
| `DELETE` | `/expenses/:id`            | Delete expense                     |

### Request Body (POST / PUT)

```json
{
  "title":       "Weekly Groceries",
  "amount":      87.50,
  "category":    "Food & Dining",
  "date":        "2024-01-15",
  "description": "Whole Foods Market run"
}
```

### Valid Categories

```
Food & Dining | Transportation | Shopping | Entertainment | Healthcare
Housing | Utilities | Education | Travel | Personal Care | Business | Other
```

### Success Response

```json
{
  "success": true,
  "message": "Expense created successfully",
  "data": {
    "id":          "65a1b2c3d4e5f6a7b8c9d0e1",
    "title":       "Weekly Groceries",
    "amount":      87.50,
    "category":    "Food & Dining",
    "date":        "2024-01-15T00:00:00.000Z",
    "description": "Whole Foods Market run",
    "createdAt":   "2024-01-15T10:30:00.000Z",
    "updatedAt":   "2024-01-15T10:30:00.000Z"
  }
}
```

### Validation Error Response (400)

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "amount", "message": "Amount must be greater than 0" },
    { "field": "category", "message": "Please select a valid category" }
  ]
}
```

### HTTP Status Codes

| Code | Meaning                     |
|------|-----------------------------|
| 200  | OK — request succeeded      |
| 201  | Created — new resource made |
| 400  | Bad Request — invalid data  |
| 404  | Not Found                   |
| 500  | Internal Server Error       |

### Test with curl

```bash
# Create an expense
curl -X POST http://localhost:3000/api/expenses \
  -H "Content-Type: application/json" \
  -d '{"title":"Morning Coffee","amount":5.50,"category":"Food & Dining","date":"2024-01-20"}'

# Get all expenses
curl http://localhost:3000/api/expenses

# Get dashboard stats
curl http://localhost:3000/api/expenses/stats

# Update an expense (replace ID with real one)
curl -X PUT http://localhost:3000/api/expenses/65a1b2c3d4e5f6a7b8c9d0e1 \
  -H "Content-Type: application/json" \
  -d '{"amount":6.00,"description":"Updated amount"}'

# Delete an expense
curl -X DELETE http://localhost:3000/api/expenses/65a1b2c3d4e5f6a7b8c9d0e1
```

---

## 🏗 MVC Architecture

This project strictly follows the Model-View-Controller pattern:

```
┌────────────────────────────────────────────────────────┐
│                    FRONTEND (Angular)                   │
│                                                         │
│  VIEW              CONTROLLER         SERVICE           │
│  ──────────────    ────────────────   ──────────────    │
│  dashboard/        dashboard.         expense.          │
│    .html      ←──    component.ts ←──  service.ts      │
│  expense-list/     expense-list.                        │
│    .html      ←──    component.ts                       │
│  expense-form/     expense-form.                        │
│    .html      ←──    component.ts                       │
└─────────────────────────┬──────────────────────────────┘
                          │ HTTP (JSON)
                          ▼
┌────────────────────────────────────────────────────────┐
│                    BACKEND (Express.js)                  │
│                                                         │
│  ROUTE                 CONTROLLER        MIDDLEWARE      │
│  ──────────────        ────────────────  ──────────     │
│  expenseRoutes.js  ──► expenseController ◄── validation │
│                          .js                 .js        │
│                              │                          │
│  MODEL                       ▼                          │
│  ──────────────        ────────────────                 │
│  Expense.js       ◄──  Mongoose queries                 │
│  (Schema)                                               │
└─────────────────────────┬──────────────────────────────┘
                          │ Mongoose ODM
                          ▼
                    ┌──────────┐
                    │ MongoDB  │
                    └──────────┘
```

---

## ✨ Features

| Feature                    | Status | Details                                           |
|----------------------------|--------|---------------------------------------------------|
| Create expense             | ✅     | Reactive form with full validation                |
| Read all expenses          | ✅     | Sortable table with pagination info               |
| Update expense             | ✅     | Pre-populated edit form                           |
| Delete expense             | ✅     | Confirmation modal prevents accidents             |
| Dashboard stats            | ✅     | All-time total, monthly comparison, averages      |
| Category breakdown         | ✅     | Proportional bar chart by spending                |
| Recent transactions        | ✅     | Last 5 expenses with icons                        |
| Search                     | ✅     | Debounced live search (title + description)       |
| Category filter            | ✅     | Dropdown filter                                   |
| Sort                       | ✅     | By date, amount, or title — asc/desc toggle       |
| Client-side validation     | ✅     | Angular Reactive Forms validators                 |
| Server-side validation     | ✅     | express-validator middleware                      |
| Toast notifications        | ✅     | Success / error / info auto-dismiss toasts        |
| Loading states             | ✅     | Spinners on all API operations                    |
| Error states               | ✅     | Retry button when API fails                       |
| Responsive design          | ✅     | Mobile-first, hamburger menu on small screens     |
| Standalone demo            | ✅     | `frontend/index.html` works without any install   |
| CORS configured            | ✅     | Backend allows Angular dev server                 |
| Dev proxy                  | ✅     | `proxy.conf.json` avoids CORS in development      |

---

## 🔧 Troubleshooting

### ❌ `ng: command not found`
Angular CLI is not installed. Run:
```bash
npm install -g @angular/cli@17
```
If npm itself is missing, install Node.js first (see Prerequisites).

### ❌ `MongoDB connection failed: ECONNREFUSED 127.0.0.1:27017`
MongoDB is not running locally. Either:
- Start it: `brew services start mongodb-community` (macOS) or `sudo systemctl start mongod` (Linux)
- Switch to MongoDB Atlas (see MongoDB Setup above)

### ❌ `Cannot find module '@angular/core'`
Dependencies not installed. Run inside the `frontend/` folder:
```bash
npm install
```

### ❌ Angular build error: `Cannot find module 'express'`
Run inside the `backend/` folder:
```bash
npm install
```

### ❌ `Port 4200 is already in use`
Another Angular app is running. Either stop it, or start on a different port:
```bash
ng serve --port 4201
```

### ❌ `Port 3000 is already in use`
```bash
# Find and kill the process
lsof -ti:3000 | xargs kill   # macOS/Linux
netstat -ano | findstr :3000  # Windows — note the PID, then: taskkill /PID <pid> /F
```

### ❌ API calls return 404 (frontend works but data doesn't load)
The backend isn't running. Open a new terminal and run `npm run dev` in the `backend/` folder.

### ❌ TypeScript strict mode errors on `ng build`
Make sure you're using TypeScript ~5.2.x (installed by `npm install`). Check:
```bash
npx tsc --version   # Should be 5.2.x
```

---

## 🌐 Production Build

```bash
# Build Angular for production (outputs to frontend/dist/)
cd frontend
ng build --configuration production

# The backend can serve the built files:
# Copy frontend/dist/expense-tracker-frontend/ to backend/public/
# Then add express.static('public') to server.js
```

---

## 📦 Environment Variables Reference

```env
# backend/.env

PORT=3000                                  # API server port
NODE_ENV=development                       # 'development' or 'production'
MONGODB_URI=mongodb://localhost:27017/expense_tracker  # DB connection
```

```typescript
// frontend/src/environments/environment.ts

export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api'  // Points to Express backend
};
```
