import { useState } from 'react'
import { useData } from '../hooks/useData'
import {
  getMonthlyReport, getDashboardStats, calculateDueByToday, calculateBalance, formatCurrency
} from '../data/academyData'
import {
  Card, Table,
  Button, Input, Select,
  Badge
} from '../components/common'

export default function ReportsPage() {
  const { data, setData } = useData()

  const stats = getDashboardStats(data)
  const monthlyReport = getMonthlyReport()
  const dueByToday = data.students.map((student) => ({
    id: student.id,
    studentId: student.id,
    amount: calculateBalance(student, data),
    dueDate: calculateDueByToday(student, data),
  })).filter((due) => due.dueDate)

  const [form, setForm] = useState({
    startDate: '',
    endDate: ''
  })
  const [showFilters, setShowFilters] = useState(false)
  const [appliedFilter, setAppliedFilter] = useState({ startDate: '', endDate: '' })
  const [filterError, setFilterError] = useState('')
  const filteredPayments = data.payments.filter((payment) => {
    const paymentDate = new Date(payment.paymentDate || payment.date)
    if (Number.isNaN(paymentDate.getTime())) return false
    const afterStart = !appliedFilter.startDate || paymentDate >= new Date(`${appliedFilter.startDate}T00:00:00`)
    const beforeEnd = !appliedFilter.endDate || paymentDate <= new Date(`${appliedFilter.endDate}T23:59:59`)
    return afterStart && beforeEnd
  })

  const handleApplyFilters = (e) => {
    e.preventDefault()
    if (form.startDate && form.endDate && form.startDate > form.endDate) {
      setFilterError('Start date must be on or before the end date.')
      return
    }
    setFilterError('')
    setAppliedFilter(form)
    setShowFilters(false)
  }

  const exportPayments = () => {
    const escape = (value) => `"${String(value ?? '').replaceAll('"', '""')}"`
    const rows = [
      ['Student', 'Amount', 'Currency', 'Date', 'Method', 'Status'],
      ...filteredPayments.map((payment) => [
        data.students.find((student) => student.id === payment.studentId)?.name || 'N/A',
        payment.amount,
        data.settings?.currency || 'EGP',
        payment.paymentDate || payment.date,
        payment.method,
        payment.status,
      ]),
    ]
    const csv = `\uFEFF${rows.map((row) => row.map(escape).join(',')).join('\r\n')}`
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `academy-payments-${new Date().toISOString().slice(0, 10)}.csv`
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <section className="reports-page">
      <div className="reports-container">
        <h1>Reports</h1>
        <div className="toolbar">
          <Button type="button" onClick={exportPayments}>Export Payments CSV</Button>
          <Button type="button" onClick={() => setShowFilters(true)}>
            Filter Report
          </Button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="form-overlay">
            <div className="form-card">
              <h2>Filter Report</h2>
              <form onSubmit={handleApplyFilters}>
                {filterError && <p className="form-error" role="alert">{filterError}</p>}
                <Input
                  type="date"
                  placeholder="Start Date"
                  value={form.startDate}
                  onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                />
                <Input
                  type="date"
                  placeholder="End Date"
                  value={form.endDate}
                  onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                />
                <div className="form-actions">
                  <Button type="submit" className="btn-primary">
                    Apply Filters
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setShowFilters(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Dashboard Stats */}
        <div className="dashboard-stats">
          {stats.activeStudents && (
            <div className="stat-card">
              <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <div>
                <div className="stat-value">{stats.activeStudents}</div>
                <div className="stat-label">Active Students</div>
              </div>
            </div>
          )}
          {stats.totalCollected && (
            <div className="stat-card">
              <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
              </svg>
              <div>
                <div className="stat-value">{formatCurrency(stats.totalCollected, data.settings?.currency)}</div>
                <div className="stat-label">Total Collected</div>
              </div>
            </div>
          )}
          {stats.totalPending && (
            <div className="stat-card">
              <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M13 2L3 6V14a6 6 0 0 0 6 6h6a6 6 0 0 0 6-2V6l-7-4z"></path>
              </svg>
              <div>
                <div className="stat-value">{formatCurrency(stats.totalPending, data.settings?.currency)}</div>
                <div className="stat-label">Total Pending</div>
              </div>
            </div>
          )}
          {stats.attendanceRate && (
            <div className="stat-card">
              <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <div>
                <div className="stat-value">{stats.attendanceRate}%</div>
                <div className="stat-label">Attendance Rate</div>
              </div>
            </div>
          )}
          {stats.netRevenue && (
            <div className="stat-card">
              <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-4z"></path>
                <line x1="10" y1="2" x2="10" y2="6"></line>
                <line x1="14" y1="2" x2="14" y2="6"></line>
              </svg>
              <div>
                <div className="stat-value">{formatCurrency(stats.netRevenue, data.settings?.currency)}</div>
                <div className="stat-label">Net Revenue</div>
              </div>
            </div>
          )}
          {stats.pelletStock && (
            <div className="stat-card">
              <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
              </svg>
              <div>
                <div className="stat-value">{stats.pelletStock}</div>
                <div className="stat-label">Pellet Stock</div>
              </div>
            </div>
          )}
        </div>

        {/* Monthly Report */}
        <div className="monthly-report">
          <h2>Monthly Report</h2>
          <div className="report-grid">
            <div className="report-card">
              <h3>Total Students</h3>
              <div className="report-value">{monthlyReport.totalStudents}</div>
            </div>
            <div className="report-card">
              <h3>New Students</h3>
              <div className="report-value">{monthlyReport.newStudents}</div>
            </div>
            <div className="report-card">
              <h3>Graduated</h3>
              <div className="report-value">{monthlyReport.graduatedStudents}</div>
            </div>
            <div className="report-card">
              <h3>Total Revenue</h3>
              <div className="report-value">{formatCurrency(monthlyReport.totalCollected, data.settings?.currency)}</div>
            </div>
          </div>
        </div>

        {/* Due by Today */}
        {dueByToday.length > 0 && (
          <div className="overdue-alerts">
            <h2>Payments Due Today</h2>
            <Table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Amount</th>
                  <th>Due Date</th>
                </tr>
              </thead>
              <tbody>
                {dueByToday.map((due) => (
                  <tr key={due.id}>
                    <td>
                      <span>{data.students.find(s => s.id === due.studentId)?.name || 'N/A'}</span>
                    </td>
                    <td>
                      <span>{formatCurrency(due.amount, data.settings?.currency)}</span>
                    </td>
                    <td>
                      <span>{new Date(due.dueDate).toLocaleDateString()}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        )}

        {/* Recent Payments */}
        <div className="recent-payments">
          <h2>Recent Payments</h2>
          <Table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Method</th>
              </tr>
            </thead>
            <tbody>
              {[...filteredPayments]
                .sort((a, b) => new Date(b.paymentDate || b.date) - new Date(a.paymentDate || a.date))
                .slice(0, 5)
                .map((payment) => (
                  <tr key={payment.id}>
                    <td>
                      <span>{data.students.find(s => s.id === payment.studentId)?.name || 'N/A'}</span>
                    </td>
                    <td>
                      <span>{formatCurrency(payment.amount, data.settings?.currency)}</span>
                    </td>
                    <td>
                      <span>{new Date(payment.paymentDate || payment.date).toLocaleDateString()}</span>
                    </td>
                    <td>
                      <span>{payment.method}</span>
                    </td>
                  </tr>
                ))}
            </tbody>
          </Table>
        </div>
      </div>
    </section>
  )
}
