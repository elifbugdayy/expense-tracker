# Expense Tracker — Full-Stack Application

A production-style full-stack expense tracking system with secure authentication,
real-time analytics, and recurring payment management.

Built with **Spring Boot**, **React**, **TypeScript**, and **Vite**.

---

## 🚀 Features

### 🔐 Authentication
- Secure login & registration with JWT authentication
- Access token + refresh token flow
- Protected API endpoints
- Role-based access (USER)

### 💸 Transactions
- Add, edit, and delete income & expense records
- Filter by category, type, and month
- Paginated transaction list
- Linked to authenticated user
- Server-side validation

### 🗂 Categories
- Create custom categories
- Default categories on first login
- Category-based analytics & filtering

### 📊 Dashboard
- Monthly income & expense summary
- Auto-calculated balance
- Donut chart: spending by category
- Line chart: last 6 months history
- Fully dynamic (real backend data)

### 🔁 Recurring Payments
- Add recurring subscriptions (rent, Netflix, etc.)
- Auto-calculated next payment date
- Monthly forecast support

### 📑 Reports
- Monthly breakdown
- Category totals
- Aggregated summary queries
- Optimized SQL for fast performance

---

## 🛠 Tech Stack

### Frontend
- React (TypeScript)
- Vite
- Axios
- Zustand
- Tailwind CSS
- Recharts

### Backend
- Java 17
- Spring Boot 3
- Spring Security (JWT)
- Spring Data JPA
- H2 Database (dev mode)
- Maven

---

## 📁 Project Structure

expense-tracker
├── src
├── frontend
├── screenshots
├── pom.xml
└── README.md


---

## ▶️ How to Run the Project Locally

### 1. Start the backend

```bash
cd expense-tracker
mvnw.cmd spring-boot:run


Backend runs at:

http://localhost:8080

2. Start the frontend
cd expense-tracker/frontend
npm install
npm run dev


Frontend runs at:

http://localhost:5173


Windows users must use mvnw.cmd
Mac/Linux users can use ./mvnw spring-boot:run

## 📸 Screenshots

### 🔐 Login
![Login](screenshots/login.png)

### 📊 Dashboard
![Dashboard](screenshots/dashboard.png)

### 💵 Transactions
![Transactions](screenshots/transactions.png)

### 🗂 Categories
![Categories](screenshots/categories.png)

### 📈 Reports
![Reports](screenshots/reports.png)

### 🔁 Recurring Payments
![Recurring](screenshots/recurring.png)


This project was built to practice full-stack development using real-world patterns
such as authentication, REST API design, state management, and data visualization.

It demonstrates clean architecture, secure backend practices, and a modern UI.