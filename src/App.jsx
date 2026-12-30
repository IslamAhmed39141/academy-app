import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import StudentsPage from './pages/StudentsPage'
import PaymentsPage from './pages/PaymentsPage'
import SchedulePage from './pages/SchedulePage'
import AttendancePage from './pages/AttendancePage'
import PelletsPage from './pages/PelletsPage'
import ExpensesPage from './pages/ExpensesPage'
import IncidentsPage from './pages/IncidentsPage'
import LeadsPage from './pages/LeadsPage'
import ReportsPage from './pages/ReportsPage'
import SettingsPage from './pages/SettingsPage'
import { LanguageProvider } from './i18n'

function App() {
  return (
    <LanguageProvider>
      {({ locale, toggleLanguage }) => (
        <Router>
          <Layout locale={locale} toggleLanguage={toggleLanguage}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="students" element={<StudentsPage />} />
              <Route path="payments" element={<PaymentsPage />} />
              <Route path="schedule" element={<SchedulePage />} />
              <Route path="attendance" element={<AttendancePage />} />
              <Route path="pellets" element={<PelletsPage />} />
              <Route path="expenses" element={<ExpensesPage />} />
              <Route path="incidents" element={<IncidentsPage />} />
              <Route path="leads" element={<LeadsPage />} />
              <Route path="reports" element={<ReportsPage />} />
              <Route path="settings" element={<SettingsPage />} />
            </Routes>
          </Layout>
        </Router>
      )}
    </LanguageProvider>
  )
}

export default App
