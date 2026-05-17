import { useEffect, useState } from 'react'
import axios from 'axios'
import {
  Container, Typography, Card, Box, Button,
  Stack, Chip, Alert, CircularProgress, Divider, Avatar
} from '@mui/material'
import { Check as CheckIcon, Close as CloseIcon, DeleteOutlineOutlined as DeleteOutlineIcon } from '@mui/icons-material'

const API_URL = 'http://localhost:5000/api'

function AdminComments() {
  const [pending, setPending] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)

  const token = localStorage.getItem('token')

  const fetchPending = async () => {
    try {
      setLoading(true)
      const res = await axios.get(`${API_URL}/materials/admin/pending-comments`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setPending(res.data)
    } catch (err) {
      setMessage('Failed to load pending comments')
      setIsError(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPending()
  }, [])

  const handleAction = async (materialId, commentId, status) => {
    try {
      await axios.patch(
        `${API_URL}/materials/${materialId}/comment/${commentId}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setPending(prev => prev.filter(c => c.commentId !== commentId))
      setMessage(`Comment ${status} successfully`)
      setIsError(false)
    } catch {
      setMessage('Action failed')
      setIsError(true)
    }
  }

  const handleDelete = async (materialId, commentId) => {
    try {
      await axios.delete(
        `${API_URL}/materials/${materialId}/comment/${commentId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setPending(prev => prev.filter(c => c.commentId !== commentId))
      setMessage('Comment deleted')
      setIsError(false)
    } catch {
      setMessage('Delete failed')
      setIsError(true)
    }
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 6 }}>
      <Typography variant="h4" fontWeight={800} gutterBottom align="center">
        🛡️ Admin — Pending Comments
      </Typography>

      {message && (
        <Alert severity={isError ? 'error' : 'success'} sx={{ mb: 2 }} onClose={() => setMessage('')}>
          {message}
        </Alert>
      )}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
          <CircularProgress />
        </Box>
      ) : pending.length === 0 ? (
        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Typography color="text.secondary">✅ No pending comments. All clear!</Typography>
        </Box>
      ) : (
        <Stack spacing={2}>
          {pending.map(c => (
            <Card key={c.commentId} elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, p: 2.5 }}>
              <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start', mb: 1.5 }}>
                <Avatar sx={{ width: 32, height: 32, fontSize: '0.8rem', bgcolor: 'warning.main' }}>
                  {(c.user?.name || 'U')[0].toUpperCase()}
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="subtitle2" fontWeight={700}>{c.user?.name || 'Unknown User'}</Typography>
                    <Chip label="Pending" size="small" color="warning" variant="outlined" />
                  </Box>
                  <Typography variant="caption" color="text.secondary">
                    On: <strong>{c.materialTitle}</strong>
                  </Typography>
                </Box>
              </Box>

              <Typography variant="body2" sx={{ bgcolor: 'background.default', p: 1.5, borderRadius: 2, border: '1px solid', borderColor: 'divider', mb: 2 }}>
                {c.text}
              </Typography>

              <Divider sx={{ mb: 1.5 }} />

              <Stack direction="row" spacing={1}>
                <Button size="small" variant="contained" color="success" startIcon={<CheckIcon />} onClick={() => handleAction(c.materialId, c.commentId, 'approved')}>
                  Approve
                </Button>
                <Button size="small" variant="outlined" color="error" startIcon={<CloseIcon />} onClick={() => handleAction(c.materialId, c.commentId, 'rejected')}>
                  Reject
                </Button>
                <Button size="small" variant="text" color="error" startIcon={<DeleteOutlineIcon />} onClick={() => handleDelete(c.materialId, c.commentId)}>
                  Delete
                </Button>
              </Stack>
            </Card>
          ))}
        </Stack>
      )}
    </Container>
  )
}

export default AdminComments
