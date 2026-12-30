import { useState } from 'react'
import { useData } from '../hooks/useData'
import {
  generateId
} from '../data/academyData'
import {
  Card, Table,
  Button, Input, Select,
  Badge
} from '../components/common'
import ConfirmDialog from '../components/common/ConfirmDialog.jsx'

export default function AttendancePage() {
  const { data, setData } = useData()

  const students = data.students
  const [form, setForm] = useState({
    studentId: '',
    date: '',
    status: 'Present',
    pelletsEarned: '0',
    notes: ''
  })
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [deleteId, setDeleteId] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingId) {
      const updated = data.attendance.map(a =>
        a.id === editingId ? { ...a, ...form } : a
      )
      setData({ ...data, attendance: updated })
      setEditingId(null)
    } else {
      const newRecord = {
        id: generateId('ATT'),
        date: new Date().toISOString().split('T')[0],
        ...form
      }
      setData({ ...data, attendance: [...data.attendance, newRecord] })
    }
    setShowForm(false)
    setForm({
      studentId: '', date: '', status: 'Present', pelletsEarned: '0', notes: ''
    })
  }

  const handleEdit = (id) => {
    const record = data.attendance.find(a => a.id === id)
    if (record) {
      setForm({
        studentId: record.studentId,
        date: record.date,
        status: record.status,
        pelletsEarned: record.pelletsEarned,
        notes: record.notes
      })
      setEditingId(id)
    }
    setShowForm(true)
  }

  const handleDelete = (id) => {
    setDeleteId(id)
    setShowDeleteConfirm(true)
  }
  const confirmDelete = () => {
    const remaining = data.attendance.filter(a => a.id !== deleteId)
    setData({ ...data, attendance: remaining })
    setShowDeleteConfirm(false)
    setDeleteId(null)
  }

  return (
    <section className="attendance-page">
      <div className="attendance-container">
        <h1>Attendance Tracking</h1>

        {/* Form Modal */}
        {showForm && (
          <div className="form-overlay">
            <div className="form-card">
              <h2>{editingId ? 'Edit Record' : 'Add Attendance Record'}</h2>
              <form onSubmit={handleSubmit}>
                <Select
                  value={form.studentId}
                  onChange={(e) => setForm({ ...form, studentId: e.target.value })}
                >
                  <option value="">Select Student</option>
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.id})
                    </option>
                  ))}
                </Select>
                <Input
                  type="date"
                  placeholder="Date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                />
                <Select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                  <option value="Late">Late</option>
                </Select>
                <Input
                  type="number"
                  placeholder="Pellets Earned"
                  value={form.pelletsEarned}
                  onChange={(e) => setForm({ ...form, pelletsEarned: e.target.value })}
                />
                <Input
                  type="textarea"
                  placeholder="Notes"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
                <div className="form-actions">
                  <Button type="submit" className="btn-primary">
                    {editingId ? 'Update' : 'Add Record'}
                  </Button>
                  <Button
                    type="button"
                    onClick={() => {
                      setShowForm(false)
                      setForm({
                        studentId: '', date: '', status: 'Present', pelletsEarned: '0', notes: ''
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
            Add Attendance Record
          </Button>
        </div>

        {/* Attendance Table */}
        <div className="table-responsive">
          <Table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Date</th>
                <th>Status</th>
                <th>Pellets</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.attendance.map((record) => (
                <tr key={record.id}>
                  <td>
                    <span>{students.find(s => s.id === record.studentId)?.name || 'N/A'}</span>
                  </td>
                  <td>
                    <span>{new Date(record.date).toLocaleDateString()}</span>
                  </td>
                  <td>
                    <span>{record.status}</span>
                  </td>
                  <td>
                    <span>{record.pelletsEarned}</span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        onClick={() => handleEdit(record.id)}
                        className="btn-action edit"
                        title="Edit"
                        aria-label={`Edit attendance ${record.id}`}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(record.id)}
                        className="btn-action delete"
                        title="Delete"
                        aria-label={`Delete attendance ${record.id}`}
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