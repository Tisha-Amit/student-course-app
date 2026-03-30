# 🎓 Student Course Registration Web Application

## 📌 Project Overview
This is a full-stack web application that allows students to register, log in, view available courses, and enroll in them online. The system provides a clean, responsive UI and real-time interaction between frontend and backend.

---

## 🚀 Features
- 👤 Student Registration & Login (Backend Authentication)
- 📚 View Available Courses (Fetched from Database)
- ✅ Enroll in Courses
- 🔒 Session handling using localStorage
- 🎨 Modern Glassmorphism UI
- 🔄 Fetch API for frontend-backend communication

---

## 🛠️ Tech Stack

**Frontend**
- HTML5
- CSS3
- JavaScript (DOM + Fetch API)

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB

---

## 📂 Project Structure
student-course-app/
│
├── frontend/
│   ├── index.html
│   ├── register.html
│   ├── login.html
│   ├── dashboard.html
│   ├── style.css
│   └── script.js
│
├── backend/
│   ├── server.js
│   ├── models/
│   ├── routes/
│   └── package.json
│
└── README.md

---

## ⚙️ How to Run the Project

1. Clone Repository  
git clone https://github.com/Tisha-Amit/student-course-app.git  

2. Install Dependencies  
cd backend  
npm install  

3. Start Server  
node server.js  

4. Open in Browser  
http://localhost:5000  

---

## 🧠 Working Flow
1. User registers → data stored in MongoDB  
2. User logs in → backend validates credentials  
3. Courses fetched dynamically from database  
4. User enrolls → enrollment stored in database  

---

## 🎯 Key Concepts Used
- Client-Server Architecture  
- REST API (Express.js)  
- CRUD Operations  
- MongoDB with Mongoose  
- Fetch API & JSON Handling  

---

## 💡 Future Enhancements
- Password hashing (bcrypt)
- JWT authentication
- Admin dashboard
- Deployment (Render / Vercel)

---

## 👩‍💻 Author
Tisha Amit

---

## ⭐ Conclusion
This project demonstrates a complete full-stack application with proper frontend-backend integration, database management, and a responsive UI.
