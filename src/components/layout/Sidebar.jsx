import { useNavigate, useLocation } from 'react-router-dom'

const navigation = [
  { key: 'dashboard', label: 'Dashboard', icon: 'Navigation', href: '/' },
  { key: 'students', label: 'Students', icon: 'User', href: '/students' },
  { key: 'payments', label: 'Payments', icon: 'CreditCard', href: '/payments' },
  { key: 'schedule', label: 'Schedule', icon: 'Calendar', href: '/schedule' },
  { key: 'attendance', label: 'Attendance', icon: 'CheckCircle', href: '/attendance' },
  { key: 'pellets', label: 'Pellets', icon: 'Gift', href: '/pellets' },
  { key: 'expenses', label: 'Expenses', icon: 'Folder', href: '/expenses' },
  { key: 'incidents', label: 'Incidents', icon: 'AlertTriangle', href: '/incidents' },
  { key: 'leads', label: 'Leads', icon: 'MessageCircle', href: '/leads' },
  { key: 'reports', label: 'Reports', icon: 'BarChart', href: '/reports' },
  { key: 'settings', label: 'Settings', icon: 'Settings', href: '/settings' },
]

const IconMap = {
  Navigation: 'M12 19.5L15 21L21 9L10 9L3.5 14L6 17L12 19.5ZM12 2L2 7l10 5 10-5-10-5Z',
  User: 'M18 8a6 6 0 0 0-12 0 6 6 0 0 0 12 0ZM6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 3ZM6 18a3 3 0 1 0 0-6 3 3 0 0 0 0 3Z',
  CreditCard: 'M13 2L3 6V14a6 6 0 0 0 6 6h6a6 6 0 0 0 6-2V6l-7-4z',
  Calendar: 'M8 7h8l2-5H5L2 7v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7l-5-2M8 7h16',
  CheckCircle: 'M12 2v2m0 10v2m-7-10v2m7-10v2m-11 9h2m-5 10h2m5-10h2m-7 9h2m7-10h2',
  Gift: 'M12 2L2 7l10 5 10-5-10-5ZM2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7z',
  Folder: 'M22 19a2 2 0 0 1-2 2H16m0 0h-4a2 2 0 0 1-2-2V5m0 0h-2m2 14a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-4m0 0h2m2-3a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v3m-3 3v3m-3-3v-3M5 9.5a2 2 0 0 0 0 4h14a2 2 0 0 0 0-4h-14z',
  AlertTriangle: 'M12 9v3m0 0l3 3m-3-3l-3 3m3-3l3-3M12 9a7 7 0 0 0-7 7H5',
  MessageCircle: 'M12 2L2 7l10 5 10-5-10-5ZM2 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0 2 2 0 0 1-4 0ZM7 12l2-2 2 2',
  Settings: 'M19 18v-1a4 4 0 0 0-4-4H6.5a4 4 0 0 0-3.8 1.8H2M8 5a2 2 0 1 1 0-4h3m0 6a2 2 0 1 1 0-4h3m0 6a2 2 0 1 1 0-4h3',
}

function Sidebar({ isMobile, isOpen, onNavigate }) {
  const location = useLocation()
  const navigate = useNavigate()
  const handleNavigate = (path) => onNavigate ? onNavigate(path) : navigate(path)

  return (
    <aside className={`sidebar ${isMobile ? (isOpen ? 'sidebar-open' : 'sidebar-hidden') : ''}`}>
      <div className="sidebar-header"><strong>Academy</strong></div>
      <nav className="sidebar-nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <button key={item.key} className={`sidebar-item ${location.pathname === item.href ? 'active' : ''}`} onClick={() => handleNavigate(item.href)}>
            <svg className="sidebar-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d={IconMap[item.icon]} /></svg>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar