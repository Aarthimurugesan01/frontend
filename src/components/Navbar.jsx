import { useState, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'

export default function Navbar() {

  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const token = localStorage.getItem('token')
  const userName = localStorage.getItem('userName')
  const role = localStorage.getItem('role')
  const profileComplete = localStorage.getItem('profileComplete') === 'true'  
  const closeMenu = () => setOpen(false)

  const logout = () => {
    localStorage.clear()
    navigate('/login')
  }

  const studentLinks = useMemo(() => (
    <>
      <li><Link onClick={closeMenu} to="/dashboard">Dashboard</Link></li>
      <li><Link onClick={closeMenu} to="/exams">Mock Tests</Link></li>
      <li><Link onClick={closeMenu} to="/results">Results</Link></li>
      <li><Link onClick={closeMenu} to="/materials">Materials</Link></li>
      <li><Link onClick={closeMenu} to="/profile">My Profile</Link></li>  
    </>
  ), [])

  const adminLinks = useMemo(() => (
    <>
      <li><Link onClick={closeMenu} to="/admin">Admin</Link></li>
    </>
  ), [])

  return (
    <nav className="navbar">

      <Link to="/" className="navbar-brand">📚 ExamPrep</Link>

      <div onClick={() => setOpen(!open)} className="menu-icon">
        {open ? <CloseIcon /> : <MenuIcon />}
      </div>

      <ul className={`navbar-links ${open ? 'show' : ''}`}>

        {!token && <li><Link onClick={closeMenu} to="/">Home</Link></li>}
        <li><Link onClick={closeMenu} to="/about">About</Link></li>
        <li><Link onClick={closeMenu} to="/contact">Contact</Link></li>

        {!token && (
          <>
            <li><Link onClick={closeMenu} to="/login">Login</Link></li>
            <li><Link onClick={closeMenu} to="/register">Register</Link></li>
          </>
        )}

      
        {token && role === 'student' && profileComplete && studentLinks}

        {token && role === 'admin' && adminLinks}

        {token && (
          <>
            <li className="user-text">Hi, {userName}</li>
            <li>
              <button onClick={logout} className="logout-btn">
                Logout
              </button>
            </li>
          </>
        )}

      </ul>
    </nav>
  )
}
