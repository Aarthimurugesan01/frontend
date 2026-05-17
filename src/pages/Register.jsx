import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

const API_URL = 'http://localhost:5000/api'

function Register() {
  
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

 
  const handleRegister = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

  
    if (password.length < 6) {
      setIsError(true)
      setMessage('Password must be at least 6 characters!')
      setLoading(false)
      return
    }

    try {
      
      await axios.post(`${API_URL}/auth/register`, {
        name,
        email,
        password
      })

      setIsError(false)
      setMessage('Account created! Redirecting to login...')

      setTimeout(() => navigate('/login'), 1500)

    } catch (error) {
      setIsError(true)
      setMessage(error.response?.data?.message || 'Registration failed!')
    }

    setLoading(false)
  }

  return (
    <div className="form-container">
      <h2 className="form-title">📝 Register</h2>

     
      {message && (
        <div className={`alert ${isError ? 'alert-error' : 'alert-success'}`}>
          {message}
        </div>
      )}

      <form onSubmit={handleRegister}>

        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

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
            placeholder="Min 6 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>

      </form>

   
      <p className="text-center mt-10">
        Already have an account?{' '}
        <Link to="/login" className="text-link">Login here</Link>
      </p>

    </div>
  )
}

export default Register
