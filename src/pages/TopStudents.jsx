import { useEffect, useState } from 'react'
import axios from 'axios'

const token = () => localStorage.getItem('token')

function processTopStudents(users) {
  return (users || [])
    .map(user => {
      const results = user.results || []

      const totalScore = results.reduce((acc, r) => acc + (r.score || 0), 0)
      const totalPossible = results.reduce((acc, r) => acc + (r.totalQuestions || 0), 0)

      const avgScore =
        totalPossible > 0
          ? Number(((totalScore / totalPossible) * 100).toFixed(1))
          : 0

      return {
        ...user,
        totalTests: results.length,
        avgScore
      }
    })
    .filter(u => u.totalTests > 0)
    .sort((a, b) => b.avgScore - a.avgScore)
    .slice(0, 10)
}

const RANK_EMOJI = { 1: '🥇', 2: '🥈', 3: '🥉' }

export default function TopStudents() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setError(null)

        const res = await axios.get(
          'http://localhost:5000/api/admin/users-with-results',
          {
            headers: { Authorization: `Bearer ${token()}` }
          }
        )

        setStudents(processTopStudents(res.data || []))

      } catch (err) {
        setError('Failed to load top students')
        setStudents([])

      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const top3 = students.slice(0, 3)
  const rest = students.slice(3)

  return (
    <div className="page">

      <h2 className="page-title">🏆 Top Students</h2>

      <p style={{ color: '#666', marginBottom: '24px' }}>
        Leaderboard based on average exam score
      </p>

     
      {error && (
        <div style={{ color: 'red', marginBottom: '12px' }}>
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-center">Loading...</p>
      ) : students.length === 0 ? (
        <div className="card text-center">
          <p style={{ color: '#aaa' }}>No test results yet</p>
        </div>
      ) : (
        <>
      
          <div
            style={{
              display: 'flex',
              gap: '16px',
              marginBottom: '24px',
              flexWrap: 'wrap'
            }}
          >
            {[top3[1], top3[0], top3[2]]
              .filter(Boolean)
              .map((student, i) => {
                const rank = i === 0 ? 2 : i === 1 ? 1 : 3

                return (
                  <div
                    key={student._id}
                    className="card text-center"
                    style={{
                      flex: 1,
                      minWidth: '160px',
                      borderTop:
                        rank === 1
                          ? '4px solid #f59e0b'
                          : '4px solid #1a73e8'
                    }}
                  >
                    <div style={{ fontSize: '32px', marginBottom: '8px' }}>
                      {RANK_EMOJI[rank]}
                    </div>

                    <h3 style={{ margin: '0 0 4px', color: '#333' }}>
                      {student.name}
                    </h3>

                    <p style={{ fontSize: '12px', color: '#888', marginBottom: '12px' }}>
                      {student.email}
                    </p>

                    <div
                      style={{
                        fontSize: '28px',
                        fontWeight: 'bold',
                        color: '#1a73e8'
                      }}
                    >
                      {student.avgScore}%
                    </div>

                    <p style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                      {student.totalTests} test
                      {student.totalTests !== 1 ? 's' : ''}
                    </p>
                  </div>
                )
              })}
          </div>

          {rest.length > 0 && (
            <>
              <h3 style={{ marginBottom: '12px', color: '#1a73e8' }}>
                Full Rankings
              </h3>

              <table className="results-table">
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Tests</th>
                    <th>Avg Score</th>
                  </tr>
                </thead>

                <tbody>
                  {rest.map((student, idx) => (
                    <tr key={student._id}>
                      <td style={{ fontWeight: 'bold', color: '#888' }}>
                        #{idx + 4}
                      </td>

                      <td style={{ fontWeight: '600' }}>
                        {student.name}
                      </td>

                      <td>{student.email}</td>
                      <td>{student.totalTests}</td>

                      <td>
                        <span className="badge">
                          {student.avgScore}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </>
      )}
    </div>
  )
}