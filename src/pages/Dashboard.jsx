import { useData } from '../hooks/useData'
import { getDashboardStats, formatCurrency } from '../data/academyData'
import KPICard from '../components/common/KPICard'
import { Card, Table } from '../components/common'

export default function Dashboard() {
  const { data } = useData()
  const stats = getDashboardStats(data)
  const pendingMemberships = data.students.filter((student) => student.membershipStatus === 'Pending')
  const overduePayments = data.payments.filter((payment) => payment.status === 'Overdue')
  const minorsWithoutGuardian = data.students.filter((student) => Number(student.age) < 18 && !student.guardianName?.trim())
  const followUpLeads = data.leads.filter((lead) => ['New', 'Pending', 'Follow-up'].includes(lead.status))
  const unresolvedIncidents = data.incidents.filter((incident) => incident.status !== 'Resolved')


  return (
    <section className="dashboard-page">
      <div className="dashboard-container">
        <h1>Dashboard</h1>
        {/* KPI Grid - Row of 6 cards */}
        <div className="kpi-grid">
          <KPICard
            title="Active Students"
            value={stats.activeStudents}
            trend={stats.activeStudents > 0 ? '▲' : '—'}
            color="primary"
            subtitle={stats.totalStudents > 0 ? `${stats.activeStudents}/${stats.totalStudents}` : '—'}
          />
          <KPICard
            title="Total Collected"
            value={formatCurrency(stats.totalCollected, data.settings?.currency)}
            trend={stats.netRevenue >= 0 ? '▲' : '▼'}
            color="success"
            subtitle={`Net revenue: ${formatCurrency(stats.netRevenue, data.settings?.currency)}`}
          />
          <KPICard
            title="Total Pending"
            value={formatCurrency(stats.totalPending, data.settings?.currency)}
            trend="▼"
            color="warning"
            subtitle={stats.attendanceRate > 0 ? `${stats.attendanceRate}% attendance` : '—'}
          />
          <KPICard
            title="Attendance Rate"
            value={`${stats.attendanceRate}%`}
            trend={stats.attendanceRate >= 80 ? '▲' : '▼'}
            color="info"
            subtitle={`${stats.presentCount}/${stats.totalSessionAttendance} present`}
          />
          <KPICard
            title="Net Revenue"
            value={formatCurrency(stats.netRevenue, data.settings?.currency)}
            trend={stats.netRevenue >= 0 ? '▲' : '▼'}
            color="secondary"
            subtitle={`Expenses: ${formatCurrency(stats.totalExpenses, data.settings?.currency)}`}
          />
          <KPICard
            title="Pellet Stock"
            value={`${stats.pelletStock} pieces`}
            trend={stats.pelletAlert === 'low' ? '⚠' : '✓'}
            color={stats.pelletAlert === 'low' ? 'warning' : 'success'}
            subtitle={stats.pelletAlert === 'low' ? 'Below minimum stock' : 'Stock adequate'}
          />
        </div>

        {/* Alerts Section */}
        <div className="alerts-section">
          <h2 className="section-header">
            Alerts <span className="badge badge-danger">{stats.incidentsCount}+</span>
          </h2>
          <div className="alerts-grid">
            {/* Renewal Alerts Card */}
            <Card className="alert-card renewal">
              <h3>Pending Memberships</h3>
              <ul>
                {pendingMemberships.length ? pendingMemberships.map((student) => <li key={student.id}>{student.name} - {student.membershipStatus}</li>) : <li>No pending memberships</li>}
              </ul>
              <p className="alert-count">{pendingMemberships.length} pending</p>
            </Card>

            {/* Overdue Payments Card */}
            <Card className="alert-card overdue">
              <h3>Overdue Payments</h3>
              <ul>
                {overduePayments.length ? overduePayments.map((payment) => {
                  const student = data.students.find((item) => item.id === payment.studentId)
                  return <li key={payment.id}>{student?.name || 'Unknown student'} - {formatCurrency(payment.amount, data.settings?.currency)}</li>
                }) : <li>No overdue payments</li>}
              </ul>
              <p className="alert-count">{overduePayments.length} overdue</p>
            </Card>

            {/* Minors Without Guardian Card */}
            <Card className="alert-card minors">
              <h3>Minors Without Guardian</h3>
              <ul>
                {minorsWithoutGuardian.length ? minorsWithoutGuardian.map((student) => <li key={student.id}>{student.name}</li>) : <li>No minors without a guardian</li>}
              </ul>
              <p className="alert-count">{minorsWithoutGuardian.length} at risk</p>
            </Card>

            {/* Missing Waivers Card */}
            <Card className="alert-card waivers">
              <h3>Missing Waivers</h3>
              <ul>
                <li>Waiver tracking is not configured</li>
              </ul>
              <p className="alert-count">Review student records</p>
            </Card>

            {/* Follow-up Leads Card */}
            <Card className="alert-card leads">
              <h3>Follow-up Leads</h3>
              <ul>
                {followUpLeads.length ? followUpLeads.map((lead) => <li key={lead.id}>{lead.name} - {lead.status}</li>) : <li>No leads need follow-up</li>}
              </ul>
              <p className="alert-count">{followUpLeads.length} leads pending</p>
            </Card>

            {/* Unresolved Incidents Card */}
            <Card className="alert-card incidents">
              <h3>Unresolved Incidents</h3>
              <ul>
                {unresolvedIncidents.length ? unresolvedIncidents.map((incident) => <li key={incident.id}>{incident.title} - {incident.status}</li>) : <li>No unresolved incidents</li>}
              </ul>
              <p className="alert-count">{unresolvedIncidents.length} unresolved</p>
            </Card>

            {/* Pellet Stock Alert Card */}
            <Card className="alert-card pellets">
              <h3>Pellet Stock</h3>
              <p>
                Current: {stats.pelletStock} pieces
                {stats.pelletAlert === 'low' && <span className="text-warning"> (Restock needed)</span>}
              </p>
            </Card>
          </div>
        </div>

        {/* Upcoming Sessions Table */}
        <div className="upcoming-sessions">
          <h2 className="section-header">Upcoming Sessions</h2>
          <Table>
            <thead>
              <tr>
                <th>Session</th>
                <th>Coach</th>
                <th>Day/Time</th>
                <th>Location</th>
                <th>Enrolled</th>
                <th>Capacity</th>
              </tr>
            </thead>
            <tbody>
              {stats.upcomingSessions > 0 ? (
                data.schedule.slice(0, 5).map((session) => (
                  <tr key={session.id}>
                    <td>
                      <span className="session-name">{session.title}</span>
                    </td>
                    <td>
                      <span className="coach-name">{session.coach}</span>
                    </td>
                    <td>
                      <span>{session.day} {session.time}</span>
                    </td>
                    <td>
                      <span>{session.location}</span>
                    </td>
                    <td>
                      <span>{session.enrolled}/{session.capacity}</span>
                    </td>
                    <td>
                      <span className="badge badge-secondary">
                        {session.enrolled}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6}>
                    <span>No upcoming sessions</span>
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>

        {/* Recent Payments Table */}
        <div className="recent-payments">
          <h2 className="section-header">Recent Payments</h2>
          <Table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Type</th>
                <th>Status</th>
                <th>Receipt</th>
              </tr>
            </thead>
            <tbody>
              {data.payments.length > 0 ? (
                data.payments
                  .sort((a, b) => new Date(b.date) - new Date(a.date))
                  .slice(0, 5)
                  .map((payment) => (
                    <tr key={payment.id}>
                      <td>
                        <span>{data.students.find((s) => s.id === payment.studentId)?.name || '—'}</span>
                      </td>
                      <td>
                        <span>{formatCurrency(payment.amount, data.settings?.currency)}</span>
                      </td>
                      <td>
                        <span>{new Date(payment.date).toLocaleDateString()}</span>
                      </td>
                      <td>
                        <span>{payment.type}</span>
                      </td>
                      <td>
                        <span className={payment.status === 'Paid' ? 'badge badge-success' : 'badge badge-warning'}>
                          {payment.status}
                        </span>
                      </td>
                      <td>
                        <span>{payment.receiptNumber || '—'}</span>
                      </td>
                    </tr>
                  ))
              ) : (
                <tr>
                  <td colSpan={6}>
                    <span>No payments recorded</span>
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>

        {/* Quick Stats Section */}
        <div className="quick-stats">
          <h2 className="section-header">Quick Stats</h2>
          <div className="stats-grid">
            <div className="stat-item">
              <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
              </svg>
              <div>
                <div className="stat-value">{stats.totalStudents}</div>
                <div className="stat-label">Total Students</div>
              </div>
            </div>
            <div className="stat-item">
              <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M12 2v2m0 10v2m-7-10v2m7-10v2m-11 9h2m-5 10h2m5-10h2m-7 9h2m7-10h2"></path>
              </svg>
              <div>
                <div className="stat-value">{stats.totalSessions}</div>
                <div className="stat-label">Total Sessions</div>
              </div>
            </div>
            <div className="stat-item">
              <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14 2 4"></polyline>
              </svg>
              <div>
                <div className="stat-value">{(stats.collectionRate || 0)}%</div>
                <div className="stat-label">Collection Rate</div>
              </div>
            </div>
            <div className="stat-item">
              <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <circle cx="12" cy="12" r="10"></circle>
                <polygon points="10 8 16 12 10 16 10 8"></polygon>
              </svg>
              <div>
                <div className="stat-value">{stats.pelletStock}</div>
                <div className="stat-label">Pellet Stock</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
