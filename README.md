# Simple Session Authentication System

A complete, beginner-friendly full-stack authentication system built using **React.js** (frontend) and **Django REST Framework** (backend) with **SQLite** and **Django Session Authentication** (No JWT/tokens). 

The UI is kept extremely simple with a clean, functional black-and-white card design, making it easy to focus on understanding the backend integration, session management, and authentication flow.

## Project Structure
```
SimpleAuth/
├── backend/                  # Django Backend Project
│   ├── manage.py
│   ├── authsystem/           # Main project configuration
│   │   ├── settings.py
│   │   └── urls.py
│   └── accounts/             # Accounts application
│       ├── models.py         # UserProfile model (Address field)
│       ├── views.py          # API endpoints (Signup, Login, User, Logout)
│       └── urls.py           # App urls config
├── frontend/                 # React Frontend (Vite)
│   ├── src/
│   │   ├── pages/            # Page components
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── api.js            # Axios client with withCredentials & CSRF configuration
│   │   ├── App.jsx           # React Router and routes definition
│   │   ├── App.css           # Minimal Black & White styling
│   │   └── index.css         # Baseline reset styles
│   └── vite.config.js        # Port 3000 server configuration
└── README.md
```

---

## Technical Features

1. **Django Session Authentication:** Uses Django's built-in session engine via `authenticate()`, `login()`, and `logout()`. Session ID is automatically stored in cookies.
2. **CSRF Protection:** Django's CSRF protection is fully active. The `/api/user/` endpoint is decorated with `@ensure_csrf_cookie`. On load, the frontend gets the CSRF token cookie. The custom Axios instance is configured to automatically grab this cookie (`csrftoken`) and send it as the `X-CSRFToken` header in POST requests.
3. **UserProfile extension:** Extends the built-in Django `User` model using a `OneToOne` relationship model (`UserProfile`) to store the user's `Address` without overriding the core User class.
4. **B&W Minimal UI:** Plain, pure CSS styling without Tailwind, Bootstrap, gradients, or animations for maximum focus on code logic.

---

## Installation & Setup

### 1. Backend Setup (Django)

Make sure you have Python 3 installed. Navigate to the `backend` directory:
```bash
cd backend
```

Install the required Python dependencies:
```bash
pip install djangorestframework django-cors-headers
```

Initialize the database (SQLite) and run migrations:
```bash
python manage.py makemigrations
python manage.py migrate
```

Start the Django local development server (runs on `http://127.0.0.1:8000`):
```bash
python manage.py runserver
```

---

### 2. Frontend Setup (React)

Open a new terminal and navigate to the `frontend` directory:
```bash
cd frontend
```

Install the Node.js packages:
```bash
npm install
```

Start the Vite development server (configured to run on `http://localhost:3000`):
```bash
npm run dev
```

---

## Authentication Endpoints

- **Signup API:** `POST /api/signup/`
  - Input: `username`, `password`, `confirm_password`, `email`, `address`
  - Hashes the password and creates the user and profile.
- **Login API:** `POST /api/login/`
  - Input: `username`, `password`
  - Authenticates and starts the Django session.
- **Current User API:** `GET /api/user/`
  - Response: Checks session authenticity and returns username, email, address. Sets the CSRF cookie on initial load.
- **Logout API:** `POST /api/logout/`
  - Destroys the Django session.
