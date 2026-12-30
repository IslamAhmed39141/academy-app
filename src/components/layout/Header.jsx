import { useState, useEffect } from 'react'

// Notification data prototype
const notifications = [
  { id: 'NTF-001', title: 'New Lead', message: 'Karim Salah submitted inquiry', time: '2 min ago', read: false },
  { id: 'NTF-002', title: 'Attendance Alert', message: 'Sara Mohamed absent from morning session', time: '1 hour ago', read: true },
  { id: 'NTF-003', title: 'Payment Received', message: 'Ahmed Hassan paid December tuition', time: '3 hours ago', read: true },
  { id: 'NTF-004', title: 'Session Cancelled', message: 'Friday goalkeeping training cancelled', time: 'Yesterday', read: false },
]

const userProfile = {
  name: 'Admin',
  email: 'admin@academy.com',
  role: 'Administrator',
}

function Header({ isMobile, setSidebarOpen, locale, toggleLanguage }) {
  const [notificationsCount, setNotificationsCount] = useState(
    notifications.filter(n => !n.read).length
  )
  const [showDropdown, setShowDropdown] = useState(false)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.header-container') && !event.target.closest('.notification-bell')) {
        setShowDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const toggleDropdown = () => setShowDropdown(!showDropdown)

  return (
    <header className="header">
      <div className="header-container">
        {/* Sidebar toggle for mobile */}
        <button
          className="sidebar-toggle"
          aria-label="Open sidebar"
          onClick={() => isMobile ? setSidebarOpen(true) : setShowDropdown(!showDropdown)}
        >
          <svg
            width={24}
            height={24}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1={3} y1={6} x2={21} y2={6}></line>
            <line x1={3} y1={12} x2={21} y2={12}></line>
            <line x1={3} y1={18} x2={21} y2={18}></line>
          </svg>
        </button>

        {/* Academy Logo */}
        <div className="academy-logo">
          <svg
            width={32}
            height={32}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
            <polyline points="2 17 12 22 22 17"></polyline>
            <polyline points="2 12 12 17 22 12"></polyline>
          </svg>
          <span>Academy</span>
        </div>

        {/* Main navigation area (hidden on mobile) */}
        <nav className="header-nav">
          {/* This would contain desktop nav links */}
        </nav>

        <button
          type="button"
          className="language-toggle"
          onClick={toggleLanguage}
          aria-label={locale === 'en' ? 'Switch language to Arabic' : 'Switch language to English'}
          title={locale === 'en' ? 'Switch language to Arabic' : 'Switch language to English'}
        >
          {locale === 'en' ? 'العربية' : 'English'}
        </button>

        {/* Notification Bell */}
        <div
          className="notification-bell"
          role="button"
          aria-haspopup="menu"
          aria-label="Notifications"
          onClick={toggleDropdown}
        >
          <svg
            width={24}
            height={24}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10"></circle>
            <path d="M12 6v6l4 2"></path>
          </svg>
          {notificationsCount > 0 && (
            <span
              className="notification-badge"
              role="alert"
              aria-label={`${notificationsCount} new notifications`}
            >
              {notificationsCount}
            </span>
          )}
        </div>

        {/* User menu */}
        <div className="user-menu" onClick={toggleDropdown}>
          <svg
            width={24}
            height={24}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="5" cy="5" r="3"></circle>
            <circle cx="19" cy="5" r="3"></circle>
            <circle cx="5" cy="19" r="3"></circle>
            <circle cx="19" cy="19" r="3"></circle>
            <path d="M21 15a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v.09M10 11L8 15L11 18"></path>
          </svg>
          <span>Admin</span>
          <svg
            width={8}
            height={8}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
          >
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>
      </div>

      {/* Mobile dropdown */}
      {showDropdown && (
        <div className="mobile-dropdown">
          <button className="dropdown-close" aria-label="Close menu" onClick={toggleDropdown}>
            <svg
              width={24}
              height={24}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1={18} y1={6} x2={6} y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          <nav>
            <ul>
              <li>
                <a href="/dashboard" className={showDropdown && location.pathname === '/dashboard' ? 'active' : ''}>
                  Dashboard
                </a>
              </li>
              <li>
                <a href="/students" className={showDropdown && location.pathname === '/students' ? 'active' : ''}>
                  Students
                </a>
              </li>
              <li>
                <a href="/payments" className={showDropdown && location.pathname === '/payments' ? 'active' : ''}>
                  Payments
                </a>
              </li>
              <li>
                <a href="/schedule" className={showDropdown && location.pathname === '/schedule' ? 'active' : ''}>
                  Schedule
                </a>
              </li>
              <li>
                <a href="/attendance" className={showDropdown && location.pathname === '/attendance' ? 'active' : ''}>
                  Attendance
                </a>
              </li>
            </ul>
          </nav>
          <div className="dropdown-footer">
            <h4>Notifications</h4>
            <ul>
              {notifications.map((notif) => (
                <li key={notif.id} className={notif.read ? '' : 'unread'}>
                  <span className="notification-time">{notif.time}</span>
                  <span className="notification-title">{notif.title}</span>
                  <span className="notification-message">{notif.message}</span>
                </li>
              ))}
            </ul>
            <button className="mark-all-read">Mark all as read</button>
          </div>
          <button className="dropdown-logout" onClick={(e) => {
            e.stopPropagation()
            // Handle logout
            window.location.href = '/login'
          }}>
            Logout
          </button>
        </div>
      )}
    </header>
  )
}

export default Header