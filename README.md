# TradeJournal 🧠📊  
*A privacy-first trading performance journal built for discipline.*

---

## 🧩 Project Overview

**TradeJournal** is a premium, browser-based trading journal designed to help traders build **discipline, consistency, and clarity**.

Most trading journals today are cloud-based, subscription-driven, and require users to upload sensitive financial data to third-party servers.  
TradeJournal takes a different approach.

> **Your data stays on your device. Always.**

The project is built entirely using **Vanilla JavaScript** and stores data locally in the browser, making it fast, private, and cost-free to run.

---

## 🎯 Core Philosophy

- **Privacy First**  
  No servers. No tracking. No cloud sync.  
  Your trading data never leaves your machine.

- **Discipline Over Dopamine**  
  The system focuses on consistency and habit-building rather than flashy metrics.

- **Premium, Calm Experience**  
  A glassmorphism-based UI designed to feel professional, focused, and distraction-free.

---

## 🚀 Features Breakdown

### 1️⃣ Landing & Authentication

**Purpose:**  
Create a psychological separation between *casual browsing* and *serious trading work*.

**Highlights:**
- Full-screen video background for a professional tone
- Secure login gate (session-based)
- Scroll-driven storytelling explaining the product’s purpose and roadmap
- Smooth reveal animations for modern UX

---

### 2️⃣ Dashboard (Command Center)

**Purpose:**  
Provide quick, at-a-glance performance health metrics.

**Includes:**
- **Monthly Net P&L**
- **Win Rate** (key psychological metric)
- **Trading Days Count**
- Quick navigation to History and Analytics

This page is designed to answer one question quickly:
> *“How am I doing this month?”*

---

### 3️⃣ History – Calendar View (Heatmap)

**Purpose:**  
Visualize **consistency**, not just profits.

**How it works:**
- Custom-built calendar widget
- Each trading day is color-coded:
  - 🟢 Green → Profit day  
  - 🔴 Red → Loss day
- Clicking a date shows detailed performance and notes

This uses a concept similar to the **“Seinfeld Chain”** — encouraging traders to maintain discipline streaks.

---

### 4️⃣ Analytics (Deep Dive)

**Purpose:**  
Support long-term improvement and pattern recognition.

**Charts included:**
- **Monthly Net P&L (Bar Chart)** → Spot seasonality
- **Equity Curve (Line Chart)** → Visualize account trajectory
- **Win vs Loss Days (Donut Chart)** → Quick strike-rate insight

All analytics are generated entirely on the client side from stored data.

---

### 5️⃣ Settings & Data Management

**Purpose:**  
Safety, control, and portability.

**Features:**
- **Export Data** → Download full journal as JSON
- **Import Data** → Restore or migrate data
- **Hard Reset Zone** → Password-protected full wipe
- **Demo Data Generator** → Populate the app with realistic sample data for testing

---

## 🏗️ Architecture Decisions

TradeJournal uses a **Vanilla JavaScript + LocalStorage** architecture by design.

### Why this approach?

- **Zero Cost**  
  No backend, no hosting bills, no database fees.

- **Maximum Privacy**  
  No third-party trust required.

- **Speed**  
  Instant interactions with no server round-trips.

This architecture makes TradeJournal ideal as a **personal tool**, not a SaaS product.

---

## 🧭 How to Use

### 🔐 Step 1: Login

URL: http://localhost:8080/pages/index.html

Username: "   "
Password: "   "


> Credentials are session-based and used only for local access control.

---

### 🧪 Step 2: Load Demo Data (Optional)

To explore all features quickly:

1. Go to **Settings**
2. Click **Generate Demo Data**
3. Return to Dashboard, History, or Analytics

The app will populate the current year with realistic trading data.

---

### 📊 Step 3: Analyze Performance

- **History Page:**  
  Click any calendar day to view that day’s performance.

- **Analytics Page:**  
  Use the year selector to compare performance across years.

---

### 💾 Step 4: Backup & Restore

- Go to **Settings → Export Data**
- Save the `.json` file securely
- To restore, click **Import Data** and select the file

---

## 🔮 Next Planned Improvements

- Manual trade entry form (replace demo-only workflow)
- Mobile-first bottom navigation
- Strategy-wise performance breakdown
- Optional PWA support for offline-first mobile usage

---

## 🧠 Final Note

TradeJournal is not designed to *tell you what to trade*.  
It’s designed to help you **understand how you trade**.

> Discipline compounds faster than any indicator.

---

## 📌 Project Category

**Problem-Driven FinTech Product**  
**Frontend System Design & Data Visualization**

---

