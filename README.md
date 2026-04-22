# Backend Developer Intern Assignment

This project provides a Scalable REST API with Authentication & Role-Based Access and a simple frontend UI for testing the APIs.

## Tech Stack
- **Backend:** Node.js, Express, Sequelize ORM, SQLite
- **Frontend:** React, Vite, Context API for state management
- **Authentication:** JWT with bcryptjs for password hashing

## Requirements Met
✅ Backend: User registration & login with hashing and JWT
✅ Backend: Role-based access (admin vs user)
✅ Backend: CRUD APIs for Tasks
✅ Security: Input validation and centralized error handling
✅ Database: SQLite (easy evaluation). Configured via Sequelize ORM making it trivial to swap to Postgres/MySQL.
✅ Frontend: Built with Vite + React. Includes Authentication context and Dashboard.

## Running the Application

### 1. Starting the Backend Server
1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server (automatically syncs the SQLite database):
   ```bash
   npm run dev
   ```
4. The server runs on `http://localhost:5000`

### 2. Viewing API Documentation
Once the server is running, you can view the Swagger interface at:
**[http://localhost:5000/api-docs](http://localhost:5000/api-docs)**

### 3. Starting the Frontend
1. Open a new terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the Vite development server:
   ```bash
   npm run dev
   ```
4. The UI will be available at the URL provided by Vite (usually `http://localhost:5173`). Have fun exploring!

## Using the Application
1. **Register**: First, create an account. You can select either `User` or `Admin` role during sign-up to test RBAC logic.
2. **Login**: Login with the newly created credentials to receive your JWT token.
3. **Tasks CRUD**:
   - `Users` can only see, edit, and delete their own Tasks.
   - `Admins` have global visibility, seeing all Tasks assigned to any user, and can edit or remove them.
