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

export default function IncidentsPage() {
  const { data, setData } = useData()

  const students = data.students
  const [form, setForm] = useState({
    studentId: '',
    type: '',
    description: '',
    date: '',
    resolved: false,
    resolutionNotes: ''
  })
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [deleteId, setDeleteId] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingId) {
      const updated = data.incidents.map(i =>
        i.id === editingId ? { ...i, ...form } : i
      )
      setData({ ...data, incidents: updated })
      setEditingId(null)
    } else {
      const newIncident = {
        id: generateId('INC'),
        date: new Date().toISOString().split('T')[0],
        ...form
      }
      setData({ ...data, incidents: [...data.incidents, newIncident] })
    }
    setShowForm(false)
    setForm({
      studentId: '', type: '', description: '', date: '',
      resolved: false, resolutionNotes: ''
    })
  }

  const handleEdit = (id) => {
    const incident = data.incidents.find(i => i.id === id)
    if (incident) {
      setForm({
        studentId: incident.studentId,
        type: incident.type,
        description: incident.description,
        date: incident.date,
        resolved: incident.resolved,
        resolutionNotes: incident.resolutionNotes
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
    const remaining = data.incidents.filter(i => i.id !== deleteId)
    setData({ ...data, incidents: remaining })
    setShowDeleteConfirm(false)
    setDeleteId(null)
  }

  const typeColor = (type) => {
    if (type === 'Safety') return 'danger'
    if (type === 'Behavior') return 'warning'
    if (type === 'Equipment') return 'info'
    return 'primary'
  }

  const resolvedColor = (resolved) => {
    return resolved ? 'success' : 'warning'
  }

  return (
    <section className="incidents-page">
      <div className="incidents-container">
        <h1>Incidents Report</h1>

        {/* Form Modal */}
        {showForm && (
          <div className="form-overlay">
            <div className="form-card">
              <h2>{editingId ? 'Edit Incident' : 'Add New Incident'}</h2>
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
                  placeholder="Type"
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                />
                <Input
                  type="textarea"
                  placeholder="Description"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  required
                />
                <Input
                  type="date"
                  placeholder="Date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                />
                <Select
                  value={form.resolved}
                  onChange={(e) => setForm({ ...form, resolved: e.target.value === 'true' })}
                >
                  <option value="false">No</option>
                  <option value="true">Yes</option>
                </Select>
                <Input
                  type="textarea"
                  placeholder="Resolution Notes"
                  value={form.resolutionNotes}
                  onChange={(e) => setForm({ ...form, resolutionNotes: e.target.value })}
                />
                <div className="form-actions">
                  <Button type="submit" className="btn-primary">
                    {editingId ? 'Update' : 'Add Incident'}
                  </Button>
                  <Button
                    type="button"
                    onClick={() => {
                      setShowForm(false)
                      setForm({
                        studentId: '', type: '', description: '', date: '',
                        resolved: false, resolutionNotes: ''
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
            Add New Incident
          </Button>
        </div>

        {/* Incidents Table */}
        <div className="table-responsive">
          <Table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Type</th>
                <th>Description</th>
                <th>Date</th>
                <th>Resolved</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.incidents.map((incident) => (
                <tr key={incident.id}>
                  <td>
                    <span>{students.find(s => s.id === incident.studentId)?.name || 'N/A'}</span>
                  </td>
                  <td>
                    <Badge color={typeColor(incident.type)}>
                      {incident.type}
                    </Badge>
                  </td>
                  <td>
                    <span>{incident.description}</span>
                  </td>
                  <td>
                    <span>{new Date(incident.date).toLocaleDateString()}</span>
                  </td>
                  <td>
                    <Badge color={resolvedColor(incident.resolved)}>
                      {incident.resolved ? 'Resolved' : 'Open'}
                    </Badge>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        onClick={() => handleEdit(incident.id)}
                        className="btn-action edit"
                        title="Edit"
                        aria-label={`Edit incident ${incident.id}`}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(incident.id)}
                        className="btn-action delete"
                        title="Delete"
                        aria-label={`Delete incident ${incident.id}`}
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