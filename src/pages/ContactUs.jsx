
import { useState } from 'react'

function ContactUs() {
  
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

 const handleSubmit = (e) => {
  e.preventDefault()

  const token = localStorage.getItem('token')

  if (!token) {
    alert('Please login to send message')
    return
  }

  setSubmitted(true)
}

  if (submitted) {
    return (
      <div className="page text-center">
        <div className="card" style={{ padding: '40px' }}>
          <div style={{ fontSize: '60px' }}>✅</div>
          <h2 style={{ color: '#34a853', marginTop: '10px' }}>Message Sent!</h2>
          <p style={{ marginTop: '8px' }}>Thank you for contacting us. We'll reply within 24 hours.</p>
          <button
            className="btn btn-primary"
            style={{ marginTop: '16px', width: 'auto' }}
            onClick={() => setSubmitted(false)}
          >
            Send Another Message
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <h1 className="page-title">📬 Contact Us</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>

   
        <div>
          <div className="card">
            <h3>Get In Touch</h3>
            <p style={{ marginTop: '8px', lineHeight: '1.8' }}>
              Have a question or suggestion? We'd love to hear from you!
            </p>
          </div>

          <div className="card">
            <h3>📧 Email</h3>
            <p>support@examprep.com</p>
          </div>

          <div className="card">
            <h3>📱 Phone</h3>
            <p>+91 98765 43210</p>
          </div>

          <div className="card">
            <h3>🕐 Support Hours</h3>
            <p>Monday - Saturday</p>
            <p>9:00 AM - 6:00 PM IST</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="card">
          <h3>Send a Message</h3>
          <form onSubmit={handleSubmit} style={{ marginTop: '16px' }}>

            <div className="form-group">
              <label>Your Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Subject</label>
              <input
                type="text"
                name="subject"
                placeholder="What is this about?"
                value={form.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Message</label>
              <textarea
                name="message"
                placeholder="Write your message here..."
                value={form.message}
                onChange={handleChange}
                required
                style={{ height: '120px' }}
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Send Message 📨
            </button>

          </form>
        </div>

      </div>
    </div>
  )
}

export default ContactUs
