# 🧾 Job Interview Tracker (Full-Stack Application)

A complete **Job Interview Management System** built with a **Spring Boot backend** and a **React frontend**.  
This application allows users to manage **candidates, companies, job applications, interviews, authentication**, and more — all through a clean API and responsive UI.

---

## 🚀 Tech Stack

### **Backend**
- Java 17+
- Spring Boot
- Spring Data JPA
- MySQL (or any relational DB)
- Maven

### **Frontend**
- React (Hooks + Router)
- Axios
- HTML / CSS

---


---

## 🧠 Features

### ✔ **Authentication**
- Signup & Login  
- Password hashing  
- CORS configuration  
- AuthController + AuthService architecture  

### ✔ **Interview Management**
- Create interview entries  
- Update interview details  
- Delete interviews  
- View all scheduled interviews  

### ✔ **Candidate Management**
- Add candidates  
- Associate candidates with companies  
- Track candidate interview status  

### ✔ **Company / Job Role Handling**
- Add companies  
- Add job titles  
- Track associated interviews  

### ✔ **Frontend Interface**
- Form-based CRUD operations  
- List View + Detail View  
- Edit forms  
- Dashboard routing  
- API integrated via Axios  

---

## ⚙️ Backend Setup

```bash
cd backend/springapp
check the applications.properties and replace the placeholders
mvn spring-boot:run
```

## ⚙️ Frontend Setup

```bash
cd frontend
npm i
npm start