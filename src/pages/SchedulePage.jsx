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

export default function SchedulePage() {
  const { data, setData } = useData()

  const students = data.students
  const [form, setForm] = useState({
    studentId: '',
    sessionType: '',
    date: '',
    duration: '1',
    topic: '',
    attendance: 'Present',
    notes: ''
  })
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [deleteId, setDeleteId] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingId) {
      const updated = data.schedule.map(s =>
        s.id === editingId ? { ...s, ...form } : s
      )
      setData({ ...data, schedule: updated })
      setEditingId(null)
    } else {
      const newSession = {
        id: generateId('SCH'),
        date: new Date().toISOString().split('T')[0],
        ...form
      }
      setData({ ...data, schedule: [...data.schedule, newSession] })
    }
    setShowForm(false)
    setForm({
      studentId: '', sessionType: '', date: '', duration: '1',
      topic: '', attendance: 'Present', notes: ''
    })
  }

  const handleEdit = (id) => {
    const session = data.schedule.find(s => s.id === id)
    if (session) {
      setForm({
        studentId: session.studentId,
        sessionType: session.sessionType || session.title || '',
        date: session.date || '',
        duration: session.duration || '1',
        topic: session.topic || session.location || '',
        attendance: session.attendance || 'Present',
        notes: session.notes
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
    const remaining = data.schedule.filter(s => s.id !== deleteId)
    setData({ ...data, schedule: remaining })
    setShowDeleteConfirm(false)
    setDeleteId(null)
  }

  const sessionTypeColor = (type) => {
    if (type === 'Private') return 'primary'
    if (type === 'Group') return 'secondary'
    return 'info'
  }

  return (
    <section className="schedule-page">
      <div className="schedule-container">
        <h1>Session Schedule</h1>

        {/* Form Modal */}
        {showForm && (
          <div className="form-overlay">
            <div className="form-card">
              <h2>{editingId ? 'Edit Session' : 'Add New Session'}</h2>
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
                  type="text"
                  placeholder="Session Type"
                  value={form.sessionType}
                  onChange={(e) => setForm({ ...form, sessionType: e.target.value })}
                />
                <Input
                  type="date"
                  placeholder="Date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                />
                <Input
                  type="number"
                  placeholder="Duration (hours)"
                  value={form.duration}
                  onChange={(e) => setForm({ ...form, duration: e.target.value })}
                />
                <Input
                  type="text"
                  placeholder="Topic"
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                />
                <Select
                  value={form.attendance}
                  onChange={(e) => setForm({ ...form, attendance: e.target.value })}
                >
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                  <option value="Late">Late</option>
                </Select>
                <Input
                  type="textarea"
                  placeholder="Notes"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
                <div className="form-actions">
                  <Button type="submit" className="btn-primary">
                    {editingId ? 'Update' : 'Add Session'}
                  </Button>
                  <Button
                    type="button"
                    onClick={() => {
                      setShowForm(false)
                      setForm({
                        studentId: '', sessionType: '', date: '', duration: '1',
                        topic: '', attendance: 'Present', notes: ''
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
            Add New Session
          </Button>
        </div>

        {/* Sessions Table */}
        <div className="table-responsive">
          <Table>
            <thead>
              <tr>
                <th>Student / Enrolled</th>
                <th>Session Type</th>
                <th>Day / Date</th>
                <th>Time / Duration</th>
                <th>Topic / Location</th>
                <th>Attendance</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.schedule.map((session) => (
                <tr key={session.id}>
                  <td>
                    <span>{students.find(s => s.id === session.studentId)?.name || `${session.enrolled ?? "—"} enrolled`}</span>
                  </td>
                  <td>
                    <Badge color={sessionTypeColor(session.sessionType || session.title || 'Session')}>
                      {session.sessionType || session.title || 'Session'}
                    </Badge>
                  </td>
                  <td>
                    <span>{session.date ? new Date(session.date).toLocaleDateString() : [session.day, session.time].filter(Boolean).join(" ") || "—"}</span>
                  </td>
                  <td>
                    <span>{session.duration ? `${session.duration}h` : session.time || "—"}</span>
                  </td>
                  <td>
                    <span>{session.topic || session.location || '—'}</span>
                  </td>
                  <td>
                    <span>{session.attendance || 'Scheduled'}</span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        onClick={() => handleEdit(session.id)}
                        className="btn-action edit"
                        title="Edit"
                        aria-label={`Edit session ${session.id}`}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(session.id)}
                        className="btn-action delete"
                        title="Delete"
                        aria-label={`Delete session ${session.id}`}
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