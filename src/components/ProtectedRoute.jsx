import { Navigate } from 'react-router-dom'

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token')
  const role = localStorage.getItem('role')
  const profileComplete = localStorage.getItem('profileComplete')
  if (!token) {
    return <Navigate to="/login" />
  }
  if (role === 'admin') {
    return <Navigate to="/admin" />
  }

  if (profileComplete === 'false' && window.location.pathname !== '/profile/setup') {
    return <Navigate to="/profile/setup" />
  }

  return children
}

export default ProtectedRoute
