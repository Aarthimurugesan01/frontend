import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Navigate } from 'react-router-dom'

import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import Login from './pages/Login'
import Register from './pages/Register'
import ContactUs from './pages/ContactUs'

import Dashboard from './pages/Dashboard'
import ExamsList from './pages/ExamsList'
import StudyMaterials from './pages/StudyMaterials'
import MockTest from './pages/MockTest'
import Results from './pages/Results'
import ProfileSetup from './pages/ProfileSetup'           

import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import AdminRoute from './components/AdminRoute'

import AdminLayout from './components/AdminLayout'
import AdminDashboard from './pages/AdminDashboard'
import AddQuestion from './pages/AddQuestion'
import StudentManagement from './pages/StudentManagement'
import AdminUserProfile from './pages/AdminUserProfile'  
import TopStudents from './pages/TopStudents'  
import AdminComments from './pages/AdminComments'
import MyProfile from "./pages/MyProfile";

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/contact" element={<ContactUs />} />

       
        <Route path="/profile/setup" element={<ProtectedRoute><ProfileSetup /></ProtectedRoute>} /> 
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/exams" element={<ProtectedRoute><ExamsList /></ProtectedRoute>} />
        <Route path="/materials" element={<ProtectedRoute><StudyMaterials /></ProtectedRoute>} />
        <Route path="/materials/:examName" element={<ProtectedRoute><StudyMaterials /></ProtectedRoute>} />
        <Route path="/mock/:examName" element={<ProtectedRoute><MockTest /></ProtectedRoute>} />
        <Route path="/results" element={<ProtectedRoute><Results /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><MyProfile /></ProtectedRoute>} />

      
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="add-question" element={<AddQuestion />} />
          <Route path="students" element={<StudentManagement />} />
          <Route path="students/:userId" element={<AdminUserProfile />} /> 
          <Route path="top-students" element={<TopStudents />} />
          <Route path="comments" element={<AdminComments />} />
        </Route>

        <Route path="*" element={<Navigate to="/login" />} />

      </Routes>
    </Router>
  )
}

export default App
