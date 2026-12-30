import { useState } from 'react'
import { useData } from '../hooks/useData'
import {
  calculateAge, calculateBalance, calculatePaymentStatus,
  getStudentAlerts, generateId, formatCurrency
} from '../data/academyData'
import {
  Card, Table,
  Button, Input, Select,
  Badge, Alert
} from '../components/common'
import ConfirmDialog from '../components/common/ConfirmDialog.jsx'

export default function StudentsPage() {
  const { data, setData } = useData()

  const students = data.students
  const [form, setForm] = useState({
    name: '',
    age: '',
    email: '',
    phone: '',
    address: '',
    package: 'Standard',
    membershipStatus: 'Active',
    guardianName: '',
    guardianPhone: '',
    emergencyContact: '',
    notes: ''
  })
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [deleteId, setDeleteId] = useState(null)

  // Form submit
  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingId) {
      // Update existing
      const updated = students.map(s =>
        s.id === editingId ? { ...s, ...form } : s
      )
      setData({ ...data, students: updated })
      setEditingId(null)
    } else {
      // Create new
      const newStudent = {
        id: generateId('STU'),
        enrollmentDate: new Date().toISOString().split('T')[0],
        ...form
      }
      setData({ ...data, students: [...students, newStudent] })
    }
    setShowForm(false)
    setForm({
      name: '', age: '', email: '', phone: '',
      address: '', package: 'Standard', membershipStatus: 'Active',
      guardianName: '', guardianPhone: '', emergencyContact: '', notes: ''
    })
  }

  // Edit
  const handleEdit = (id) => {
    const student = students.find(s => s.id === id)
    if (student) {
      setForm({
        name: student.name,
        age: student.age,
        email: student.email,
        phone: student.phone,
        address: student.address,
        package: student.package,
        membershipStatus: student.membershipStatus,
        guardianName: student.guardianName,
        guardianPhone: student.guardianPhone,
        emergencyContact: student.emergencyContact,
        notes: student.notes
      })
    }
    setEditingId(id)
    setShowForm(true)
  }
  // Delete
  const handleDelete = (id) => {
    setDeleteId(id)
    setShowDeleteConfirm(true)
  }
  const confirmDelete = () => {
    const remaining = students.filter(s => s.id !== deleteId)
    setData({ ...data, students: remaining })
    setShowDeleteConfirm(false)
    setDeleteId(null)
  }

  // Status badge color
  const statusColor = (status) => {
    if (status === 'Active') return 'success'
    if (status === 'Pending') return 'warning'
    return 'danger'
  }

  // Package badge
  const packageColor = (pkg) => {
    if (pkg === 'Premium') return 'primary'
    if (pkg === 'Standard') return 'secondary'
    return 'info'
  }

  return (
    <section className="students-page">
      <div className="students-container">
        <h1>Students Management</h1>

        {/* Form Modal */}
        {showForm && (
          <div className="form-overlay">
            <div className="form-card">
              <h2>{editingId ? 'Edit Student' : 'Add New Student'}</h2>
              <form onSubmit={handleSubmit}>
                <Input
                  type="text"
                  placeholder="Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
                <Input
                  type="number"
                  placeholder="Age"
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: e.target.value })}
                />
                <Input
                  type="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                <Input
                  type="tel"
                  placeholder="Phone"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
                <Input
                  type="text"
                  placeholder="Address"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                />
                <Select
                  value={form.package}
                  onChange={(e) => setForm({ ...form, package: e.target.value })}
                >
                  <option value="Standard">Standard</option>
                  <option value="Premium">Premium</option>
                  <option value="Trial">Trial</option>
                </Select>
                <Select
                  value={form.membershipStatus}
                  onChange={(e) => setForm({ ...form, membershipStatus: e.target.value })}
                >
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                  <option value="Graduated">Graduated</option>
                </Select>
                <Input
                  type="text"
                  placeholder="Guardian Name"
                  value={form.guardianName}
                  onChange={(e) => setForm({ ...form, guardianName: e.target.value })}
                />
                <Input
                  type="tel"
                  placeholder="Guardian Phone"
                  value={form.guardianPhone}
                  onChange={(e) => setForm({ ...form, guardianPhone: e.target.value })}
                />
                <Input
                  type="tel"
                  placeholder="Emergency Contact"
                  value={form.emergencyContact}
                  onChange={(e) => setForm({ ...form, emergencyContact: e.target.value })}
                />
                <Input
                  type="textarea"
                  placeholder="Notes"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
                <div className="form-actions">
                  <Button type="submit" className="btn-primary">
                    {editingId ? 'Update' : 'Add Student'}
                  </Button>
                  <Button
                    type="button"
                    onClick={() => {
                      setShowForm(false)
                      setForm({
                        name: '', age: '', email: '', phone: '',
                        address: '', package: 'Standard', membershipStatus: 'Active',
                        guardianName: '', guardianPhone: '', emergencyContact: '', notes: ''
                      })
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Actions toolbar */}
        <div className="toolbar">
          <Button onClick={() => setShowForm(true)} className="btn-add">
            Add New Student
          </Button>
        </div>

        {/* Students Table */}
        <div className="table-responsive">
          <Table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Age</th>
                <th>Package</th>
                <th>Status</th>
                <th>Balance</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>
                    <span>{student.id}</span>
                  </td>
                  <td>
                    <span>{student.name}</span>
                  </td>
                  <td>
                    <span>{student.age}</span>
                  </td>
                  <td>
                    <Badge color={packageColor(student.package)}>
                      {student.package}
                    </Badge>
                  </td>
                  <td>
                    <Badge color={statusColor(student.membershipStatus)}>
                      {student.membershipStatus}
                    </Badge>
                  </td>
                  <td>
                    <span>{formatCurrency(calculateBalance(student, data), data.settings?.currency)}</span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        onClick={() => handleEdit(student.id)}
                        className="btn-action edit"
                        title="Edit"
                        aria-label={`Edit student ${student.id}`}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(student.id)}
                        className="btn-action delete"
                        title="Delete"
                        aria-label={`Delete student ${student.id}`}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>

        {/* Summary stats */}
        <div className="summary-stats">
          <div className="stat-box">
            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            <div>
              <div className="stat-value">{students.length}</div>
              <div className="stat-label">Total Students</div>
            </div>
          </div>
          <div className="stat-box">
            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
            </svg>
            <div>
              <div className="stat-value">{students.filter(s => s.membershipStatus === 'Active').length}</div>
              <div className="stat-label">Active</div>
            </div>
          </div>
          <div className="stat-box">
            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M13 2L3 6V14a6 6 0 0 0 6 6h6a6 6 0 0 0 6-2V6l-7-4z"></path>
            </svg>
            <div>
              <div className="stat-value">{students.filter(s => s.membershipStatus === 'Pending').length}</div>
              <div className="stat-label">Pending</div>
            </div>
          </div>
        </div>
      </div>
        <ConfirmDialog
          open={showDeleteConfirm}
          message="This record will be removed from this browser."
          onConfirm={confirmDelete}
          onCancel={() => { setShowDeleteConfirm(false); setDeleteId(null) }}
        />
    </section>
  )
}
