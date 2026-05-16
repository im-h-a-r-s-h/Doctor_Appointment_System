Hospital Management System - Ethara.AI Assessment
===============================

Hospital Management System is a full-stack application for managing hospital operations including user authentication, doctor and patient management, appointments scheduling, and prescriptions.

## Project Screenshots

Login Page
![Login](./screenshots/login.png)
Patient Page
![Patient](./screenshots/patient.png)
Doctor Page
![Doctor](./screenshots/doctor.png)
Appointments Page
![Appointment](./screenshots/appointment.png)
Admin Page
![Admin](./screenshots/admin.png)


## 🛠️ Tech Stack Used:

- **React** – UI layer for the frontend
- **Vite** – Fast frontend build tool
- **React Router** – Client-side routing
- **Axios** – HTTP requests to the backend
- **Java (Spring Boot)** – Backend application framework
- **Spring Security** – Authentication & protected routes
- **JWT** – Authentication token handling
- **MySQL** – Relational database backend
- **Spring Data JPA** – Database access layer

## ✨ Key Features

- **User Authentication**: JWT-based login and protected routes.
- **Doctor Management**: View and manage doctors.
- **Patient Management**: Manage patients and their details.
- **Appointment Booking**: Schedule appointments with available slots.
- **Prescription Management**: Create and view prescriptions for appointments.
- **Protected Endpoints**: Backend endpoints secured using Spring Security.

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/doctor-appointment-system.git
cd doctor-appointment-system
```

### 2. Configure backend (Spring Boot)

Edit backend configuration at:
- `backend/hospital-system/src/main/resources/application.properties`

Update the MySQL credentials and any environment-specific values.

### 3. Run the backend

```bash
cd backend/hospital-system
mvnw spring-boot:run
```

### 4. Run the frontend (React + Vite)

```bash
cd ../frontend/hospital-frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal (usually `http://localhost:5173`).

## 🧩 Project Structure

- `backend/hospital-system/`
  - `src/main/java/` — Spring Boot controllers, security, services, entities, repositories
  - `src/main/resources/` — `application.properties` and other resources

- `frontend/hospital-frontend/`
  - `src/` — React application source code
  - `src/pages/` — UI pages (Login, Admin, Doctor, Patient, Appointments)
  - `src/components/` — reusable UI components (Navbar, Auth components)
  - `src/services/` — API helpers (Axios configuration)

## 📁 Environment Variables

Backend (`backend/hospital-system/src/main/resources/application.properties`):

- `spring.datasource.url` — MySQL JDBC URL
- `spring.datasource.username` — MySQL username
- `spring.datasource.password` — MySQL password
- `server.port` — Backend port

## 💡 Usage

- Log in to access protected pages.
- Book appointments (patient flow).
- Manage doctors/patients and view appointment data (admin flow).
- Add and view prescriptions.

## 🙌 Contribution

Contributions are welcome. Open an issue or submit a pull request with improvements, bug fixes, or new features.

