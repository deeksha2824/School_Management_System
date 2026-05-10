# School Management System using MERN React JS

A full-stack School Management System built with the MERN stack. The system provides role-based dashboards for Admin, Staff, and Student/User accounts to manage daily school operations such as student records, staff records, attendance, results, fees, learning materials, announcements, timetable, exam schedule, assignments, and leave requests.

## Tech Stack

- Frontend: React JS, CSS3, Vite
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose
- Authentication: JWT-based login
- Tools: VS Code, MongoDB, npm

## Main Features

### Admin

- Login and dashboard overview
- Create, view, edit, and delete staff
- Create, view, edit, and delete students
- Update student fee details
- View attendance records
- View result records
- View learning materials and class updates
- View announcements, timetable, exams, assignments, and leave requests
- View reports for fees, attendance, and academic performance

### Staff

- Login and profile
- View student details
- Update attendance
- Add student results
- Upload/manage materials
- Post class updates
- Create announcements
- Manage timetable
- Manage exam schedule
- Add assignments/homework
- Approve or reject leave requests

### Student/User

- Login and profile
- View attendance details
- View results
- View materials
- View class updates
- View announcements
- View timetable
- View exam schedule
- View assignments
- View fee details
- Submit leave requests

## Folder Structure

```txt
school-management-system-mern/
  client/      React frontend
  server/      Express backend and MongoDB models
  scripts/     Helper scripts
```

## Quick Start

Run all commands from the main project folder:

```powershell
cd "C:\Users\deeks\OneDrive\Documents\New project"
```

Install dependencies:

```powershell
npm.cmd install
```

Create environment file:

```powershell
copy server\.env.example server\.env
```

Seed demo data:

```powershell
npm.cmd run seed
```

Start the project:

```powershell
npm.cmd run dev:fresh
```

The frontend runs at:

```txt
http://localhost:5173
```

The backend API runs at:

```txt
http://localhost:5000
```

## Demo Logins

```txt
Admin:   admin@school.local / password123
Staff:   staff@school.local / password123
Student: student@school.local / password123
```

## Important Commands

```powershell
npm.cmd run dev:fresh
```

Stops old dev servers on ports `5000`, `5173`, and `5174`, then starts the project cleanly.

```powershell
npm.cmd run stop
```

Stops old Node dev servers on project ports.

```powershell
npm.cmd run build
```

Builds the React frontend for production.

```powershell
npm.cmd run seed
```

Resets MongoDB demo data. Do not run this after adding custom data unless you want to reset the database.

## Troubleshooting

If you see:

```txt
EADDRINUSE
Port 5173 is already in use
address already in use :::5000
```

Run:

```powershell
npm.cmd run dev:fresh
```

If the browser shows an old error, press:

```txt
Ctrl + Shift + R
```

## Presentation Points

- Explain the problem: manual school records are slow, error-prone, and difficult to access.
- Explain the solution: a centralized MERN web application for admin, staff, and students.
- Explain the three roles: Admin manages records, Staff manages academics, Students view information and request leave.
- Show the modules: attendance, results, fees, materials, announcements, timetable, exams, assignments, leave requests, and reports.
- Explain the database: MongoDB stores users, students, staff, attendance, results, fees, and academic modules.
- Explain security: JWT login and role-based access.
- Explain advantages: less manual work, real-time information, better transparency, faster record management.
- End with future scope: online payments, parent mobile app, SMS/email notifications, document upload, and report export.
