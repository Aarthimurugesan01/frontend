import { useState } from 'react'
import axios from 'axios'

const token = () => localStorage.getItem('token')

const EXAMS = ['NEET', 'UPSC', 'SSC CGL', 'JEE Main', 'IBPS PO', 'CAT', 'GATE']

const initialForm = {
  exam: '',
  question: '',
  option0: '',
  option1: '',
  option2: '',
  option3: '',
  correct: ''
}

const initialErrors = {
  exam: '',
  question: '',
  option0: '',
  option1: '',
  option2: '',
  option3: '',
  correct: ''
}

const optionLabels = ['A', 'B', 'C', 'D']

export default function AddQuestion() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState(initialErrors)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)

  const validate = () => {
    const newErrors = { ...initialErrors }
    let valid = true
    if (!form.exam) { newErrors.exam = 'Please select an exam'; valid = false }
    if (!form.question.trim()) { newErrors.question = 'Question is required'; valid = false }
    if (!form.option0.trim()) { newErrors.option0 = 'Option A is required'; valid = false }
    if (!form.option1.trim()) { newErrors.option1 = 'Option B is required'; valid = false }
    if (!form.option2.trim()) { newErrors.option2 = 'Option C is required'; valid = false }
    if (!form.option3.trim()) { newErrors.option3 = 'Option D is required'; valid = false }
    if (form.correct === '') { newErrors.correct = 'Select the correct answer'; valid = false }
    setErrors(newErrors)
    return valid
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      await axios.post(
        'http://localhost:5000/api/admin/questions',
        {
          exam: form.exam,
          question: form.question,
          options: [form.option0, form.option1, form.option2, form.option3],
          correct: Number(form.correct)
        },
        { headers: { Authorization: `Bearer ${token()}` } }
      )
      setIsError(false)
      setMessage('Question added successfully!')
      setForm(initialForm)
    } catch (err) {
      setIsError(true)
      setMessage(err.response?.data?.message || 'Failed to add question')
    } finally {
      setLoading(false)
      setTimeout(() => setMessage(''), 4000)
    }
  }

  return (
    <div className="page">

      <h2 className="page-title">Add Question</h2>

      {message && (
        <div className={`alert ${isError ? 'alert-error' : 'alert-success'}`}>
          {message}
        </div>
      )}

      <div className="card">

        <div className="form-group">
          <label>Select Exam *</label>
          <select name="exam" value={form.exam} onChange={handleChange}>
            <option value="">-- Select Exam --</option>
            {EXAMS.map(e => <option key={e} value={e}>{e}</option>)}
          </select>
          {errors.exam && <small style={{ color: '#c62828' }}>{errors.exam}</small>}
        </div>

        <div className="form-group">
          <label>Question Text *</label>
          <textarea
            name="question"
            value={form.question}
            onChange={handleChange}
            maxLength={500}
            placeholder="Enter your question here..."
          />
          <small style={{ color: '#888', float: 'right' }}>{form.question.length}/500</small>
          {errors.question && <small style={{ color: '#c62828', display: 'block' }}>{errors.question}</small>}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
          {[0, 1, 2, 3].map(num => (
            <div className="form-group" key={num} style={{ margin: 0 }}>
              <label>Option {optionLabels[num]} *</label>
              <input
                type="text"
                name={`option${num}`}
                value={form[`option${num}`]}
                onChange={handleChange}
                placeholder={`Option ${optionLabels[num]}`}
              />
              {errors[`option${num}`] && <small style={{ color: '#c62828' }}>{errors[`option${num}`]}</small>}
            </div>
          ))}
        </div>

        <div className="form-group">
          <label>Correct Answer *</label>
          <div style={{ display: 'flex', gap: '20px', padding: '10px 0' }}>
            {[0, 1, 2, 3].map(num => (
              <label key={num} style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', fontWeight: 'normal' }}>
                <input
                  type="radio"
                  name="correct"
                  value={String(num)}
                  checked={form.correct === String(num)}
                  onChange={handleChange}
                />
                Option {optionLabels[num]}
              </label>
            ))}
          </div>
          {errors.correct && <small style={{ color: '#c62828' }}>{errors.correct}</small>}
        </div>

        <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
          <button className="btn btn-primary" style={{ width: 'auto', padding: '10px 24px' }}
            onClick={handleSubmit} disabled={loading}>
            {loading ? 'Submitting...' : 'Add Question'}
          </button>
          <button className="btn" style={{ background: '#f0f4f8', color: '#333', padding: '10px 24px' }}
            onClick={() => { setForm(initialForm); setErrors(initialErrors) }}>
            Clear
          </button>
        </div>

      </div>

    </div>
  )
}