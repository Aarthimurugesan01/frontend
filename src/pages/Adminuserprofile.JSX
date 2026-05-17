import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import {
  Box, Typography, Button, Avatar, Chip, Divider,
  CircularProgress, Paper, Table, TableHead, TableRow,
  TableCell, TableBody, Stack
} from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf'
import SchoolIcon from '@mui/icons-material/School'
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents'
import AssignmentIcon from '@mui/icons-material/Assignment'

const API_URL = 'http://localhost:5000/api'
const BASE_URL = 'http://localhost:5000'

export default function AdminUserProfile() {
  const { userId } = useParams()
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  const [user, setUser] = useState(null)
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`${API_URL}/admin/users/${userId}`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        setUser(res.data.user)
        setResults(res.data.results)
      } catch {
        setError('Failed to load user profile')
      } finally {
        setLoading(false)
      }
    }
    fetchUser()
  }, [userId])

  if (loading) return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
      <CircularProgress />
    </Box>
  )

  if (error) return (
    <Box sx={{ textAlign: 'center', mt: 10, color: 'error.main' }}>
      <Typography>{error}</Typography>
    </Box>
  )

  if (!user) return (
    <Box sx={{ textAlign: 'center', mt: 10 }}>
      <Typography>User not found</Typography>
    </Box>
  )

  const photoUrl = user.profilePhoto ? `${BASE_URL}/uploads/${user.profilePhoto}` : null
  const resumeUrl = user.resumeFile  ? `${BASE_URL}/uploads/${user.resumeFile}`  : null
  const initials  = user.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)

  const avgScore = results.length
    ? (results.reduce((s, r) => s + (r.score || 0), 0) / results.length).toFixed(1)
    : 'N/A'

  return (
    <Box sx={{ maxWidth: 720, mx: 'auto', p: 3 }}>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate(-1)}
        sx={{ mb: 2 }}
        variant="outlined"
        size="small"
      >
        Back
      </Button>

      {/* Header */}
      <Paper sx={{ p: 3, mb: 2, borderRadius: 3, display: 'flex', gap: 3, alignItems: 'center' }}>
        <Avatar
          src={photoUrl || undefined}
          sx={{ width: 80, height: 80, fontSize: 28, fontWeight: 700, bgcolor: '#CECBF6', color: '#3C3489' }}
        >
          {!photoUrl && initials}
        </Avatar>

        <Box sx={{ flex: 1 }}>
          <Typography variant="h6" fontWeight={700}>{user.name}</Typography>
          <Typography variant="body2" color="text.secondary" mb={1}>{user.email}</Typography>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            <Chip label={user.role} size="small" sx={{ background: '#EEEDFE', color: '#3C3489', fontWeight: 600 }} />
            <Chip
              label={user.profileComplete ? 'Profile Complete' : 'Profile Incomplete'}
              size="small"
              sx={{
                background: user.profileComplete ? '#e1f5ee' : '#fcebeb',
                color: user.profileComplete ? '#085041' : '#791f1f',
                fontWeight: 600
              }}
            />
            {user.interestedExam && (
              <Chip label={user.interestedExam} size="small" sx={{ background: '#fff3e0', color: '#7c4200', fontWeight: 600 }} />
            )}
          </Box>
        </Box>
      </Paper>

      {/* Bio */}
      {user.bio && (
        <Paper sx={{ p: 3, mb: 2, borderRadius: 3 }}>
          <Typography
            variant="subtitle2"
            fontWeight={700}
            sx={{ textTransform: 'uppercase', letterSpacing: 1 }}
            mb={1}
            color="text.secondary"
          >
            Bio
          </Typography>
          <Typography variant="body2" sx={{ lineHeight: 1.8 }}>{user.bio}</Typography>
        </Paper>
      )}

      {/* Education */}
      {user.education?.length > 0 && (
        <Paper sx={{ p: 3, mb: 2, borderRadius: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <SchoolIcon fontSize="small" color="primary" />
            <Typography
              variant="subtitle2"
              fontWeight={700}
              sx={{ textTransform: 'uppercase', letterSpacing: 1 }}
              color="text.secondary"
            >
              Education
            </Typography>
          </Box>
          <Stack spacing={1.5}>
            {user.education.map((edu, i) => (
              <Box key={i} sx={{ borderLeft: '3px solid #CECBF6', pl: 2 }}>
                <Typography variant="body2" fontWeight={700}>{edu.degree}</Typography>
                <Typography variant="body2" color="text.secondary">{edu.school}</Typography>
                {(edu.startYear || edu.endYear) && (
                  <Typography variant="caption" color="text.disabled">{edu.startYear} – {edu.endYear}</Typography>
                )}
              </Box>
            ))}
          </Stack>
        </Paper>
      )}

      {/* Skills */}
      {user.skills?.length > 0 && (
        <Paper sx={{ p: 3, mb: 2, borderRadius: 3 }}>
          <Typography
            variant="subtitle2"
            fontWeight={700}
            sx={{ textTransform: 'uppercase', letterSpacing: 1 }}
            mb={2}
            color="text.secondary"
          >
            Skills
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {user.skills.map(sk => (
              <Chip key={sk} label={sk} size="small" sx={{ background: '#EEEDFE', border: '0.5px solid #AFA9EC', color: '#3C3489' }} />
            ))}
          </Box>
        </Paper>
      )}

      {/* Resume */}
      {resumeUrl && (
        <Paper sx={{ p: 3, mb: 2, borderRadius: 3 }}>
          <Typography
            variant="subtitle2"
            fontWeight={700}
            sx={{ textTransform: 'uppercase', letterSpacing: 1 }}
            mb={2}
            color="text.secondary"
          >
            Resume
          </Typography>
          <Button
            variant="outlined"
            startIcon={<PictureAsPdfIcon />}
            href={resumeUrl}
            target="_blank"
            rel="noreferrer"
          >
            View Resume
          </Button>
        </Paper>
      )}

      {/* Test Stats */}
      <Paper sx={{ p: 3, mb: 2, borderRadius: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <EmojiEventsIcon fontSize="small" color="primary" />
          <Typography
            variant="subtitle2"
            fontWeight={700}
            sx={{ textTransform: 'uppercase', letterSpacing: 1 }}
            color="text.secondary"
          >
            Test Stats
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Paper variant="outlined" sx={{ flex: 1, p: 2, textAlign: 'center', borderRadius: 2 }}>
            <Typography variant="h4" fontWeight={700} color="primary">{results.length}</Typography>
            <Typography variant="caption" color="text.secondary">Tests Taken</Typography>
          </Paper>
          <Paper variant="outlined" sx={{ flex: 1, p: 2, textAlign: 'center', borderRadius: 2 }}>
            <Typography variant="h4" fontWeight={700} color="primary">{avgScore}</Typography>
            <Typography variant="caption" color="text.secondary">Avg Score</Typography>
          </Paper>
        </Box>
      </Paper>

      {/* Recent Results */}
      {results.length > 0 && (
        <Paper sx={{ borderRadius: 3, overflow: 'hidden' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, p: 2, pb: 1 }}>
            <AssignmentIcon fontSize="small" color="primary" />
            <Typography
              variant="subtitle2"
              fontWeight={700}
              sx={{ textTransform: 'uppercase', letterSpacing: 1 }}
              color="text.secondary"
            >
              Recent Results
            </Typography>
          </Box>
          <Divider />
          <Table size="small">
            <TableHead sx={{ background: '#f0f4ff' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>Exam</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Score</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Total</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Date</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {results.map(r => (
                <TableRow key={r._id} hover>
                  <TableCell>{r.examName || '—'}</TableCell>
                  <TableCell>{r.score}</TableCell>
                  <TableCell>{r.totalQuestions || '—'}</TableCell>
                <TableCell>{r.takenAt? new Date(r.takenAt).toLocaleDateString('en-IN'): 'No Date'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      )}

    </Box>
  )
}