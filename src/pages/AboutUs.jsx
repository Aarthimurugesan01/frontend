
function AboutUs() {
  return (
    <div className="page">
      <h1 className="page-title">ℹ️ About Us</h1>

    
      <div className="card">
        <h3>Who We Are</h3>
        <p>
          ExamPrep is a free online platform built to help students across India prepare
          for competitive exams like SSC, UPSC, IBPS, RRB, NEET, JEE, GATE, and CAT.
        </p>
        <p style={{ marginTop: '10px' }}>
          Our mission is simple: make quality exam preparation accessible to every student,
          regardless of their background or resources.
        </p>
      </div>

      <div className="card">
        <h3>What We Offer</h3>
        <ul style={{ paddingLeft: '20px', lineHeight: '2' }}>
          <li>📋 Complete list of major competitive exams</li>
          <li>📖 Study notes and materials for all subjects</li>
          <li>✍️ Mock tests with MCQ questions</li>
          <li>📊 Track your performance and results</li>
          <li>🆓 100% Free to use</li>
        </ul>
      </div>

  
      <div className="features-grid">
        <div className="feature-card">
          <div className="icon">🎓</div>
          <h3>10,000+</h3>
          <p>Students Enrolled</p>
        </div>
        <div className="feature-card">
          <div className="icon">📋</div>
          <h3>50+</h3>
          <p>Study Materials</p>
        </div>
        <div className="feature-card">
          <div className="icon">✍️</div>
          <h3>100+</h3>
          <p>Mock Test Questions</p>
        </div>
        <div className="feature-card">
          <div className="icon">🏆</div>
          <h3>8</h3>
          <p>Exams Covered</p>
        </div>
      </div>


      <div className="card">
        <h3>Our Team</h3>
        <p>
          We are a small team of passionate developers and educators who believe in
          the power of free education. This project was built using React, Node.js,
          Express, and MongoDB — modern web technologies that power many real-world apps.
        </p>
      </div>

    </div>
  )
}

export default AboutUs
