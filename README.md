# 🎓 Campus Connect

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) platform designed to bridge the gap between Students, Alumni, and Administrators through a centralized placement and networking system.

Campus Connect enables alumni to post job opportunities, students to discover and apply for jobs, and administrators to manage recruitment activities through a role-based dashboard.

---

## 🚀 Features

### 👨‍🎓 Student Module
- Secure Login & Authentication
- View Available Job Opportunities
- Search & Filter Jobs
- Apply for Jobs
- Track Applications
- Manage Profile Information

### 🎓 Alumni Module
- Secure Login & Authentication
- Post New Job Opportunities
- Manage Posted Jobs
- View Applicants
- Connect with Students

### 🛡️ Admin Module
- Manage Students and Alumni
- Monitor Job Applications
- Manage Job Listings
- Verify Alumni Accounts
- Track Platform Activity

---

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router DOM
- Context API
- CSS

### Backend
- Node.js
- Express.js
- JWT Authentication
- Bcrypt Password Hashing

### Database
- MongoDB
- Mongoose

---

## 🏗️ System Architecture

```text
Students / Alumni / Admin
            │
            ▼
      React Frontend
            │
            ▼
     Express.js API
            │
            ▼
        MongoDB
```

---

## 📸 Screenshots

### 🔐 Login Page

![Login Page](screenshots/login-page.png)

### 👨‍🎓 Student Dashboard

![Student Dashboard](screenshots/student-dashboard.png)

### 💼 Student Job Listings

![Student Jobs](screenshots/student-jobs.png)

### 🎓 Alumni Dashboard

![Alumni Dashboard](screenshots/alumni-dashboard.png)

### 🛡️ Admin Dashboard

![Admin Dashboard](screenshots/admin-dashboard.png)

---

## 📂 Project Structure

```text
Campus-Connect
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── server.js
│   └── package.json
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── context
│   │   ├── pages
│   │   │   ├── admin
│   │   │   ├── alumni
│   │   │   └── student
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── screenshots
│   ├── login-page.png
│   ├── student-dashboard.png
│   ├── student-jobs.png
│   ├── alumni-dashboard.png
│   └── admin-dashboard.png
│
├── README.md
└── .gitignore
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/Campus-Connect.git
```

### 2️⃣ Backend Setup

```bash
cd backend
npm install
node server.js
```

Backend will run on:

```text
http://localhost:5000
```

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on:

```text
http://localhost:5173
```

---

## 🔐 Authentication

The application uses:

- JWT (JSON Web Tokens)
- Bcrypt Password Hashing
- Role-Based Access Control

Supported Roles:

- Student
- Alumni
- Admin

---

## 📊 Database Collections

### Users
Stores Student, Alumni, and Admin accounts.

### Jobs
Stores job opportunities posted by alumni.

### Applications
Stores student applications and application status.

---

## 🎯 Key Functionalities

- User Registration & Login
- Role-Based Dashboards
- Job Posting System
- Job Search & Filtering
- Job Application System
- Application Tracking
- Admin Monitoring & Management
- MongoDB Database Integration

---

## 🔮 Future Enhancements

- Resume Upload System
- Email Notifications
- Interview Scheduling
- Real-Time Chat
- Real-Time Notifications
- Cloud Deployment (Vercel + Render + MongoDB Atlas)
- Advanced Analytics Dashboard

---

## 👨‍💻 Developed By

**Bharath Prabha Medikonda**

B.Tech – Artificial Intelligence & Data Science

Vasireddy Venkatadri Institute of Technology (VVIT)

---

⭐ If you found this project useful, consider giving it a star on GitHub!