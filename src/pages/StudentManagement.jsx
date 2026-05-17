import { useEffect, useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import {
  Box,
  Typography,
  TextField,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Chip,
  Pagination,
  Paper
} from '@mui/material'

const token = () => localStorage.getItem('token')

function processUsers(users) {
  return (users || []).map(user => {
    const results = user.results || []
    const totalScore = results.reduce((a, b) => a + (b.score || 0), 0)
    const totalPossible = results.reduce((a, b) => a + (b.totalQuestions || 0), 0)
    const avgScore =
      totalPossible > 0
        ? Number(((totalScore / totalPossible) * 100).toFixed(1))
        : 0
    return { ...user, totalTests: results.length, totalScore, totalPossible, avgScore }
  })
}

export default function StudentManagement() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(5)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get(
          'http://localhost:5000/api/admin/users-with-results',
          { headers: { Authorization: `Bearer ${token()}` } }
        )
        setUsers(processUsers(res.data || []))
      } catch {
        setUsers([])
      } finally {
        setLoading(false)
      }
    }
    fetchUsers()
  }, [])

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return (users || []).filter(
      u =>
        u?.name?.toLowerCase().includes(q) ||
        u?.email?.toLowerCase().includes(q)
    )
  }, [users, search])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize)

  return (
    <Box sx={{ p: 3, background: '#f6f8fb', minHeight: '100vh' }}>

      <Typography variant="h5" fontWeight={700} mb={2}>
        Student Management
      </Typography>

      <Paper sx={{ p: 2, mb: 2, borderRadius: 2 }}>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>

          <TextField
            size="small"
            placeholder="Search student..."
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1) }}
            sx={{ minWidth: 220 }}
          />

          {/* ✅ Native select — MUI Select-ஐ replace பண்ணினோம் */}
          <select
            value={pageSize}
            onChange={e => { setPageSize(Number(e.target.value)); setPage(1) }}
            style={{
              height: '40px',
              width: '120px',
              padding: '0 10px',
              borderRadius: '4px',
              border: '1px solid #ccc',
              fontSize: '14px',
              cursor: 'pointer',
              background: '#fff',
              color: '#333'
            }}
          >
            {[5, 10, 20].map(n => (
              <option key={n} value={n}>{n}/page</option>
            ))}
          </select>

          <Chip label={`${filtered.length} Students`} sx={{ fontWeight: 600 }} />

        </Box>
      </Paper>

      <Paper sx={{ borderRadius: 2, overflow: 'hidden' }}>
        <Table size="small">
          <TableHead sx={{ background: '#f0f4ff' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Name</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Email</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Tests</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Score</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Avg</TableCell>
              <TableCell align="right" sx={{ fontWeight: 700 }}>Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} align="center">Loading...</TableCell>
              </TableRow>
            ) : paginated.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center">No students found</TableCell>
              </TableRow>
            ) : (
              paginated.map(u => (
                <TableRow key={u._id} hover>
                  <TableCell sx={{ fontWeight: 600 }}>{u.name}</TableCell>
                  <TableCell sx={{ color: '#666' }}>{u.email}</TableCell>
                  <TableCell>{u.totalTests}</TableCell>
                  <TableCell>{u.totalScore}/{u.totalPossible}</TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      label={`${u.avgScore}%`}
                      sx={{
                        fontWeight: 600,
                        background: u.avgScore >= 75 ? '#e8f5e9' : u.avgScore >= 50 ? '#fff8e1' : '#fdecea',
                        color: u.avgScore >= 75 ? '#2e7d32' : u.avgScore >= 50 ? '#f57c00' : '#c62828'
                      }}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Button
                      size="small"
                      variant="contained"
                      onClick={() => navigate(`/admin/students/${u._id}`)}
                    >
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Paper>

      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
        <Pagination
          count={totalPages}
          page={page}
          onChange={(_, v) => setPage(v)}
        />
      </Box>

    </Box>
  )
}