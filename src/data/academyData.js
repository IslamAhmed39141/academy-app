/**
 * Academy Data Layer
 * Mirrors the 15-sheet Excel workbook structure with in-memory state
 * and JSON LocalStorage persistence for prototype.
 */

// Initial data matching the 15 Excel sheet equivalents
const initialData = {
  // Settings sheet equivalent
  settings: {
    academyName: 'Academy of Sports',
    slogan: 'Train. Compete. Conquer.',
    primaryColor: '#1e3a5f',
    secondaryColor: '#e53e3e',
    accentColor: '#38a169',
    currency: 'EGP',
    membershipDuration: '3',
    packagePrices: { Premium: 500, Standard: 350, Trial: 100 },
    taxRate: 0.05,
    createdAt: new Date(),
  },

  // Students sheet equivalent - array of student records
  students: [
    {
      id: 'STU-001',
      name: 'Ahmed Hassan',
      age: 22,
      gender: 'Male',
      email: 'ahmed.hassan@academy.com',
      phone: '+20 123 456 7890',
      address: 'Cairo, Egypt',
      enrollmentDate: new Date('2024-09-01'),
      package: 'Premium',
      membershipStatus: 'Active',
      guardianName: 'Hassan Mohamed',
      guardianPhone: '+20 123 456 7891',
      emergencyContact: '+20 123 456 7892',
      profilePhoto: '/assets/placeholder-student.jpg',
      notes: 'Regular attendee, good progress',
    },
    {
      id: 'STU-002',
      name: 'Sara Mohamed',
      age: 19,
      gender: 'Female',
      email: 'sara.mohamed@academy.com',
      phone: '+20 123 456 7893',
      address: 'Giza, Egypt',
      enrollmentDate: new Date('2024-10-15'),
      package: 'Standard',
      membershipStatus: 'Active',
      guardianName: 'Mohamed Ali',
      guardianPhone: '+20 123 456 7894',
      emergencyContact: '+20 123 456 7895',
      profilePhoto: '/assets/placeholder-student.jpg',
      notes: 'Joined recently, eager to learn',
    },
    {
      id: 'STU-003',
      name: 'Mohamed Ali',
      age: 25,
      gender: 'Male',
      email: 'mohamed.ali@academy.com',
      phone: '+20 123 456 7896',
      address: 'Alexandria, Egypt',
      enrollmentDate: new Date('2023-08-20'),
      package: 'Premium',
      membershipStatus: 'Pending',
      guardianName: 'Ali Hassan',
      guardianPhone: '+20 123 456 7897',
      emergencyContact: '+20 123 456 7898',
      profilePhoto: '/assets/placeholder-student.jpg',
      notes: 'Returning student after break',
    },
  ],

  // Payments sheet equivalent
  payments: [
    {
      id: 'PAY-001',
      studentId: 'STU-001',
      amount: 500,
      date: new Date('2024-12-01'),
      type: 'Full Payment',
      status: 'Paid',
      method: 'Bank Transfer',
      receiptNumber: 'RCP-2024-001',
      notes: 'December 2024 tuition',
    },
    {
      id: 'PAY-002',
      studentId: 'STU-001',
      amount: 250,
      date: new Date('2024-11-01'),
      type: 'Installment',
      status: 'Paid',
      method: 'Cash',
      receiptNumber: 'RCP-2024-002',
      notes: 'November 2024 installment',
    },
    {
      id: 'PAY-003',
      studentId: 'STU-002',
      amount: 350,
      date: new Date('2024-12-10'),
      type: 'Full Payment',
      status: 'Pending',
      method: 'Card',
      receiptNumber: null,
      notes: 'December 2024 tuition - pending',
    },
    {
      id: 'PAY-004',
      studentId: 'STU-003',
      amount: 500,
      date: new Date('2024-11-20'),
      type: 'Full Payment',
      status: 'Overdue',
      method: 'Bank Transfer',
      receiptNumber: 'RCP-2024-003',
      notes: 'November 2024 tuition - overdue',
    },
  ],

  // Schedule sheet equivalent
  schedule: [
    {
      id: 'SC-001',
      title: 'Morning Session',
      coach: 'Coach Karim',
      day: 'Monday',
      time: '08:00 - 10:00',
      location: 'Main Hall A',
      capacity: 20,
      enrolled: 15,
      pelletsRequired: 2,
      notes: 'Beginner level, focus on fundamentals',
    },
    {
      id: 'SC-002',
      title: 'Evening Session',
      coach: 'Coach Amr',
      day: 'Wednesday',
      time: '18:00 - 20:00',
      location: 'Main Hall B',
      capacity: 20,
      enrolled: 18,
      pelletsRequired: 2,
      notes: 'Intermediate level, technique refinement',
    },
    {
      id: 'SC-003',
      title: 'Weekend Clinic',
      coach: 'Coach Youssef',
      day: 'Saturday',
      time: '10:00 - 14:00',
      location: 'Outdoor Field',
      capacity: 30,
      enrolled: 25,
      pelletsRequired: 3,
      notes: 'Advanced level, match simulation',
    },
    {
      id: 'SC-004',
      title: 'Goalkeeping Training',
      coach: 'Coach Tarek',
      day: 'Friday',
      time: '17:00 - 19:00',
      location: 'Goalkeeper Box',
      capacity: 10,
      enrolled: 8,
      pelletsRequired: 1,
      notes: 'Specialized goalkeeper training',
    },
  ],

  // Attendance sheet equivalent
  attendance: [
    {
      id: 'ATT-001',
      studentId: 'STU-001',
      sessionId: 'SC-001',
      date: new Date('2024-12-15'),
      status: 'Present',
      arrivedOnTime: true,
      leftEarly: false,
      pelletsEarned: 2,
      notes: 'Attended morning session',
    },
    {
      id: 'ATT-002',
      studentId: 'STU-001',
      sessionId: 'SC-002',
      date: new Date('2024-12-17'),
      status: 'Present',
      arrivedOnTime: true,
      leftEarly: false,
      pelletsEarned: 2,
      notes: 'Attended evening session',
    },
    {
      id: 'ATT-003',
      studentId: 'STU-002',
      sessionId: 'SC-001',
      date: new Date('2024-12-15'),
      status: 'Late',
      arrivedOnTime: false,
      leftEarly: false,
      pelletsEarned: 1,
      notes: 'Arrived 15 minutes late',
    },
    {
      id: 'ATT-004',
      studentId: 'STU-003',
      sessionId: 'SC-003',
      date: new Date('2024-12-14'),
      status: 'Absent',
      arrivedOnTime: null,
      leftEarly: null,
      pelletsEarned: 0,
      notes: 'Excused absence',
    },
  ],

  // Pellets sheet equivalent
  pellets: [
    {
      id: 'PEL-001',
      name: 'Training Pellet',
      description: 'Standard training pellet for session attendance',
      pointsValue: 1,
      currentStock: 500,
      minimumStock: 100,
      reorderPoint: 200,
      maxStock: 1000,
      unit: 'pieces',
      lastRestocked: new Date('2024-12-10'),
      restockFrequency: 'weekly',
    },
    {
      id: 'PEL-002',
      name: 'Premium Pellet',
      description: 'Enhanced pellet for outstanding performance',
      pointsValue: 3,
      currentStock: 150,
      minimumStock: 50,
      reorderPoint: 75,
      maxStock: 500,
      unit: 'pieces',
      lastRestocked: new Date('2024-12-05'),
      restockFrequency: 'bi-weekly',
    },
  ],

  // Expenses sheet equivalent
  expenses: [
    {
      id: 'EXP-001',
      category: 'Equipment',
      description: 'Training cones and markers',
      amount: 150,
      date: new Date('2024-11-15'),
      vendor: 'Sports Direct',
      receiptNumber: 'REC-EXP-001',
      notes: 'Quarterly equipment replenishment',
    },
    {
      id: 'EXP-002',
      category: 'Facility',
      description: 'Monthly court rental fee',
      amount: 800,
      date: new Date('2024-12-01'),
      vendor: 'Academy Management',
      receiptNumber: 'REC-EXP-002',
      notes: 'December 2024 rent',
    },
    {
      id: 'EXP-003',
      category: 'Coaching',
      description: 'Guest coach fee for weekend clinic',
      amount: 350,
      date: new Date('2024-12-10'),
      vendor: 'Coach Youssef',
      receiptNumber: 'REC-EXP-003',
      notes: 'Specialized training session',
    },
  ],

  // Incidents sheet equivalent
  incidents: [
    {
      id: 'INC-001',
      title: 'Minor Injury',
      description: 'Sprained ankle during drill',
      studentId: 'STU-001',
      date: new Date('2024-12-15'),
      time: '08:30',
      severity: 'Low',
      reportedBy: 'Coach Karim',
      status: 'Resolved',
      resolvedDate: new Date('2024-12-15'),
      resolution: 'Ice pack applied, student rested',
    },
    {
      id: 'INC-002',
      title: 'Equipment Issue',
      description: 'Basketball net torn',
      date: new Date('2024-12-10'),
      time: '14:00',
      severity: 'Medium',
      reportedBy: 'Coach Amr',
      status: 'In Progress',
      resolvedDate: null,
      resolution: 'Replace net, awaiting vendor',
    },
  ],

  // Leads sheet equivalent
  leads: [
    {
      id: 'LEAD-001',
      name: 'Karim Salah',
      email: 'karim.salah@email.com',
      phone: '+20 111 222 3333',
      source: 'Website Form',
      status: 'Contacted',
      dateAdded: new Date('2024-12-05'),
      assignedTo: 'Coach Amr',
      notes: 'Interested in premium package for son',
    },
    {
      id: 'LEAD-002',
      name: 'Mohamed Farouk',
      email: 'mohamed.farouk@email.com',
      phone: '+20 111 222 3334',
      source: 'Referral',
      status: 'Follow-up',
      dateAdded: new Date('2024-11-28'),
      assignedTo: 'Coach Karim',
      notes: 'Family package inquiry, budget conscious',
    },
    {
      id: 'LEAD-003',
      name: 'Ahmed El-Sayed',
      email: 'ahmed.elsayed@email.com',
      phone: '+20 111 222 3335',
      source: 'Social Media',
      status: 'New',
      dateAdded: new Date('2024-12-12'),
      assignedTo: 'Coach Youssef',
      notes: 'Saw ads, wants trial session',
    },
  ],

  // Receipt sheet equivalent
  receipts: [
    {
      id: 'RCP-001',
      studentId: 'STU-001',
      amount: 500,
      date: new Date('2024-12-01'),
      type: 'Tuition',
      status: 'Paid',
      paymentMethod: 'Bank Transfer',
      issuedBy: 'Admin',
      notes: 'December 2024 tuition receipt',
    },
    {
      id: 'RCP-002',
      studentId: 'STU-002',
      amount: 350,
      date: new Date('2024-12-10'),
      type: 'Tuition',
      status: 'Pending',
      paymentMethod: 'Card',
      issuedBy: 'Admin',
      notes: 'December 2024 tuition pending receipt',
    },
  ],

  // Monthly Report sheet equivalent
  monthlyReport: {
    month: 'December 2024',
    year: 2024,
    totalStudents: 3,
    activeStudents: 2,
    newStudents: 0,
    graduatedStudents: 0,
    totalCollected: 1100,
    totalPending: 350,
    totalOverdue: 350,
    attendanceRate: 85,
    totalSessions: 12,
    attendedSessions: 10,
    pelletStock: 650,
    totalExpenses: 1300,
    netRevenue: -200,
    topPerformers: ['STU-001'],
    incidentsCount: 2,
    leadsCount: 3,
  },
}

// Helper functions

/**
 * Calculate age from birthdate
 */
export function calculateAge(birthdate) {
  const today = new Date()
  let age = today.getFullYear() - new Date(birthdate).getFullYear()
  const month = today.getMonth() - new Date(birthdate).getMonth()
  if (month < 0 || (month === 0 && today.getDate() < new Date(birthdate).getDate())) {
    age--
  }
  return age
}

/**
 * Calculate sessions remaining in current package
 */
export function calculateSessionsRemaining(student, data = initialData) {
  const packageMap = { Premium: 30, Standard: 20, Trial: 5 }
  const pkg = student.package || 'Standard'
  const total = packageMap[pkg] || 20
  // Count attended sessions for this student
  const attended = data.attendance.filter(a => a.studentId === student.id).length
  return Math.max(0, total - attended)
}

/**
 * Calculate balance owed by student
 */
export function calculateBalance(student, data = initialData) {
  const studentPayments = data.payments.filter(p => p.studentId === student.id)
  const totalPaid = studentPayments.reduce((sum, p) => sum + (p.status === 'Paid' ? (Number(p.amount) || 0) : 0), 0)
  // Premium = 1500, Standard = 1000, Trial = 200 per month
  const pkgMonths = Math.max(1, Number(data.settings?.membershipDuration) || 3)
  const pkgPrices = { Premium: 500, Standard: 350, Trial: 100, ...data.settings?.packagePrices }
  const monthlyPrice = Number(pkgPrices[student.package]) || 350
  const expected = monthlyPrice * pkgMonths
  return Math.max(0, expected - totalPaid)
}

export function formatCurrency(amount, currency = 'EGP') {
  const safeAmount = Number.isFinite(Number(amount)) ? Number(amount) : 0
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 2,
    }).format(safeAmount)
  } catch {
    return `${currency} ${safeAmount.toLocaleString('en-US')}`
  }
}

/**
 * Calculate payment status value (0=Overdue, 1=Pending, 2=Paid)
 */
export function calculatePaymentStatus(student, data = initialData) {
  const studentPayments = data.payments.filter(p => p.studentId === student.id)
  if (studentPayments.length === 0) return 0 // No payments = overdue by default

  const hasOverdue = studentPayments.some(p => p.status === 'Overdue')
  const hasPending = studentPayments.some(p => p.status === 'Pending')
  const allPaid = studentPayments.every(p => p.status === 'Paid')

  if (hasOverdue) return 0
  if (hasPending) return 1
  if (allPaid) return 2
  return 1 // mix
}

/**
 * Calculate due by today date
 */
export function calculateDueByToday(student, data = initialData) {
  const balance = calculateBalance(student, data)
  if (balance === 0) return null
  const today = new Date()
  const dueDate = new Date(today)
  dueDate.setMonth(dueDate.getMonth() + 1) // due next month
  return dueDate
}

/**
 * Get student alerts based on status
 */
export function getStudentAlerts(student, data = initialData) {
  const alerts = []

  const status = calculatePaymentStatus(student, data)
  if (status === 0) {
    alerts.push({ type: 'danger', message: 'Payment overdue - immediate action required' })
  } else if (status === 1) {
    alerts.push({ type: 'warning', message: 'Payment pending - follow up needed' })
  }

  const balance = calculateBalance(student, data)
  if (balance > 0) {
    alerts.push({ type: 'warning', message: `Balance due: $${balance}` })
  }

  // Check attendance pattern
  const studentAttendance = data.attendance.filter(a => a.studentId === student.id)
  const absentCount = studentAttendance.filter(a => a.status === 'Absent').length
  if (absentCount >= 3) {
    alerts.push({ type: 'warning', message: `${absentCount} absences - attendance concern` })
  }

  return alerts
}

/**
 * Get dashboard statistics KPIs
 */
export function getDashboardStats(data = initialData) {
  const students = data.students
  const payments = data.payments
  const attendance = data.attendance
  const pellets = data.pellets

  // Active students (membershipStatus === 'Active')
  const activeStudents = students.filter(s => s.membershipStatus === 'Active').length

  // Total collected from paid payments
  const totalCollected = payments
    .filter(p => p.status === 'Paid')
    .reduce((sum, p) => sum + (Number(p.amount) || 0), 0)

  // Total pending/overdue
  const totalPending = payments
    .filter(p => p.status !== 'Paid')
    .reduce((sum, p) => sum + (Number(p.amount) || 0), 0)

  // Attendance rate: attended / total sessions possible
  const totalSessionAttendance = attendance.length
  const presentCount = attendance.filter(a => a.status === 'Present').length
  const attendanceRate = totalSessionAttendance > 0
    ? Math.round((presentCount / totalSessionAttendance) * 100)
    : 0

  // Net revenue: collected - expenses
  const totalExpenses = data.expenses.reduce((sum, e) => sum + (Number(e.amount) || 0), 0)
  const netRevenue = totalCollected - totalExpenses

  // Pellet stock
  const totalPelletStock = pellets.reduce((sum, p) => sum + (Number(p.currentStock ?? p.quantity) || 0), 0)
  const pelletAlert = totalPelletStock < (pellets[0]?.minimumStock || 100) ? 'low' : 'ok'

  // Weekly schedules repeat; show the number of configured weekly sessions.
  const upcomingSessions = data.schedule.length

  return {
    activeStudents,
    totalCollected,
    totalPending,
    attendanceRate,
    presentCount,
    totalSessionAttendance,
    totalExpenses,
    incidentsCount: data.incidents.filter(incident => incident.status !== 'Resolved').length,
    leadsCount: data.leads.filter(lead => ['New', 'Pending', 'Follow-up'].includes(lead.status)).length,
    netRevenue,
    pelletStock: totalPelletStock,
    pelletAlert,
    upcomingSessions,
    totalStudents: students.length,
    totalSessions: data.schedule.length,
    collectionRate: totalCollected + totalPending > 0
      ? Math.round((totalCollected / (totalCollected + totalPending)) * 100)
      : 0,
  }
}

/**
 * Get monthly report data
 */
export function getMonthlyReport(month, year) {
  // Return the monthly report data, filtering by month/year if specified
  const report = { ...initialData.monthlyReport }
  if (month !== undefined && year !== undefined) {
    report.month = `${month}/${year}`
    // Could filter actual data here - prototype returns full report
  }
  return report
}

// Data accessors

export const getSettings = () => ({ ...initialData.settings })
export const getStudents = () => ({ ...initialData, students: [...initialData.students] })
export const getPayments = () => ({ ...initialData, payments: [...initialData.payments] })
export const getSchedule = () => ({ ...initialData, schedule: [...initialData.schedule] })
export const getAttendance = () => ({ ...initialData, attendance: [...initialData.attendance] })
export const getPellets = () => ({ ...initialData, pellets: [...initialData.pellets] })
export const getExpenses = () => ({ ...initialData, expenses: [...initialData.expenses] })
export const getIncidents = () => ({ ...initialData, incidents: [...initialData.incidents] })
export const getLeads = () => ({ ...initialData, leads: [...initialData.leads] })
export const getReceipts = () => ({ ...initialData, receipts: [...initialData.receipts] })

// LocalStorage persistence

const STORAGE_KEY = 'academy-app-data'

export function loadData() {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY)
    if (serialized === null) return initialData
    const parsed = JSON.parse(serialized)
    // Merge with initial data structure to ensure all keys exist
    return { ...initialData, ...parsed }
  } catch (error) {
    console.error('Failed to load data from LocalStorage', error)
    return initialData
  }
}

export function saveData(data) {
  try {
    const serialized = JSON.stringify(data)
    localStorage.setItem(STORAGE_KEY, serialized)
    return true
  } catch (error) {
    console.error('Failed to save data to LocalStorage', error)
    return false
  }
}

export function resetData() {
  try {
    localStorage.removeItem(STORAGE_KEY)
    return true
  } catch (error) {
    console.error('Failed to reset data', error)
    return false
  }
}

// ID generation

export function generateId(prefix) {
  const timestamp = Date.now().toString(36)
  const random = Math.random().toString(36).substr(2, 4)
  return `${prefix}-${timestamp}${random}`.toUpperCase()
}

export default {
  initialData,
  calculateAge,
  calculateSessionsRemaining,
  calculateBalance,
  calculatePaymentStatus,
  calculateDueByToday,
  getStudentAlerts,
  getDashboardStats,
  getMonthlyReport,
  loadData,
  saveData,
  resetData,
  generateId,
}
