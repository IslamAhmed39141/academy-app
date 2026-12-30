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

export default function LeadsPage() {
  const { data, setData } = useData()

  const students = data.students
  const [form, setForm] = useState({
    studentId: '',
    source: '',
    contactName: '',
    contactPhone: '',
    contactEmail: '',
    status: 'New',
    notes: '',
    assignedTo: ''
  })
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [deleteId, setDeleteId] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingId) {
      const updated = data.leads.map(l =>
        l.id === editingId ? { ...l, ...form } : l
      )
      setData({ ...data, leads: updated })
      setEditingId(null)
    } else {
      const newLead = {
        id: generateId('LD'),
        date: new Date().toISOString().split('T')[0],
        ...form
      }
      setData({ ...data, leads: [...data.leads, newLead] })
    }
    setShowForm(false)
    setForm({
      studentId: '', source: '', contactName: '', contactPhone: '',
      contactEmail: '', status: 'New', notes: '', assignedTo: ''
    })
  }

  const handleEdit = (id) => {
    const lead = data.leads.find(l => l.id === id)
    if (lead) {
      setForm({
        studentId: lead.studentId,
        source: lead.source,
        contactName: lead.contactName,
        contactPhone: lead.contactPhone,
        contactEmail: lead.contactEmail,
        status: lead.status,
        notes: lead.notes,
        assignedTo: lead.assignedTo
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
    const remaining = data.leads.filter(l => l.id !== deleteId)
    setData({ ...data, leads: remaining })
    setShowDeleteConfirm(false)
    setDeleteId(null)
  }

  const statusColor = (status) => {
    if (status === 'Converted') return 'success'
    if (status === 'Qualified') return 'primary'
    if (status === 'New') return 'warning'
    return 'info'
  }

  const sourceColor = (source) => {
    if (source === 'Referral') return 'primary'
    if (source === 'Walk-in') return 'secondary'
    if (source === 'Online') return 'info'
    return 'warning'
  }

  return (
    <section className="leads-page">
      <div className="leads-container">
        <h1>Leads Management</h1>

        {/* Form Modal */}
        {showForm && (
          <div className="form-overlay">
            <div className="form-card">
              <h2>{editingId ? 'Edit Lead' : 'Add New Lead'}</h2>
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
                  placeholder="Source"
                  value={form.source}
                  onChange={(e) => setForm({ ...form, source: e.target.value })}
                />
                <Input
                  type="text"
                  placeholder="Contact Name"
                  value={form.contactName}
                  onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                />
                <Input
                  type="tel"
                  placeholder="Contact Phone"
                  value={form.contactPhone}
                  onChange={(e) => setForm({ ...form, contactPhone: e.target.value })}
                />
                <Input
                  type="email"
                  placeholder="Contact Email"
                  value={form.contactEmail}
                  onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
                />
                <Select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  <option value="New">New</option>
                  <option value="Qualified">Qualified</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Converted">Converted</option>
                </Select>
                <Input
                  type="text"
                  placeholder="Assigned To"
                  value={form.assignedTo}
                  onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
                />
                <Input
                  type="textarea"
                  placeholder="Notes"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
                <div className="form-actions">
                  <Button type="submit" className="btn-primary">
                    {editingId ? 'Update' : 'Add Lead'}
                  </Button>
                  <Button
                    type="button"
                    onClick={() => {
                      setShowForm(false)
                      setForm({
                        studentId: '', source: '', contactName: '', contactPhone: '',
                        contactEmail: '', status: 'New', notes: '', assignedTo: ''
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
            Add New Lead
          </Button>
        </div>

        {/* Leads Table */}
        <div className="table-responsive">
          <Table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Source</th>
                <th>Contact Name</th>
                <th>Contact Phone</th>
                <th>Contact Email</th>
                <th>Status</th>
                <th>Assigned To</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.leads.map((lead) => (
                <tr key={lead.id}>
                  <td>
                    <span>{students.find(s => s.id === lead.studentId)?.name || 'N/A'}</span>
                  </td>
                  <td>
                    <Badge color={sourceColor(lead.source)}>
                      {lead.source}
                    </Badge>
                  </td>
                  <td>
                    <span>{lead.contactName}</span>
                  </td>
                  <td>
                    <span>{lead.contactPhone}</span>
                  </td>
                  <td>
                    <span>{lead.contactEmail}</span>
                  </td>
                  <td>
                    <Badge color={statusColor(lead.status)}>
                      {lead.status}
                    </Badge>
                  </td>
                  <td>
                    <span>{lead.assignedTo || '—'}</span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        onClick={() => handleEdit(lead.id)}
                        className="btn-action edit"
                        title="Edit"
                        aria-label={`Edit lead ${lead.id}`}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(lead.id)}
                        className="btn-action delete"
                        title="Delete"
                        aria-label={`Delete lead ${lead.id}`}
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