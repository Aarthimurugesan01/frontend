import { useEffect, useState, useCallback } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import {
  Container, Typography, Card, Button, TextField, MenuItem,
  Select, InputLabel, FormControl, Box, Alert, Stack, Chip,
  Divider, Avatar, IconButton, Tooltip, Collapse, CircularProgress, Badge
} from '@mui/material'
import {
  ThumbUp, ThumbDown, ThumbUpOutlined, ThumbDownOutlined,
  Comment, Send, DeleteOutlined, PictureAsPdf, Download
} from '@mui/icons-material'

const API_URL = 'http://localhost:5000/api'
const BASE_URL = 'http://localhost:5000'

function parseJwt(token) {
  try {
    return JSON.parse(atob(token.split('.')[1]))
  } catch {
    return null
  }
}

function MaterialCard({ material, currentUser, onDelete, onReaction, onCommentSubmit }) {
  const [showComments, setShowComments] = useState(false)
  const [commentText, setCommentText] = useState('')
  const [commentLoading, setCommentLoading] = useState(false)
  const [commentMsg, setCommentMsg] = useState('')

  const pdfLink = material.pdfUrl ? `${BASE_URL}${material.pdfUrl}` : null
  const isOwner = currentUser && material.user?._id === currentUser.id
  const isAdmin = currentUser?.role === 'admin'
  const canDelete = isOwner || isAdmin
  const userLiked = currentUser && material.likes?.includes(currentUser.id)
  const userDisliked = currentUser && material.dislikes?.includes(currentUser.id)
  const approvedComments = (material.comments || []).filter(c => c.status === 'approved')

  const handleComment = async () => {
    if (!commentText.trim()) return
    setCommentLoading(true)
    setCommentMsg('')
    try {
      await onCommentSubmit(material._id, commentText)
      setCommentText('')
      setCommentMsg('Comment sent for admin approval')
    } catch {
      setCommentMsg(' Failed to send comment')
    } finally {
      setCommentLoading(false)
    }
  }

  return (
    <Card sx={{ mb: 3, borderRadius: 4, border: '1px solid #e0e0e0', overflow: 'hidden' }}>
      <Box sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6" fontWeight={700}>{material.title}</Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
              <Chip label={material.subject} color="primary" size="small" />
              {material.examType && <Chip label={material.examType} color="secondary" size="small" />}
            </Stack>
          </Box>
          {canDelete && (
            <Tooltip title={isAdmin && !isOwner ? 'Delete (Admin)' : 'Delete'}>
              <IconButton color="error" onClick={() => onDelete(material._id)}>
                <DeleteOutlined />
              </IconButton>
            </Tooltip>
          )}
        </Box>
        <Typography sx={{ mt: 2, lineHeight: 1.8 }}>{material.content}</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Uploaded by: <strong>{material.user?.name || 'Unknown'}</strong>
        </Typography>
      </Box>

      {pdfLink && (
        <Box sx={{ px: 3, pb: 2, display: 'flex', gap: 1 }}>
          <Button variant="contained" startIcon={<PictureAsPdf />} href={pdfLink} target="_blank">View PDF</Button>
          <Button variant="outlined" startIcon={<Download />} href={pdfLink} download>Download</Button>
        </Box>
      )}

      <Divider />

      <Box sx={{ px: 2, py: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
        <IconButton color={userLiked ? 'primary' : 'default'} onClick={() => currentUser && onReaction(material._id, 'like')}>
          {userLiked ? <ThumbUp /> : <ThumbUpOutlined />}
        </IconButton>
        <Typography>{material.likes?.length || 0}</Typography>

        <IconButton color={userDisliked ? 'error' : 'default'} onClick={() => currentUser && onReaction(material._id, 'dislike')}>
          {userDisliked ? <ThumbDown /> : <ThumbDownOutlined />}
        </IconButton>
        <Typography>{material.dislikes?.length || 0}</Typography>

        <Box sx={{ flex: 1 }} />
        <Badge badgeContent={approvedComments.length} color="primary">
          <IconButton onClick={() => setShowComments(!showComments)}><Comment /></IconButton>
        </Badge>
      </Box>

      <Collapse in={showComments}>
        <Divider />
        <Box sx={{ p: 2, background: '#fafafa' }}>
          {approvedComments.length === 0 ? (
            <Typography color="text.secondary" sx={{ mb: 2 }}>No comments yet</Typography>
          ) : (
            <Stack spacing={2} sx={{ mb: 2 }}>
              {approvedComments.map(c => (
                <Box key={c._id} sx={{ display: 'flex', gap: 1.5, p: 1.5, borderRadius: 2, background: '#fff', border: '1px solid #e0e0e0' }}>
                  <Avatar>{(c.user?.name || 'U')[0]}</Avatar>
                  <Box>
                    <Typography variant="body2" fontWeight={700}>{c.user?.name}</Typography>
                    <Typography variant="body2">{c.text}</Typography>
                  </Box>
                </Box>
              ))}
            </Stack>
          )}

          {currentUser ? (
            <>
              {commentMsg && (
                <Alert severity={commentMsg.startsWith('✅') ? 'success' : 'error'} sx={{ mb: 2 }}>
                  {commentMsg}
                </Alert>
              )}
              <Box sx={{ display: 'flex', gap: 1 }}>
                <TextField fullWidth size="small" placeholder="Write comment..." value={commentText} onChange={e => setCommentText(e.target.value)} />
                <IconButton color="primary" onClick={handleComment} disabled={commentLoading}>
                  {commentLoading ? <CircularProgress size={20} /> : <Send />}
                </IconButton>
              </Box>
              <Typography variant="caption" color="text.secondary">Comments require admin approval</Typography>
            </>
          ) : (
            <Typography color="text.secondary">Login to comment</Typography>
          )}
        </Box>
      </Collapse>
    </Card>
  )
}

function StudyMaterials() {
  const { examName } = useParams()
  const [materials, setMaterials] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ title: '', subject: '', content: '', examType: '' })
  const [file, setFile] = useState(null)
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)
  const [showForm, setShowForm] = useState(false)

  const token = localStorage.getItem('token')
  const currentUser = token ? parseJwt(token) : null

  const fetchMaterials = useCallback(async () => {
    try {
      setLoading(true)
      const res = await axios.get(`${API_URL}/materials`)
      let data = res.data || []
      if (examName) {
        data = data.filter(m => (m.examType || '').toLowerCase().includes(examName.toLowerCase()))
      }
      setMaterials(data)
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }, [examName])

  useEffect(() => { fetchMaterials() }, [fetchMaterials])

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async () => {
    try {
      const formData = new FormData()
      Object.entries(form).forEach(([k, v]) => formData.append(k, v))
      if (file) formData.append('pdf', file)
      await axios.post(`${API_URL}/materials`, formData, {
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' }
      })
      setMessage('Material added successfully')
      setIsError(false)
      setForm({ title: '', subject: '', content: '', examType: '' })
      setFile(null)
      setShowForm(false)
      fetchMaterials()
    } catch {
      setMessage('Failed to add material')
      setIsError(true)
    }
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/materials/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      setMaterials(prev => prev.filter(m => m._id !== id))
      setMessage('Deleted successfully')
      setIsError(false)
    } catch {
      setMessage('Delete failed')
      setIsError(true)
    }
  }

  const handleReaction = async (id, type) => {
    try {
      await axios.post(`${API_URL}/materials/${id}/${type}`, {}, { headers: { Authorization: `Bearer ${token}` } })
      fetchMaterials()
    } catch (err) {
      console.log(err)
    }
  }

  const handleCommentSubmit = async (materialId, text) => {
    await axios.post(`${API_URL}/materials/${materialId}/comment`, { text }, { headers: { Authorization: `Bearer ${token}` } })
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 6 }}>
      <Typography variant="h4" align="center" fontWeight={800} gutterBottom>📖 Study Materials</Typography>

      {message && <Alert severity={isError ? 'error' : 'success'} sx={{ mb: 2 }} onClose={() => setMessage('')}>{message}</Alert>}

      {token && (
        <Button variant="contained" color="success" sx={{ mb: 2 }} onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add Material'}
        </Button>
      )}

      <Collapse in={showForm}>
        <Card sx={{ p: 3, mb: 3, borderRadius: 4 }}>
          <Stack spacing={2}>
            <TextField label="Title" name="title" value={form.title} onChange={handleChange} fullWidth />
            <TextField label="Subject" name="subject" value={form.subject} onChange={handleChange} fullWidth />
            <FormControl fullWidth>
              <InputLabel>Exam Type</InputLabel>
              <Select name="examType" value={form.examType} label="Exam Type" onChange={handleChange}>
                <MenuItem value="UPSC">UPSC</MenuItem>
                <MenuItem value="SSC CGL">SSC CGL</MenuItem>
                <MenuItem value="NEET">NEET</MenuItem>
                <MenuItem value="JEE Main">JEE Main</MenuItem>
                <MenuItem value="General">General</MenuItem>
              </Select>
            </FormControl>
            <TextField label="Content" name="content" value={form.content} onChange={handleChange} multiline rows={4} fullWidth />
            <input type="file" accept="application/pdf" onChange={e => setFile(e.target.files[0])} />
            <Button variant="contained" onClick={handleSubmit}>Save Material</Button>
          </Stack>
        </Card>
      </Collapse>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}><CircularProgress /></Box>
      ) : materials.length === 0 ? (
        <Typography align="center">No materials found</Typography>
      ) : (
        materials.map(material => (  
          <MaterialCard
            key={material._id}
            material={material}
            currentUser={currentUser}
            onDelete={handleDelete}
            onReaction={handleReaction}
            onCommentSubmit={handleCommentSubmit}
          />
        ))
      )}
    </Container>
  )
}

export default StudyMaterials
