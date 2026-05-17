import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

const API_URL = 'http://localhost:5000/api'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const res = await axios.post(`${API_URL}/auth/login`, { email, password })

      const { token, user } = res.data

      localStorage.setItem('token', token)
      localStorage.setItem('userName', user.name)
      localStorage.setItem('userId', user._id)
      localStorage.setItem('role', user.role)                           
      localStorage.setItem('profileComplete', user.profileComplete)       

      setIsError(false)
      if (user.role === 'admin') {
        navigate('/admin')
      } else if (!user.profileComplete) {
        navigate('/profile/setup')
      } else {
        navigate('/dashboard')
      }

    } catch (error) {
      setIsError(true)
      setMessage(error.response?.data?.message || 'Login failed!')
    }

    setLoading(false)
  }

  return (
    <div className="form-container">
      <h2 className="form-title">🔐 Login</h2>

      {message && (
        <div className={`alert ${isError ? 'alert-error' : 'alert-success'}`}>
          {message}
        </div>
      )}

      <form onSubmit={handleLogin}>

        <div className="form-group">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>

      </form>

      <p className="text-center mt-10">
        Don't have an account?{' '}
        <Link to="/register" className="text-link">Register here</Link>
      </p>
    </div>
  )
}

export default Login
