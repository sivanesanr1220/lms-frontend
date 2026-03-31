import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Layout from './components/Layout';

// Auth
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageUsers from './pages/admin/ManageUsers';
import ManageCourses from './pages/admin/ManageCourses';

// Instructor
import InstructorDashboard from './pages/instructor/InstructorDashboard';
import CreateCourse from './pages/instructor/CreateCourse';
import ManageLessons from './pages/instructor/ManageLessons';

// Student
import StudentDashboard from './pages/student/StudentDashboard';
import BrowseCourses from './pages/student/BrowseCourses';
import CourseView from './pages/student/CourseView';
import MyCourses from './pages/student/MyCourses';

const App = () => (
  <AuthProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<PrivateRoute role="ADMIN"><Layout><AdminDashboard /></Layout></PrivateRoute>} />
        <Route path="/admin/users" element={<PrivateRoute role="ADMIN"><Layout><ManageUsers /></Layout></PrivateRoute>} />
        <Route path="/admin/courses" element={<PrivateRoute role="ADMIN"><Layout><ManageCourses /></Layout></PrivateRoute>} />

        {/* Instructor Routes */}
        <Route path="/instructor" element={<PrivateRoute role="INSTRUCTOR"><Layout><InstructorDashboard /></Layout></PrivateRoute>} />
        <Route path="/instructor/courses" element={<PrivateRoute role="INSTRUCTOR"><Layout><InstructorDashboard /></Layout></PrivateRoute>} />
        <Route path="/instructor/create-course" element={<PrivateRoute role="INSTRUCTOR"><Layout><CreateCourse /></Layout></PrivateRoute>} />
        <Route path="/instructor/courses/:courseId/lessons" element={<PrivateRoute role="INSTRUCTOR"><Layout><ManageLessons /></Layout></PrivateRoute>} />

        {/* Student Routes */}
        <Route path="/student" element={<PrivateRoute role="STUDENT"><Layout><StudentDashboard /></Layout></PrivateRoute>} />
        <Route path="/student/courses" element={<PrivateRoute role="STUDENT"><Layout><BrowseCourses /></Layout></PrivateRoute>} />
        <Route path="/student/courses/:id" element={<PrivateRoute role="STUDENT"><Layout><CourseView /></Layout></PrivateRoute>} />
        <Route path="/student/my-courses" element={<PrivateRoute role="STUDENT"><Layout><MyCourses /></Layout></PrivateRoute>} />

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  </AuthProvider>
);

export default App;
