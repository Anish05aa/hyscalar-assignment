# Employee Leave Management System

A full-stack Employee Leave Management System built as part of the **HyScaler Software Development Apprentice / Trainee (Tech) assignment**.

This system allows employees to apply for leaves, managers to approve or reject requests, automatically manages leave balances, and visualizes approved leaves in a calendar.

---

## 🚀 Features

### 👤 Authentication
- Login system for **Employee** and **Manager**
- Role-based access using headers (`user-id`, `role`)

### 🧑‍💼 Employee Features
- View leave balances (Vacation, Sick, Casual)
- Apply for leave with date range and reason
- Prevent leave application when balance is insufficient
- View personal leave history with real-time status:
  - Pending
  - Approved
  - Rejected

### 👨‍💼 Manager Features
- View all pending leave requests
- Approve or reject leaves with optional comments
- Automatic leave balance deduction on approval
- View all **approved leaves in a calendar**

### 📅 Leave Calendar
- Calendar view (using **FullCalendar**) for managers
- Displays approved leaves with:
  - Employee name
  - Leave type
  - Date range

---

## 🧱 Tech Stack

### Frontend
- HTML
- CSS (Vanilla, responsive layout)
- JavaScript (Vanilla)
- FullCalendar (for leave calendar)

### Backend
- Node.js
- Express.js

### Database
- MySQL

---

## 🗂️ Database Schema

### users
- `id`
- `email`
- `password`
- `role` (employee / manager)

### leave_requests
- `id`
- `employee_id`
- `leave_type`
- `start_date`
- `end_date`
- `reason`
- `status` (pending / approved / rejected)
- `manager_comment`
- `created_at`

### leave_balances
- `user_id`
- `vacation_days`
- `sick_days`
- `casual_days`

> Constraints ensure leave balance never goes below zero.

---

## 🔌 API Endpoints (Summary)

### Auth
- `POST /auth/login`

### Employee
- `POST /leave/apply`
- `GET /leave/my`
- `GET /leave/balance`

### Manager
- `GET /leave/pending`
- `PUT /leave/approve/:id`
- `PUT /leave/reject/:id`
- `GET /leave/calendar`

---



## ▶️ How to Run Locally

```bash
cd backend
npm install
npm start
Server runs on:

http://localhost:5000
2. Frontend
Open frontend/login.html using Live Server

Or open directly in browser
```

## 📝 Notes
Leave balances are deducted only after manager approval

Leave requests are blocked when available balance is insufficient

Calendar displays approved leaves only

UI is fully responsive for smaller screens



## 👤 Author

**Anish Anand**  
Software Development Apprentice / Trainee (Tech) Applicant

