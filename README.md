# AdPro – Advertisement Scheduling System

AdPro is a full‑stack advertisement scheduling and management system built with **React (Vite)**, **Node.js (Express)**, and **MySQL**. It helps agencies and clients organize, schedule, and track advertisements with a calendar‑based UI, reminders, and real‑time status updates.

---

## Tech Stack

* **Frontend:** React + Vite, Bootstrap 5, Axios
* **Backend:** Node.js, Express.js
* **Database:** MySQL
* **Tooling:** dotenv, nodemon (dev)

---

## Features

* **Calendar View:** Visual layout of ads across dates.
* **Ad Entry Form:** Add ads with client, newspaper, date, and reminder options.
* **Export to Excel:** Download schedules for reporting.
* **Reminders:** Agency/client reminders (before and on the ad date).
* **Toggle Status:** Mark ads as *Done* or *Pending* from a calendar modal.
* **Popover Details:** Hover to preview ad info without navigating.
* **Responsive UI:** Built with Bootstrap for mobile‑friendly usage.

---

## Project Structure

```
Ad_Pro_Project/
├── frontend/            # React (Vite) app
├── backend/             # Node.js/Express server
└── README.md            # Project documentation (this file)
```

> Clone this repo:


git clone https://github.com/sakshipatil0717/Ad_Pro_Project.git
cd Ad_Pro_Project
```


## Getting Started

```
### Backend Setup

```bash
cd backend
npm install
npm start
```

### Frontend Setup

```bash
cd ../frontend
npm install
npm run dev
```


### Database Setup

1. Ensure MySQL is installed and running.
2. Create the database:

   ```sql
   CREATE DATABASE ad_pro_db;
   ```
---

## Environment Variables

Create the following files:

**frontend/.env**

```
VITE_API_URL=http://localhost:8081
```

---


## API Overview

**Base URL:** `${VITE_API_URL || http://localhost:8081}`

### Ads

* `GET /api/ads` – list ads (supports query by date range)
* `GET /api/ads/:id` – get a single ad
* `POST /api/ads` – create new ad
* `PUT /api/ads/:id` – update ad (e.g., mark status)
* `DELETE /api/ads/:id` – remove ad


---



