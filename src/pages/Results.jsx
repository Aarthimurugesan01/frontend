
import { useState, useEffect } from 'react'
import axios from 'axios'

const API_URL = 'http://localhost:5000/api'

function Results() {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)

  const token = localStorage.getItem('token')

  useEffect(() => {
    if (token) {
      fetchResults()
    } else {
      setLoading(false)
    }
  }, [])

  const fetchResults = async () => {
    try {
      const response = await axios.get(`${API_URL}/results`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setResults(response.data)
    } catch (error) {
      console.log('Error fetching results:', error.message)
    }
    setLoading(false)
  }


  if (!token) {
    return (
      <div className="page text-center">
        <div className="card">
          <h2>⚠️ Login Required</h2>
          <p>Please login to view your results.</p>
          <a href="/login" className="text-link">Go to Login</a>
        </div>
      </div>
    )
  }

  if (loading) {
    return <div className="page text-center"><p>Loading results...</p></div>
  }

  return (
    <div className="page">
      <h1 className="page-title">🏆 My Test Results</h1>

      {results.length === 0 ? (
        
        <div className="card text-center">
          <p>No results yet! Go take a <a href="/exams" className="text-link">Mock Test</a> first.</p>
        </div>
      ) : (
      
        <table className="results-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Exam Name</th>
              <th>Score</th>
              <th>Total</th>
              <th>Percentage</th>
              <th>Grade</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {results.map((result, index) => {
         
              const percentage = Math.round((result.score / result.totalQuestions) * 100)

             
              let grade = 'F'
              if (percentage >= 90) grade = 'A+'
              else if (percentage >= 80) grade = 'A'
              else if (percentage >= 70) grade = 'B'
              else if (percentage >= 60) grade = 'C'
              else if (percentage >= 40) grade = 'D'

              return (
                <tr key={result._id}>
                  <td>{index + 1}</td>
                  <td>{result.examName}</td>
                  <td style={{ fontWeight: 'bold', color: '#1a73e8' }}>{result.score}</td>
                  <td>{result.totalQuestions}</td>
                  <td>{percentage}%</td>
                  <td>
                    <span style={{
                      padding: '3px 10px',
                      borderRadius: '12px',
                      fontSize: '13px',
                      fontWeight: 'bold',
                      background: percentage >= 70 ? '#e8f5e9' : '#fde8e8',
                      color: percentage >= 70 ? '#2e7d32' : '#c62828'
                    }}>
                      {grade}
                    </span>
                  </td>
                  <td>{new Date(result.takenAt).toLocaleDateString()}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )}

   
      {results.length > 0 && (
        <div className="card mt-20">
          <h3>📈 Summary</h3>
          <p>Total Tests Taken: <strong>{results.length}</strong></p>
          <p>Best Score: <strong>
            {Math.max(...results.map(r => Math.round((r.score / r.totalQuestions) * 100)))}%
          </strong></p>
          <p>Average Score: <strong>
            {Math.round(results.reduce((sum, r) => sum + (r.score / r.totalQuestions) * 100, 0) / results.length)}%
          </strong></p>
        </div>
      )}

    </div>
  )
}

export default Results
