import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="page home-page">

   
      <div className="hero">
        <div className="hero-content">
          <h1>🎓 Crack Competitive Exams Easily</h1>
          <p>
            Smart learning with mock tests, study materials & progress tracking
          </p>
          <br />

          <div className="hero-buttons">
            <Link to="/register" className="btn-white">
              Get Started Free
            </Link>
            <Link to="/exams" className="btn-outline-white">
              Explore Exams
            </Link>
          </div>
        </div>
      </div>

  
      <h2 className="section-title">What We Offer</h2>

      <div className="features-grid">

        <div className="feature-card">
          <div className="icon">📋</div>
          <h3>All Exams</h3>
          <p>SSC, UPSC, Banking, Medical & Engineering exams list</p>
        </div>

        <div className="feature-card">
          <div className="icon">📖</div>
          <h3>Study Materials</h3>
          <p>Organized notes and important topics for preparation</p>
        </div>

        <div className="feature-card">
          <div className="icon">✍️</div>
          <h3>Mock Tests</h3>
          <p>Practice tests with real exam pattern</p>
        </div>

        <div className="feature-card">
          <div className="icon">📊</div>
          <h3>Progress Tracking</h3>
          <p>Track your performance and improvement</p>
        </div>

      </div>

   
      <div className="cta-card">
        <h3>Ready to start your journey?</h3>
        <p>Join thousands of students preparing smarter</p>

        <Link to="/register" className="btn-primary">
          Start Now
        </Link>
      </div>

    </div>
  )
}

export default Home