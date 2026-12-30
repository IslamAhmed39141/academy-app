import { useState } from 'react'
import { useData } from '../hooks/useData'
import {
  generateId, formatCurrency
} from '../data/academyData'
import {
  Card, Table,
  Button, Input, Select,
  Badge
} from '../components/common'
import ConfirmDialog from '../components/common/ConfirmDialog.jsx'

export default function ExpensesPage() {
  const { data, setData } = useData()

  const students = data.students
  const [form, setForm] = useState({
    category: '',
    amount: '',
    date: '',
    studentId: '',
    description: '',
    paymentMethod: 'Cash'
  })
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [deleteId, setDeleteId] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingId) {
      const updated = data.expenses.map(e =>
        e.id === editingId ? { ...e, ...form } : e
      )
      setData({ ...data, expenses: updated })
      setEditingId(null)
    } else {
      const newExpense = {
        id: generateId('EXP'),
        date: new Date().toISOString().split('T')[0],
        ...form
      }
      setData({ ...data, expenses: [...data.expenses, newExpense] })
    }
    setShowForm(false)
    setForm({
      category: '', amount: '', date: '', studentId: '',
      description: '', paymentMethod: 'Cash'
    })
  }

  const handleEdit = (id) => {
    const expense = data.expenses.find(e => e.id === id)
    if (expense) {
      setForm({
        category: expense.category,
        amount: expense.amount,
        date: expense.date,
        studentId: expense.studentId,
        description: expense.description,
        paymentMethod: expense.paymentMethod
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
    const remaining = data.expenses.filter(e => e.id !== deleteId)
    setData({ ...data, expenses: remaining })
    setShowDeleteConfirm(false)
    setDeleteId(null)
  }

  const categoryColor = (cat) => {
    if (cat === 'Facility') return 'primary'
    if (cat === 'Equipment') return 'secondary'
    if (cat === 'Training') return 'info'
    return 'warning'
  }

  const totalExpenses = data.expenses
    .reduce((sum, e) => sum + (Number(e.amount) || 0), 0)

  return (
    <section className="expenses-page">
      <div className="expenses-container">
        <h1>Expenses Tracking</h1>

        {/* Form Modal */}
        {showForm && (
          <div className="form-overlay">
            <div className="form-card">
              <h2>{editingId ? 'Edit Expense' : 'Add New Expense'}</h2>
              <form onSubmit={handleSubmit}>
                <Select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  <option value="">Select Category</option>
                  <option value="Facility">Facility</option>
                  <option value="Equipment">Equipment</option>
                  <option value="Training">Training</option>
                  <option value="Administrative">Administrative</option>
                  <option value="Other">Other</option>
                </Select>
                <Input
                  type="number"
                  placeholder={`Amount (${data.settings?.currency || 'EGP'})`}
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  required
                />
                <Input
                  type="date"
                  placeholder="Date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                />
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
                  type="textarea"
                  placeholder="Description"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
                <Select
                  value={form.paymentMethod}
                  onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
                >
                  <option value="Cash">Cash</option>
                  <option value="Card">Card</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                </Select>
                <div className="form-actions">
                  <Button type="submit" className="btn-primary">
                    {editingId ? 'Update' : 'Add Expense'}
                  </Button>
                  <Button
                    type="button"
                    onClick={() => {
                      setShowForm(false)
                      setForm({
                        category: '', amount: '', date: '', studentId: '',
                        description: '', paymentMethod: 'Cash'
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
            Add New Expense
          </Button>
          <div className="total-expenses">
            <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-4z"></path>
              <line x1="10" y1="2" x2="10" y2="6"></line>
              <line x1="14" y1="2" x2="14" y2="6"></line>
            </svg>
            <span>{formatCurrency(totalExpenses, data.settings?.currency)}</span>
          </div>
        </div>

        {/* Expenses Table */}
        <div className="table-responsive">
          <Table>
            <thead>
              <tr>
                <th>Category</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Student</th>
                <th>Description</th>
                <th>Payment Method</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.expenses.map((expense) => (
                <tr key={expense.id}>
                  <td>
                    <Badge color={categoryColor(expense.category)}>
                      {expense.category}
                    </Badge>
                  </td>
                  <td>
                    <span>{formatCurrency(expense.amount, data.settings?.currency)}</span>
                  </td>
                  <td>
                    <span>{new Date(expense.date).toLocaleDateString()}</span>
                  </td>
                  <td>
                    <span>{students.find(s => s.id === expense.studentId)?.name || 'N/A'}</span>
                  </td>
                  <td>
                    <span>{expense.description || '—'}</span>
                  </td>
                  <td>
                    <span>{expense.paymentMethod}</span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        onClick={() => handleEdit(expense.id)}
                        className="btn-action edit"
                        title="Edit"
                        aria-label={`Edit expense ${expense.id}`}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(expense.id)}
                        className="btn-action delete"
                        title="Delete"
                        aria-label={`Delete expense ${expense.id}`}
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
