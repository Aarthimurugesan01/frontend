import { useNavigate } from 'react-router-dom'

function ExamsList() {
  const navigate = useNavigate() 

  const exams = [{
      id: 1,
      name: 'SSC CGL',
      fullName: 'Staff Selection Commission Combined Graduate Level',
      eligibility: 'Any Graduate',
      vacancies: '5000+',
      level: 'National',
      subjects: ['English', 'Quantitative Aptitude', 'General Awareness', 'Reasoning'],
      description: 'One of the most popular exams for government jobs in India.'
    },
    {
      id: 2,
      name: 'UPSC CSE',
      fullName: 'Union Public Service Commission Civil Services Exam',
      eligibility: 'Any Graduate (Min 21 years)',
      vacancies: '800+',
      level: 'National',
      subjects: ['General Studies', 'CSAT', 'Optional Subject', 'Essay'],
      description: 'The most prestigious exam in India for IAS, IPS, and IFS officers.'
    },
    {
      id: 3,
      name: 'IBPS PO',
      fullName: 'Institute of Banking Personnel Selection Probationary Officer',
      eligibility: 'Any Graduate (Age 20-30)',
      vacancies: '3500+',
      level: 'National',
      subjects: ['English', 'Quantitative Aptitude', 'Reasoning', 'General Awareness', 'Computer'],
      description: 'For recruitment as Probationary Officers in public sector banks.'
    },
    {
      id: 4,
      name: 'RRB NTPC',
      fullName: 'Railway Recruitment Board Non-Technical Popular Categories',
      eligibility: '12th Pass or Graduate',
      vacancies: '35000+',
      level: 'National',
      subjects: ['Mathematics', 'General Awareness', 'General Intelligence & Reasoning'],
      description: 'For various railway jobs under Indian Railways.'
    },
    {
      id: 5,
      name: 'NEET',
      fullName: 'National Eligibility cum Entrance Test (Undergraduate)',
      eligibility: '12th with PCB (Age 17+)',
      vacancies: 'Based on seats',
      level: 'National',
      subjects: ['Physics', 'Chemistry', 'Biology'],
      description: 'Entrance exam for MBBS and BDS admissions in India.'
    },
    {
      id: 6,
      name: 'JEE Main',
      fullName: 'Joint Entrance Examination Main',
      eligibility: '12th with PCM',
      vacancies: 'Based on seats',
      level: 'National',
      subjects: ['Physics', 'Chemistry', 'Mathematics'],
      description: 'Entrance exam for NITs, IIITs, and CFTIs engineering admissions.'
    },
    {
      id: 7,
      name: 'GATE',
      fullName: 'Graduate Aptitude Test in Engineering',
      eligibility: 'Engineering Graduate',
      vacancies: 'PSU Jobs + M.Tech Admissions',
      level: 'National',
      subjects: ['Engineering Mathematics', 'Aptitude', 'Core Subject'],
      description: 'For M.Tech admissions and PSU recruitment for engineers.'
    },
    {
      id: 8,
      name: 'CAT',
      fullName: 'Common Admission Test',
      eligibility: 'Any Graduate (Min 50%)',
      vacancies: 'IIM Seats',
      level: 'National',
      subjects: ['VARC', 'DILR', 'Quantitative Aptitude'],
      description: 'Gateway to IIMs and other top MBA colleges in India.'
    }
  ]


  const handleExamClick = (exam) => {
  const routeName = exam.name.replace(/\s+/g, '-').toLowerCase()
  navigate(`/mock/${routeName}`)
}

  return ( 
    <div className="page">
      <h1 className="page-title">📋 Competitive Exams</h1>

      <p style={{ marginBottom: '20px', color: '#555' }}>
        Click an exam to start mock test
      </p>

      {exams.map((exam) => (
        <div
          key={exam.id}
          className="card"
          style={{ cursor: 'pointer' }}   
          onClick={() => handleExamClick(exam)} 
        >
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <h3>{exam.name}</h3>
            <span className="badge">{exam.level}</span>
          </div>

          <p style={{ color: '#888', fontSize: '13px' }}>
            {exam.fullName}
          </p>

          <p>{exam.description}</p>

          <div style={{ fontSize: '14px' }}>
            👤 {exam.eligibility} | 📌 {exam.vacancies}
          </div>

          <div style={{ marginTop: '10px' }}>
            {exam.subjects.map((sub, i) => (
              <span key={i} className="badge">{sub}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default ExamsList