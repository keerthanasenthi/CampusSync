# Smart Attendance System

A full-stack web application for managing student attendance with role-based access control.

## Features

- **Authentication**: JWT-based login for students, faculty, and admins
- **Role-based Access**: Different dashboards and permissions for each user type
- **Subject Management**: Create and manage subjects
- **Attendance Tracking**: Mark and view attendance records
- **User Management**: Admin can manage users

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB
- JWT Authentication
- bcryptjs for password hashing

### Frontend
- React
- React Router
- Axios for API calls
- CSS for styling

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Backend Setup
1. Navigate to the Backend directory:
   ```
   cd Backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the Backend directory with the following variables:
   ```
   MONGO_URI=mongodb://localhost:27017/smart-attendance
   JWT_SECRET=your_jwt_secret_key
   PORT=5000
   ```

4. Start MongoDB service

5. Start the backend server:
   ```
   npm start
   ```

### Frontend Setup
1. Navigate to the frontend directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the frontend development server:
   ```
   npm start
   ```

### Demo Credentials
- **Student**: student@gmail.com | student123
- **Faculty**: staff@gmail.com | staff123
- **Admin**: admin@gmail.com | admin123

## API Endpoints

### Authentication
- POST /api/auth/register - Register a new user
- POST /api/auth/login - Login user

### Users
- GET /api/users - Get all users (admin only)
- GET /api/users/:id - Get user by ID
- PUT /api/users/:id - Update user
- DELETE /api/users/:id - Delete user (admin only)

### Subjects
- POST /api/subjects - Create subject (admin/faculty)
- GET /api/subjects - Get all subjects
- GET /api/subjects/:id - Get subject by ID
- PUT /api/subjects/:id - Update subject (admin/faculty)
- DELETE /api/subjects/:id - Delete subject (admin only)

### Attendance
- POST /api/attendance - Mark attendance (faculty)
- GET /api/attendance - Get attendance records
- GET /api/attendance/student/:studentId - Get student attendance
- PUT /api/attendance/:id - Update attendance (faculty)

## Project Structure

```
Smart Attendance System/
├── Backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── subjectController.js
│   │   └── attendanceController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── roleMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Subject.js
│   │   └── Attendance.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── subjectRoutes.js
│   │   └── attendanceRoutes.js
│   ├── server.js
│   └── package.json
└── frontend/
    ├── public/
    ├── src/
    │   ├── api.js
    │   ├── App.js
    │   ├── components/
    │   │   ├── Header.js
    │   │   ├── ProtectedRoute.js
    │   │   └── Sidebar.js
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Attendance.js
    │   │   └── ... (other pages)
    │   └── styles/
    └── package.json
```

## Usage

1. Start the backend server
2. Start the frontend development server
3. Open http://localhost:3000 in your browser
4. Login with demo credentials
5. Navigate through the application based on your role

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.
