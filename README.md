# Expense Tracker — Full-Stack Application  
A full-stack personal finance management application built with **Spring Boot**, **React**, **TypeScript**, and **Vite**.  
The system allows users to securely authenticate, manage categories, track income & expenses, generate monthly reports, and visualize spending analytics.

---

## 🚀 Features

### 🔐 Authentication  
- Secure login & registration with **JWT Authentication**  
- Automatic **access token + refresh token** workflow  
- Protected API endpoints  
- Role-based access (USER)

### 💸 Transactions  
- Add, edit, and delete income/expense records  
- Filter by category, type, and month  
- Paginated transaction list  
- Linked to authenticated user  
- Server-side validation

### 🗂 Categories  
- Create custom categories  
- Default categories provided on first login  
- Category-based analytics and filtering

### 📊 Dashboard  
- Monthly income/expense summary  
- Auto-calculated balance  
- Donut chart: spending by category  
- Line chart: last 6 months history  
- Fully dynamic — powered by real backend data

### 🔁 Recurring Payments  
- Add recurring subscriptions (Netflix, rent, etc.)  
- Auto-calculated next payment date  
- Monthly forecast

### 📑 Reports  
- Monthly breakdown  
- Category totals  
- Aggregated summary queries from backend  
- Optimized SQL for fast performance

---

## 🛠 Tech Stack

### **Frontend**
- React (TypeScript)
- Vite
- Axios
- Zustand (global state)
- Tailwind CSS  
- Recharts (charts & data visualizations)

### **Backend**
- Java 17
- Spring Boot 3  
- Spring Security (JWT Authentication)
- Spring Data JPA  
- H2 Database (in-memory, dev mode)
- Maven

---

## 📁 Project Structure

expense-tracker/
│
├── backend/ # Spring Boot backend
│ ├── src/main/java/com/... # Business logic
│ ├── controller/ # REST endpoints
│ ├── service/ # Services
│ ├── repository/ # JPA Repos
│ ├── security/ # JWT, filters, config
│ └── resources/
│ └── application.properties
│
└── frontend/ # React + TS + Vite
├── src/
├── components/
├── pages/
└── .env

---

## 🔧 Environment Variables

### **Backend (application.properties)**

```properties
spring.datasource.url=jdbc:h2:mem:expensetracker
spring.h2.console.enabled=true

jwt.secret=your_jwt_secret
jwt.expiration=86400000
jwt.refreshExpiration=604800000
Frontend (.env)
VITE_API_URL=http://localhost:8080
▶️ How to Run the Project Locally
1. Start the backend
cd backend
mvn spring-boot:run


Backend runs at:

http://localhost:8080

2. Start the frontend
cd frontend
npm install
npm run dev


Frontend runs at:

http://localhost:5173

📚 API Overview (Endpoints)
Auth
POST /api/auth/register
POST /api/auth/login
POST /api/auth/refresh

Transactions
GET /api/transactions
POST /api/transactions
DELETE /api/transactions/{id}

Categories
GET /api/categories
POST /api/categories
DELETE /api/categories/{id}

Reports
GET /api/reports/monthly?month=YYYY-MM
🧪 Testing

Backend includes unit-level tests (Spring Boot)

Test database automatically created via H2

JWT authentication flow tested

📌 Future Improvements

Export reports as PDF/CSV

Recurring payments automation (cron jobs)

Dark/light theme switch

Mobile-friendly UI improvements

Dockerization for full production environment

PostgreSQL profile for production

🎯 Purpose of the Project

This project was built to practice full-stack development, authentication, REST API architecture, state management, and modern UI design.
It demonstrates clean architecture, secure backend patterns, responsive frontend design, and production-ready workflows.
## 📸 Screenshots

### 🔐 Login  
![Login](https://raw.githubusercontent.com/elifbugdayy/expense-tracker/refs/heads/main/Ekran%20g%C3%B6r%C3%BCnt%C3%BCs%C3%BC_7-12-2025_222740_localhost.jpeg)

### 📝 Register  
![Register](https://raw.githubusercontent.com/elifbugdayy/expense-tracker/refs/heads/main/Ekran%20g%C3%B6r%C3%BCnt%C3%BCs%C3%BC_7-12-2025_222728_localhost.jpeg)

### 📊 Dashboard  
![Dashboard](https://raw.githubusercontent.com/elifbugdayy/expense-tracker/refs/heads/main/Ekran%20g%C3%B6r%C3%BCnt%C3%BCs%C3%BC_7-12-2025_22268_localhost.jpeg)

### 📂 Categories  
![Categories](https://raw.githubusercontent.com/elifbugdayy/expense-tracker/refs/heads/main/Ekran%20g%C3%B6r%C3%BCnt%C3%BCs%C3%BC_7-12-2025_222755_localhost.jpeg)

### 💵 Transactions  
![Transactions](https://raw.githubusercontent.com/elifbugdayy/expense-tracker/refs/heads/main/Ekran%20g%C3%B6r%C3%BCnt%C3%BCs%C3%BC_7-12-2025_222716_localhost.jpeg)
