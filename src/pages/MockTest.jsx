import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

import {
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  RadioGroup,
  FormControlLabel,
  Radio,
  Box,
  LinearProgress
} from '@mui/material'

const API_URL = 'http://localhost:5000/api'

function MockTest() {

  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState({})
  const [started, setStarted] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(600)

  const { examName } = useParams()
  const navigate = useNavigate()

  const token = localStorage.getItem('token')

  const examMap = {
    "ssc-cgl": "SSC CGL",
    "upsc-cse": "UPSC CSE",
    "ibps-po": "IBPS PO",
    "rrb-ntpc": "RRB NTPC",
    "neet": "NEET",
    "jee-main": "JEE Main",
    "gate": "GATE",
    "cat": "CAT"
  }

  const realExam = examMap[examName]

  const answeredCount = Object.keys(answers).length

  const progressPercent = questions.length > 0
    ? Math.round((answeredCount / questions.length) * 100)
    : 0

  const shuffle = (arr) => {
    const a = [...arr]

    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[a[i], a[j]] = [a[j], a[i]]
    }

    return a
  }

  const fetchQuestions = async () => {
    try {

      const res = await axios.get(
        `${API_URL}/questions?exam=${realExam}`
      )

      const shuffled = shuffle(res.data)
       setQuestions(shuffled.slice(0, 20))

    } catch (err) {
      console.log(err)
    }
  }

  const startTest = async () => {
    await fetchQuestions()
    setStarted(true)
  }

  useEffect(() => {

    let timer

    if (started && !submitted) {

      timer = setInterval(() => {

        setTimeLeft(prev => {

          if (prev <= 1) {
            clearInterval(timer)
            handleSubmit()
            return 0
          }

          return prev - 1
        })

      }, 1000)
    }

    return () => clearInterval(timer)

  }, [started, submitted])

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60)
    const s = sec % 60

    return `${m}:${s < 10 ? '0' : ''}${s}`
  }

  const handleSelect = (id, value) => {

    setAnswers(prev => ({
      ...prev,
      [id]: Number(value)
    }))
  }

  const handleSubmit = async () => {

    let correct = 0

    questions.forEach(q => {
      if (answers[q._id] === q.correct) {
        correct++
      }
    })

    setScore(correct)
    setSubmitted(true)

    try {

      const response = await axios.post(
        `${API_URL}/results`,
        {
          examName: realExam,
          score: correct,
          totalQuestions: questions.length
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      console.log(response.data)

    } catch (err) {
      console.log(err.response?.data || err.message)
    }
  }

  if (!started) {
    return (
      <Container sx={{ mt: 6, textAlign: 'center' }}>

        <Typography
          variant="h4"
          sx={{ fontWeight: 'bold' }}
        >
          📝 {realExam} Mock Test
        </Typography>

        <Typography sx={{ mt: 2 }}>
          10 minutes test • MCQ format
        </Typography>

        <Button
          variant="contained"
          sx={{ mt: 3 }}
          onClick={startTest}
        >
          Start Test 🚀
        </Button>

      </Container>
    )
  }

  if (submitted) {
    return (
      <Container sx={{ mt: 6, mb: 6 }}>

        <Box sx={{
          textAlign: 'center',
          mb: 4,
          p: 3,
          borderRadius: 3,
          background:
            score / questions.length >= 0.6
              ? '#e8f5e9'
              : '#fdecea'
        }}>

          <Typography variant="h4" fontWeight={700}>
            📊 Result
          </Typography>

          <Typography sx={{ mt: 1, fontSize: 22 }}>
            Score: <b>{score}</b> / {questions.length}
          </Typography>

          <Typography sx={{ mt: 1 }}>
            {score / questions.length >= 0.6
              ? ' Good Job!'
              : ' Need More Practice!'}
          </Typography>

        </Box>

        <Typography
          variant="h5"
          fontWeight={700}
          mb={2}
        >
          📝 Answer Review
        </Typography>

        {questions.map((q, i) => {

          const userAnswer = answers[q._id]
          const isCorrect = userAnswer === q.correct

          return (

            <Card
              key={q._id}
              sx={{
                mt: 2,
                borderRadius: 3,
                boxShadow: 2,
                borderLeft: `5px solid ${
                  isCorrect ? '#4caf50' : '#f44336'
                }`
              }}
            >

              <CardContent>

                <Typography fontWeight={700} mb={1}>
                  Q{i + 1}. {q.question}
                </Typography>

                {q.options.map((opt, index) => {

                  const isUserChoice = userAnswer === index
                  const isCorrectAnswer = q.correct === index

                  return (

                    <Box
                      key={index}
                      sx={{
                        mt: 1,
                        p: 1.2,
                        borderRadius: 2,

                        background:
                          isCorrectAnswer
                            ? '#e8f5e9'
                            : isUserChoice
                            ? '#fdecea'
                            : 'transparent',

                        border:
                          isCorrectAnswer
                            ? '1px solid #4caf50'
                            : isUserChoice
                            ? '1px solid #f44336'
                            : '1px solid #e0e0e0'
                      }}
                    >

                      {isCorrectAnswer && '✅ '}
                      {isUserChoice && !isCorrectAnswer && '❌ '}

                      {String.fromCharCode(65 + index)}. {opt}

                    </Box>
                  )
                })}

              </CardContent>

            </Card>
          )
        })}

        <Box sx={{
          display: 'flex',
          justifyContent: 'center',
          gap: 2,
          mt: 4
        }}>

          <Button
            variant="contained"
            color="primary"
            onClick={() => navigate('/results')}
          >
            📊 View Results
          </Button>

          <Button
            variant="contained"
            color="success"
            onClick={() => window.location.reload()}
          >
            🔄 Retake Test
          </Button>

        </Box>

      </Container>
    )
  }

  return (

    <Container sx={{ mt: 3, mb: 5 }}>

      <Box sx={{
        position: 'sticky',
        top: 0,
        zIndex: 10,
        p: 2,
        mb: 2,
        textAlign: 'center',
        background: timeLeft < 60 ? '#ffebee' : '#e3f2fd',
        color: timeLeft < 60 ? 'red' : 'black',
        fontWeight: 'bold',
        borderRadius: 2,
        boxShadow: 2
      }}>
        ⏱️ Time Left: {formatTime(timeLeft)}
      </Box>

      <Box sx={{ mb: 3 }}>

        <Box sx={{
          display: 'flex',
          justifyContent: 'space-between',
          mb: 0.5
        }}>
          <Typography
            variant="body2"
            fontWeight={600}
            color="text.secondary"
          >
            Progress
          </Typography>

          <Typography
            variant="body2"
            fontWeight={700}
            color={
              progressPercent === 100
                ? 'success.main'
                : 'primary.main'
            }
          >
            {answeredCount} / {questions.length} answered ({progressPercent}%)
          </Typography>
        </Box>

        <LinearProgress
          variant="determinate"
          value={progressPercent}
          sx={{
            height: 10,
            borderRadius: 5,
            backgroundColor: '#e0e0e0',

            '& .MuiLinearProgress-bar': {
              borderRadius: 5,
              backgroundColor:
                progressPercent === 100
                  ? '#4caf50'
                  : '#1976d2'
            }
          }}
        />

      </Box>

      <Typography
        variant="h4"
        sx={{
          fontWeight: 'bold',
          mb: 2
        }}
      >
        ✍️ {realExam} Test
      </Typography>

      {questions.map((q, i) => (

        <Card
          key={q._id}
          sx={{
            mt: 2,
            borderRadius: 3,
            boxShadow: 3
          }}
        >

          <CardContent>

            <Typography sx={{ fontWeight: 'bold' }}>
              Q{i + 1}. {q.question}
            </Typography>

            <RadioGroup
              value={answers[q._id] ?? ''}
              onChange={(e) =>
                handleSelect(q._id, e.target.value)
              }
            >

              {q.options.map((opt, index) => (

                <FormControlLabel
                  key={index}
                  value={index}
                  control={<Radio />}
                  label={opt}
                />

              ))}

            </RadioGroup>

          </CardContent>

        </Card>

      ))}

      <Box sx={{ textAlign: 'center', mt: 4 }}>

        <Button
          variant="contained"
          size="large"
          color="success"
          onClick={handleSubmit}
        >
          Submit Test
        </Button>

      </Box>

    </Container>
  )
}

export default MockTest