## Live Demo

[Open StudentHub](https://studenthub-frontend-gi71.onrender.com)

# StudentHub – Student Management System

StudentHub is a full-stack student management application designed to simplify student record management through a clean, user-friendly dashboard.

## Features

- Dashboard with student statistics
- Student registration
- View and manage student records
- Edit student information
- Delete student records
- Search student directory
- Light and dark mode
- PostgreSQL database integration

## Tech Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- Lucide React

**Backend**
- Python
- FastAPI
- SQLAlchemy

**Database**
- PostgreSQL

## Project Structure

```text
student-management-system/
│
├── backend/
│   ├── database.py
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
└── .gitignore
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/afrah-s/Student-Management-System.git
cd Student-Management-System
```

### 2. Set up the backend

```bash
cd backend
pip install -r requirements.txt
```

Create a `.env` file inside the `backend` folder and configure your PostgreSQL credentials:

```env
DB_USER=your_username
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=your_database_name
```

Start the FastAPI server:

```bash
uvicorn main:app --reload
```

Backend API: `http://127.0.0.1:8000`

API documentation: `http://127.0.0.1:8000/docs`

### 3. Set up the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in your terminal, usually:

`http://localhost:5173`

## Future Improvements

- Student profiles
- Attendance management
- Examination and marks management
- Excel and PDF exports

## Author

**Afrah**

GitHub: [@afrah-s](https://github.com/afrah-s)

---

*StudentHub – Simplifying Student Management.*
