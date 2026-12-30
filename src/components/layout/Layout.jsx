import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'

const BREAKPOINT = 1024

function Layout({ children, locale, toggleLanguage }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(window.innerWidth < BREAKPOINT)
  const navigate = useNavigate()

  useEffect(() => {
    const updateIsMobile = () => setIsMobile(window.innerWidth < BREAKPOINT)
    window.addEventListener('resize', updateIsMobile)
    return () => window.removeEventListener('resize', updateIsMobile)
  }, [])

  return (
    <div className="layout-container">
      <Header isMobile={isMobile} setSidebarOpen={setSidebarOpen} locale={locale} toggleLanguage={toggleLanguage} />
      {isMobile && sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
      )}
      <Sidebar isMobile={isMobile} isOpen={sidebarOpen} onNavigate={(path) => {
        navigate(path)
        setSidebarOpen(false)
      }} />
      <main className="main-content">
        <div className="content-wrapper">{children}</div>
      </main>
    </div>
  )
}

Layout.BREAKPOINT = BREAKPOINT

export default Layout