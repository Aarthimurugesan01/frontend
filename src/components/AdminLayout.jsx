import { useState } from 'react'
import { useNavigate, useLocation, Outlet } from 'react-router-dom'

const navItems = [
  { label: 'Dashboard', path: '/admin' },
  { label: 'Add Question', path: '/admin/add-question' },
  { label: 'Students', path: '/admin/students' },
  { label: 'Top Students', path: '/admin/top-students' },
  { label: '💬 Pending Comments', path: '/admin/comments' },
]

export default function AdminLayout() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f0f4f8' }}>

      <div style={{
        width: '220px',
        backgroundColor: '#181b1f',
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
        minHeight: '100vh',
      }}>

        <div style={{ padding: '24px 20px', borderBottom: '1px solid rgba(255,255,255,0.15)' }}>
          <div style={{ color: 'white', fontWeight: 'bold', fontSize: '18px' }}>ExamAdmin</div>
          <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '12px', marginTop: '2px' }}>Control Panel</div>
        </div>

        <nav style={{ padding: '16px 12px', flexGrow: 1 }}>
          {navItems.map(item => {
            const active = location.pathname === item.path
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                style={{
                  display: 'block',
                  width: '100%',
                  textAlign: 'left',
                  padding: '10px 14px',
                  marginBottom: '4px',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: active ? '600' : '400',
                  backgroundColor: active ? 'rgba(255,255,255,0.2)' : 'transparent',
                  color: 'white',
                  transition: 'background 0.15s',
                }}
                onMouseEnter={e => { if (!active) e.target.style.backgroundColor = 'rgba(255,255,255,0.1)' }}
                onMouseLeave={e => { if (!active) e.target.style.backgroundColor = 'transparent' }}
              >
                {item.label}
              </button>
            )
          })}
        </nav>

        <div style={{
          padding: '16px 20px',
          borderTop: '1px solid rgba(255,255,255,0.15)',
          color: 'white',
        }}>
          <div style={{ fontWeight: '600', fontSize: '13px' }}>Admin</div>
          <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)', marginTop: '2px' }}>
            admin@examportal.com
          </div>
        </div>

      </div>

      <div style={{ flexGrow: 1, minWidth: 0 }}>
        <Outlet />
      </div>

    </div>
  )
}
