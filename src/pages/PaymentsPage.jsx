import { useState } from 'react'
import { useData } from '../hooks/useData'
import {
  calculatePaymentStatus, calculateBalance,
  generateId, formatCurrency
} from '../data/academyData'
import {
  Card, Table,
  Button, Input, Select,
  Badge, Alert
} from '../components/common'
import ConfirmDialog from '../components/common/ConfirmDialog.jsx'

export default function PaymentsPage() {
  const { data, setData } = useData()

  const students = data.students
  const [form, setForm] = useState({
    studentId: '',
    amount: '',
    paymentDate: '',
    method: 'Cash',
    status: 'Pending',
    transactionId: '',
    notes: ''
  })
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [deleteId, setDeleteId] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingId) {
      const updated = data.payments.map(p =>
        p.id === editingId ? { ...p, ...form } : p
      )
      setData({ ...data, payments: updated })
      setEditingId(null)
    } else {
      const newPayment = {
        id: generateId('PAY'),
        paymentDate: new Date().toISOString().split('T')[0],
        ...form
      }
      setData({ ...data, payments: [...data.payments, newPayment] })
    }
    setShowForm(false)
    setForm({
      studentId: '', amount: '', paymentDate: '', method: 'Cash',
      status: 'Pending', transactionId: '', notes: ''
    })
  }

  const handleEdit = (id) => {
    const payment = data.payments.find(p => p.id === id)
    if (payment) {
      setForm({
        studentId: payment.studentId,
        amount: payment.amount,
        paymentDate: payment.paymentDate || new Date(payment.date).toISOString().slice(0, 10),
        method: payment.method,
        status: payment.status,
        transactionId: payment.transactionId,
        notes: payment.notes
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
    const remaining = data.payments.filter(p => p.id !== deleteId)
    setData({ ...data, payments: remaining })
    setShowDeleteConfirm(false)
    setDeleteId(null)
  }

  const statusColor = (status) => {
    if (status === 'Paid') return 'success'
    if (status === 'Pending') return 'warning'
    return 'danger'
  }

  const methodColor = (method) => {
    if (method === 'Cash') return 'primary'
    if (method === 'Card') return 'secondary'
    return 'info'
  }

  // Calculate totals
  const totalCollected = data.payments
    .filter(p => p.status === 'Paid')
    .reduce((sum, p) => sum + (Number(p.amount) || 0), 0)

  const totalPending = data.payments
    .filter(p => p.status === 'Pending')
    .reduce((sum, p) => sum + (Number(p.amount) || 0), 0)

  return (
    <section className="payments-page">
      <div className="payments-container">
        <h1>Payments Management</h1>

        {/* Form Modal */}
        {showForm && (
          <div className="form-overlay">
            <div className="form-card">
              <h2>{editingId ? 'Edit Payment' : 'Add New Payment'}</h2>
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
                  type="number"
                  placeholder="Amount"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  required
                />
                <Input
                  type="date"
                  placeholder="Payment Date"
                  value={form.paymentDate}
                  onChange={(e) => setForm({ ...form, paymentDate: e.target.value })}
                />
                <Select
                  value={form.method}
                  onChange={(e) => setForm({ ...form, method: e.target.value })}
                >
                  <option value="Cash">Cash</option>
                  <option value="Card">Card</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Mobile">Mobile</option>
                </Select>
                <Select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  <option value="Pending">Pending</option>
                  <option value="Paid">Paid</option>
                  <option value="Overdue">Overdue</option>
                </Select>
                <Input
                  type="text"
                  placeholder="Transaction ID"
                  value={form.transactionId}
                  onChange={(e) => setForm({ ...form, transactionId: e.target.value })}
                />
                <Input
                  type="textarea"
                  placeholder="Notes"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
                <div className="form-actions">
                  <Button type="submit" className="btn-primary">
                    {editingId ? 'Update' : 'Add Payment'}
                  </Button>
                  <Button
                    type="button"
                    onClick={() => {
                      setShowForm(false)
                      setForm({
                        studentId: '', amount: '', paymentDate: '', method: 'Cash',
                        status: 'Pending', transactionId: '', notes: ''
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
            Add New Payment
          </Button>
          {data.payments.length > 0 && (
            <div className="totals-bar">
              <div className="total-item">
                <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                </svg>
                <span>{formatCurrency(totalCollected, data.settings?.currency)}</span>
              </div>
              <div className="total-item">
                <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M13 2L3 6V14a6 6 0 0 0 6 6h6a6 6 0 0 0 6-2V6l-7-4z"></path>
                </svg>
                <span>{formatCurrency(totalPending, data.settings?.currency)} Pending</span>
              </div>
            </div>
          )}
        </div>

        {/* Payments Table */}
        <div className="table-responsive">
          <Table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Method</th>
                <th>Status</th>
                <th>Transaction ID</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.payments.map((payment) => (
                <tr key={payment.id}>
                  <td>
                    <span>{students.find(s => s.id === payment.studentId)?.name || 'N/A'}</span>
                  </td>
                  <td>
                    <span>{formatCurrency(payment.amount, data.settings?.currency)}</span>
                  </td>
                  <td>
                    <span>{new Date(payment.paymentDate || payment.date).toLocaleDateString()}</span>
                  </td>
                  <td>
                    <Badge color={methodColor(payment.method)}>
                      {payment.method}
                    </Badge>
                  </td>
                  <td>
                    <Badge color={statusColor(payment.status)}>
                      {payment.status}
                    </Badge>
                  </td>
                  <td>
                    <span>{payment.transactionId || 'N/A'}</span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        onClick={() => handleEdit(payment.id)}
                        className="btn-action edit"
                        title="Edit"
                        aria-label={`Edit payment ${payment.id}`}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(payment.id)}
                        className="btn-action delete"
                        title="Delete"
                        aria-label={`Delete payment ${payment.id}`}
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
