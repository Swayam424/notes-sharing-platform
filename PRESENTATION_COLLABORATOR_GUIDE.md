# 🎓 Atelier Notes Sharing Platform — Presentation & Defense Guide

> **For Collaborator / Presenter**: Read this guide before the viva/presentation. Everything is configured to work out-of-the-box.

---

## ⚡ Quick Links (No Setup Required)

| Target | URL | Notes |
| :--- | :--- | :--- |
| **Live Production Web App** | **[https://notes-sharing-platform-psi.vercel.app](https://notes-sharing-platform-psi.vercel.app)** | Primary presentation link. Open in Chrome, Edge, or Brave. |
| **Cloud Backend API** | `https://notes-sharing-platform-fjjl.onrender.com` | Live REST API & SQLite database on Render. |
| **GitHub Repository** | `https://github.com/Swayam424/notes-sharing-platform` | Clean code, tests, and documentation. |

---

## 🔑 Authentication Options (Real Accounts & Demo)

### Option 1: Real Account Registration & Sign-In (Recommended for Defense)
1. Click **"Get started"** or **"Create account"**.
2. Enter your real details (e.g. `yourname@university.edu`, password &ge; 6 characters, select Degree, Branch, and Semester).
3. Click **"Create account"** &rarr; You are authenticated and taken **directly to `/dashboard`**!
4. When signing back in, enter your exact email and password on the **"Sign in"** tab.

### Option 2: 1-Click Instant Demo Accounts (Fast Backup)
Inside the **"Sign in"** tab, you also have 1-click quick login buttons:
* **Student Demo**: `student@atelier.edu` / `password123` (Nishant Verma, Sem 5, CS)
* **Moderator Demo**: `moderator@atelier.edu` / `password123` (Priya Sharma, Quality Review Desk)

---

## 🎙️ Recommended 3-Minute Presentation Walkthrough Script

Follow this step-by-step order when showing the project to professors and evaluators:

### Step 1: The Landing Page (30s)
* Open [https://notes-sharing-platform-psi.vercel.app](https://notes-sharing-platform-psi.vercel.app).
* **Say**: *"Atelier is a peer-to-peer academic notes sharing and study platform designed for university students. It organizes course materials by semester, unit, and exam frequency."*
* Scroll down briefly to show the curriculum coverage matrix and study backdrop.

### Step 2: Instant Student Sign-In (15s)
* Click **"Sign in"** &rarr; click **"Student Demo"**.
* **Say**: *"We built seamless session handling with scrypt password hashing and token authentication. Let's enter as a 5th-semester Computer Science student."*

### Step 3: Student Dashboard & Real-Time Greeting (30s)
* Highlight the top header:
  * **Say**: *"The dashboard features a Claude-style dynamic greeting that updates in real time based on the student's clock (Good morning, Good afternoon, Good evening, or Hello, night owl)."*
* Highlight the **Weekly Activity Tracker**:
  * Shows student contributions and peer downloads.
* Highlight **Frequent Exam Topics**:
  * Topics highlighted with recurring exam streaks (e.g. *Scheduling Algorithms appeared 5 yrs running*).

### Step 4: Discover Notes & In-Browser PDF Reader (45s)
* Click **"Discover notes"** in the sidebar.
* Select **"Operating Systems"** or **"Unit 3"**.
* Click on a note (e.g. *Concurrency & Deadlocks* or *Paging Cheatsheet*).
* Show the reading interface and click **"Download"** to demonstrate real binary file delivery.

### Step 5: AI Study Assistant (45s)
* Click **"Study Assistant"** (AI badge in the sidebar).
* Click one of the suggested prompts or type:
  * *"What is Paging in Operating Systems?"* or *"Explain Deadlocks in OS"*
* **Say**: *"The assistant is grounded in the academic curriculum with multi-tiered model fallback and safety guardrails against off-topic queries."*
* Point out the mathematical formulas rendered in KaTeX and suggested next questions.

### Step 6: Moderator & Quality Review Desk (30s)
* Click the user initials in the bottom sidebar &rarr; **Sign Out**.
* Click **"Sign in"** &rarr; click **"Moderator Demo"**.
* Notice the sidebar now reveals the **"Mod desk"** tab.
* Click **"Mod desk"** &rarr; show the pending flagged reports, quarantine controls, and review audit trail.
* **Say**: *"This ensures crowd-sourced content remains high quality, free from spam or copyright violations."*

---

## 💻 Offline / Localhost Backup (Only if College Wi-Fi Fails)

If the presentation room has unstable Wi-Fi, you can run the entire stack locally on your laptop:

### Requirements
* Node.js (v20+ or v22+)
* Git

### Step-by-Step Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/Swayam424/notes-sharing-platform.git
   cd notes-sharing-platform
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Launch everything with ONE command:
   ```bash
   npm run dev:all
   ```
   *(This starts the backend on `http://localhost:3001` and frontend on `http://localhost:5173` together).*

4. Open your browser:
   👉 **`http://localhost:5173`**

*(Both `student@atelier.edu` and `moderator@atelier.edu` will work on localhost with `password123`).*

---

## ❓ Tough Viva Questions & Quick Answers

| Question | Strong Answer |
| :--- | :--- |
| **How is password security handled?** | We use `scrypt` hashing with a cryptographically secure 16-byte random salt per user. Session tokens are hashed with `SHA-256` before database storage so leaked tokens cannot hijack sessions. |
| **What database is used?** | High-performance synchronous SQLite with WAL (Write-Ahead Logging) mode enabled for concurrency and sub-millisecond query execution. |
| **How do you prevent malicious uploads?** | Strict MIME-type checking, file signature magic-byte verification, sanitized filenames, and an isolated `/uploads` storage directory. |
| **What happens if Gemini AI is down?** | The system has a 3-tier model cascade and automatically falls back to an offline local academic concept generator so requests never fail with 500 errors. |
| **How are CORS and CSRF handled?** | Express CORS whitelist allowing verified Vercel origins and localhost, with credentials enforcement and secure HTTP response headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`). |

---

**Good luck with the presentation! You have a full-stack, production-deployed platform ready to impress.**
