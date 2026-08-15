# 🏥 MediSphere — Healthcare Management System

> **Healthcare Designed Around You**

MediSphere is a modern healthcare management system designed to provide patients with a centralized platform for managing their healthcare information, appointments, medical reports, doctors, profile settings, and wellness activities.

The application combines a **React.js frontend** with a **PHP REST-style API backend** and **MySQL database**, featuring a modern glassmorphism-inspired interface, responsive layouts, animations, voice navigation, multilingual support, and interactive health-management features.

---

## ✨ Features

### 🔐 Authentication & Registration

* User login with email and password
* Multi-step user registration
* Client-side form validation using **React Hook Form + Zod**
* Password strength validation
* Password hashing using PHP `password_hash()` / BCRYPT
* Duplicate email detection
* Mock OTP verification during registration
* Biometric login simulation

### 📊 Patient Dashboard

The dashboard provides an overview of the patient's health information, including:

* Health score
* Wellness streak
* Water intake tracking
* Mood tracking
* Health metrics
* Upcoming appointments
* Notifications
* Interactive charts
* Personalized health information

### 👨‍⚕️ Doctor Management

* View available doctors
* Search doctors by name or specialty
* View doctor ratings
* Check doctor availability
* Schedule appointments
* Appointment booking modal with date and time selection

### 📅 Appointment Management

* View scheduled appointments
* Book new appointments
* Cancel appointments
* Appointment information stored in MySQL
* Patient-specific appointment retrieval

### 📄 Medical Reports

* View medical records and reports
* Search reports
* Filter reports by type
* Add/upload medical record information
* Report categories such as:

  * Lab Report
  * Radiology
  * Vaccination
  * Prescription
  * Other

### 🤖 AI Health Assistant

MediSphere includes an interactive AI-style health assistant interface that can:

* Answer predefined health-related queries
* Provide basic wellness suggestions
* Display conversational responses
* Provide suggested questions
* Use animated chat interactions

> **Note:** The current AI Health Assistant is implemented as a frontend rule-based assistant and does not connect to an external AI API.

### 🎙️ Voice Navigation

The application provides voice-based navigation using the browser's Speech Recognition API.

Users can use commands such as:

* `"Dashboard"`
* `"Settings"`
* `"Appointments"`
* `"Reports"`
* `"Dark Mode"`
* `"Light Mode"`
* `"English"`
* `"Hindi"`
* `"Emergency"`
* `"SOS"`

The application also uses speech synthesis to provide voice feedback.

### 🌙 Dark & Light Mode

* Light mode
* Dark mode
* Persistent theme preference using `localStorage`
* Responsive glassmorphism UI for both themes

### 🌐 Multilingual Support

The application supports:

* 🇬🇧 English
* 🇮🇳 Hindi

Users can switch languages through the application settings or voice commands.

### ⚙️ User Settings

Users can manage:

* Profile information
* Name
* Email
* Phone number
* Theme
* Language
* Font size
* Biometric settings
* Connected devices
* Account deletion interface

### 🎨 Modern UI/UX

MediSphere uses a modern healthcare-focused visual design with:

* Glassmorphism cards
* Gradient backgrounds
* Animated components
* Smooth page transitions
* Floating UI elements
* Responsive layouts
* Animated ECG graphics
* Health-focused icons
* Interactive modals
* Dark mode support

---

## 🛠️ Tech Stack

### Frontend

| Technology        | Purpose                               |
| ----------------- | ------------------------------------- |
| React.js          | Frontend UI development               |
| Vite              | Development server and build tool     |
| JavaScript (ES6+) | Application logic                     |
| Tailwind CSS      | Styling and responsive design         |
| Framer Motion     | Animations and transitions            |
| React Router      | Client-side routing                   |
| React Hook Form   | Form management                       |
| Zod               | Form validation                       |
| Lucide React      | UI icons                              |
| Web Speech API    | Voice navigation and speech synthesis |

### Backend

| Technology      | Purpose                        |
| --------------- | ------------------------------ |
| PHP             | Backend API development        |
| PDO             | Database connectivity          |
| REST-style APIs | Frontend/backend communication |
| BCRYPT          | Password hashing               |

### Database

| Technology | Purpose             |
| ---------- | ------------------- |
| MySQL      | Relational database |
| phpMyAdmin | Database management |

### Development Tools

* Visual Studio Code
* Git
* GitHub
* XAMPP / WAMP
* npm

---

## 🏗️ Project Architecture

```text
MediSphere
│
├── api/
│   ├── config.php
│   ├── login.php
│   ├── register.php
│   ├── doctors.php
│   ├── appointments.php
│   ├── reports.php
│   └── update_profile.php
│
├── public/
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── auth/
│   │   │   └── BiometricModal.jsx
│   │   │
│   │   ├── dashboard/
│   │   │   ├── AIHealthAssistant.jsx
│   │   │   ├── HealthMetrics.jsx
│   │   │   ├── InteractiveCharts.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── NotificationDropdown.jsx
│   │   │   └── Sidebar.jsx
│   │   │
│   │   ├── ui/
│   │   │   ├── Button.jsx
│   │   │   ├── GlassCard.jsx
│   │   │   ├── Input.jsx
│   │   │   └── Tooltip.jsx
│   │   │
│   │   └── VoiceNavigation.jsx
│   │
│   ├── context/
│   │   └── AppContext.jsx
│   │
│   ├── layouts/
│   │   └── DashboardLayout.jsx
│   │
│   ├── pages/
│   │   ├── Appointments.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Doctors.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Reports.jsx
│   │   ├── Settings.jsx
│   │   └── Placeholder.jsx
│   │
│   ├── utils/
│   │   ├── quotes.js
│   │   └── validation.js
│   │
│   ├── App.css
│   ├── index.css
│   ├── App.jsx
│   └── main.jsx
│
├── database.sql
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## 🔄 Application Flow

```text
                    ┌─────────────────────┐
                    │     MediSphere      │
                    │      Frontend       │
                    │      React.js       │
                    └──────────┬──────────┘
                               │
                               │ HTTP Requests
                               ▼
                    ┌─────────────────────┐
                    │      PHP APIs       │
                    │     REST-style      │
                    └──────────┬──────────┘
                               │
                               │ PDO
                               ▼
                    ┌─────────────────────┐
                    │       MySQL         │
                    │      Database       │
                    └─────────────────────┘
```

---

## 🗄️ Database

The project includes a `database.sql` file for initializing the MySQL database.

The database contains healthcare-related tables such as:

* `users`
* `appointments`
* `medications`
* `doctors`
* `reports`

The `users` table stores patient information including:

* Name
* Email
* Password hash
* Phone
* Date of birth
* Gender
* Blood group
* Allergies
* Existing conditions
* Emergency contact
* Health score
* Wellness streak
* Avatar

---

## 🔌 API Endpoints

The frontend communicates with PHP APIs located inside the `api/` directory.

### Authentication

```text
POST /api/login.php
```

Authenticates a user using email and password.

```text
POST /api/register.php
```

Registers a new patient account.

### Doctors

```text
GET /api/doctors.php
```

Retrieves doctors ordered by rating.

### Appointments

```text
GET /api/appointments.php?email={email}
```

Retrieves appointments for a specific user.

```text
POST /api/appointments.php
```

Creates a new appointment.

```text
POST /api/appointments.php?action=delete&id={id}
```

Cancels an appointment.

### Reports

```text
GET /api/reports.php?email={email}
```

Retrieves medical reports for a user.

```text
POST /api/reports.php
```

Adds a medical report record.

### Profile

```text
POST /api/update_profile.php
```

Updates the user's profile information.

---

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/omjangid16/Medisphere-Healthcare-Management-System.git
```

Navigate into the project:

```bash
cd Medisphere-Healthcare-Management-System/medisphere
```

---

### 2. Install Dependencies

```bash
npm install
```

---

### 3. Configure MySQL

Install and start **XAMPP** or **WAMP**.

Make sure:

* Apache is running
* MySQL is running

Open:

```text
http://localhost/phpmyadmin
```

Create/import the database using:

```text
database.sql
```

The default database name is:

```text
medisphere
```

---

### 4. Configure PHP API

The backend API is located at:

```text
api/
```

The database configuration is located in:

```text
api/config.php
```

Default configuration:

```php
$host = 'localhost';
$db_name = 'medisphere';
$username = 'root';
$password = '';
```

Update these values according to your local MySQL configuration.

---

### 5. Start the PHP Backend

The frontend currently expects the PHP API at:

```text
http://localhost:8000/api
```

You can start PHP's development server from the project directory:

```bash
php -S localhost:8000
```

If the API folder is being served from the project root, make sure the resulting URL is accessible:

```text
http://localhost:8000/api/
```

---

### 6. Start the React Frontend

Open another terminal:

```bash
npm run dev
```

Vite will provide a local development URL, usually:

```text
http://localhost:5173
```

Open the URL in your browser.

---

## 🔑 Demo Credentials

The database script includes a default demonstration account.

```text
Email: user@medisphere.com
Password: Password123!
```

> ⚠️ These credentials are intended only for local development/demo purposes. Change or remove seeded credentials before deploying the application to production.

---

## 🧪 Available Scripts

### Start Development Server

```bash
npm run dev
```

### Create Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Run Linter

```bash
npm run lint
```

---

## 📱 Responsive Design

MediSphere is designed to work across different screen sizes:

* 💻 Desktop
* 💻 Laptop
* 📱 Tablet
* 📱 Mobile

The interface uses Tailwind CSS responsive utilities to adapt layouts and components to different screen sizes.

---

## 🔒 Security Considerations

The project implements several security-related practices:

* Passwords are hashed using BCRYPT before database storage.
* Password hashes are not returned to the frontend after login.
* SQL queries use PDO prepared statements.
* Form validation is performed on the frontend.
* Sensitive environment-style configuration such as credentials should not be committed to Git.

However, this project is primarily intended as a **learning/internship project** and requires additional security hardening before production deployment.

Recommended production improvements include:

* JWT/session-based authentication
* HTTPS
* Secure HTTP-only cookies
* CSRF protection
* Server-side validation
* Rate limiting
* Authentication/authorization middleware
* Restricted CORS policies
* Secure environment variables
* File upload validation
* Proper access control for medical records

---

## 🎯 Project Objectives

The main objectives of MediSphere are:

1. Create a centralized patient healthcare management platform.
2. Provide a responsive and modern healthcare user interface.
3. Implement secure user registration and login.
4. Allow users to manage appointments and doctors.
5. Provide centralized medical report management.
6. Implement interactive health and wellness features.
7. Provide voice-based navigation.
8. Support multiple languages.
9. Demonstrate frontend-backend integration using APIs.
10. Practice real-world full-stack application development.

---

## 💡 Key Learning Outcomes

Through this project, the following concepts were implemented and practiced:

* React component architecture
* React Hooks
* React Context API
* Client-side routing
* Form handling
* Schema-based validation
* REST API integration
* PHP backend development
* MySQL database integration
* CRUD operations
* Password hashing
* Responsive web design
* Tailwind CSS
* Framer Motion animations
* Browser Speech APIs
* Local storage
* Git and GitHub workflow
* Frontend and backend integration

---

## 🔮 Future Improvements

Potential future enhancements include:

* 🔐 JWT-based authentication
* 👨‍⚕️ Separate doctor/admin dashboards
* 📹 Video consultation
* 💬 Real-time patient-doctor chat
* 🤖 Integration with a real AI healthcare assistant
* 📧 Email appointment reminders
* 📱 SMS notifications
* 🏥 Hospital/clinic management
* 💳 Online payment integration
* 📄 Real medical document upload and storage
* 📊 Advanced health analytics
* ⌚ Real wearable-device integration
* 🚨 Real emergency/SOS services
* 🔔 Push notifications
* ☁️ Cloud deployment
* 🔒 Advanced healthcare data security

---

## 👨‍💻 Developer

**Om Jangid**

Computer Science Student | Web Developer | Tech Enthusiast

This project was developed as a practical healthcare management system demonstrating modern frontend development, backend API integration, database management, and responsive UI/UX design.

---

## 📄 License

This project is developed for **educational and internship purposes**.

You are welcome to study and modify the code for learning purposes.

---

## ⭐ Acknowledgement

MediSphere was developed to explore how modern web technologies can be combined to create an interactive and user-friendly healthcare management platform.

If you find the project useful or interesting, consider giving the repository a ⭐ on GitHub.
