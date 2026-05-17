import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import axios from 'axios'

function Dashboard() {
  const [results, setResults] = useState([])

  const userName = localStorage.getItem('userName')
  const token = localStorage.getItem('token')


  useEffect(() => {
    if (token) {
      fetchResults()
    }
  }, [token])

  const fetchResults = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/results', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      setResults(res.data)
    } catch (err) {
      console.log("Dashboard API Error:", err)
    }
  }

  if (!token) {
    return (
      <div className="page text-center">
        <div className="card">
          <h2>⚠️ Please Login First</h2>
          <p>You need to login to view the dashboard.</p>
          <Link to="/login" className="text-link">Go to Login</Link>
        </div>
      </div>
    )  
  }

  return (
    <div className="page">

      <h1 className="page-title">📊 Dashboard</h1>

      <div className="card">
        <h2>Welcome back, {userName}! 👋</h2>
        <p>Here is your quick overview. Keep studying hard!</p>
      </div>

      <div className="stats-grid">

        <div className="stat-card">
          <h2>10+</h2>
          <p>Exams Available</p>
        </div>

        <div className="stat-card">
          <h2>50+</h2>
          <p>Study Materials</p>
        </div>

        <div className="stat-card">
          <h2>{results.length}</h2>
          <p>Mock Tests Completed</p>
        </div>

        <div className="stat-card">
          <h2>📈</h2>
          <p>Track Progress</p>
        </div>

      </div>

      <h3 style={{ marginBottom: '16px', color: '#444' }}>Quick Links</h3>

      <div className="features-grid">

        <Link to="/exams" style={{ textDecoration: 'none' }}>
          <div className="feature-card">
            <div className="icon">📋</div>
            <h3>Browse Exams</h3>
            <p>See all available competitive exams</p>
          </div>
        </Link>

        <Link to="/materials" style={{ textDecoration: 'none' }}>
          <div className="feature-card">
            <div className="icon">📖</div>
            <h3>Study Materials</h3>
            <p>View and add study notes</p>
          </div>
        </Link>

        <Link to="/exams" style={{ textDecoration: 'none' }}>
          <div className="feature-card">
            <div className="icon">✍️</div>
            <h3>Take Mock Test</h3>
            <p>Practice MCQ questions</p>
          </div>
        </Link>

        <Link to="/results" style={{ textDecoration: 'none' }}>
          <div className="feature-card">
            <div className="icon">🏆</div>
            <h3>My Results</h3>
            <p>View your test scores</p>
          </div>
        </Link>

      </div>

    </div>
  )
}

export default Dashboard