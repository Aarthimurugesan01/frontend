import { useEffect, useState } from 'react'
import axios from 'axios'

const getToken = () => localStorage.getItem('token')

export default function AdminDashboard() {

  const [stats, setStats] = useState(null)
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      try {

        const token = getToken()

        const [statsRes, usersRes] = await Promise.all([
          axios.get('http://localhost:5000/api/admin/stats', {
            headers: { Authorization: `Bearer ${token}` }
          }),

          axios.get('http://localhost:5000/api/admin/users-with-results', {
            headers: { Authorization: `Bearer ${token}` }
          })
        ])

        setStats(statsRes.data)
        setUsers(usersRes.data)

      } catch (err) {
        setError('Failed to load dashboard data')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <div className="page">

      <h2 className="page-title">Admin Dashboard</h2>

      {error && <p style={{ color: 'red' }}>{error}</p>}

    
      <div className="stats-grid">

        <div className="stat-card">
          <h2>{loading ? '...' : stats?.totalUsers ?? 0}</h2>
          <p>Total Users</p>
        </div>

        <div className="stat-card">
          <h2>{loading ? '...' : stats?.totalStudents ?? 0}</h2>
          <p>Total Students</p>
        </div>

        <div className="stat-card">
          <h2>{loading ? '...' : stats?.totalTests ?? 0}</h2>
          <p>Total Tests</p>
        </div>

        <div className="stat-card">
          <h2>
            {loading
              ? '...'
              : `${Number(stats?.averageScore ?? 0).toFixed(1)}%`
            }
          </h2>
          <p>Average Score</p>
        </div>

      </div>


      <h3 style={{ marginBottom: '12px', color: '#1a73e8' }}>
        Recent Students
      </h3>

      <table className="results-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Tests Taken</th>
          </tr>
        </thead>

        <tbody>
          {loading ? (
            <tr>
              <td colSpan={3} className="text-center">Loading...</td>
            </tr>
          ) : users.length === 0 ? (
            <tr>
              <td colSpan={3} className="text-center">No users found</td>
            </tr>
          ) : (
            users.slice(0, 5).map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.results?.length || 0}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

    </div>
  )
}