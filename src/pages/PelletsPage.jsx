import { useState } from 'react'
import { useData } from '../hooks/useData'
import {
  generateId
} from '../data/academyData'
import {
  Card, Table,
  Button, Input, Select,
  Badge, Alert
} from '../components/common'
import ConfirmDialog from '../components/common/ConfirmDialog.jsx'

export default function PelletsPage() {
  const { data, setData } = useData()

  const students = data.students
  const [form, setForm] = useState({
    itemName: '',
    quantity: '1',
    unit: 'pieces',
    minStock: '5',
    notes: ''
  })
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [deleteId, setDeleteId] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingId) {
      const updated = data.pellets.map(p =>
        p.id === editingId ? { ...p, ...form } : p
      )
      setData({ ...data, pellets: updated })
      setEditingId(null)
    } else {
      const newItem = {
        id: generateId('PEL'),
        ...form
      }
      setData({ ...data, pellets: [...data.pellets, newItem] })
    }
    setShowForm(false)
    setForm({
      itemName: '', quantity: '1', unit: 'pieces', minStock: '5', notes: ''
    })
  }

  const handleEdit = (id) => {
    const item = data.pellets.find(p => p.id === id)
    if (item) {
      setForm({
        itemName: item.itemName,
        quantity: item.quantity,
        unit: item.unit,
        minStock: item.minStock,
        notes: item.notes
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
    const remaining = data.pellets.filter(p => p.id !== deleteId)
    setData({ ...data, pellets: remaining })
    setShowDeleteConfirm(false)
    setDeleteId(null)
  }

  // Calculate total stock and low stock alerts
  const totalStock = data.pellets.reduce((sum, p) => sum + (Number(p.currentStock ?? p.quantity) || 0), 0)
  const lowStockItems = data.pellets.filter(p =>
    parseInt(p.quantity) <= parseInt(p.minStock)
  )

  return (
    <section className="pellets-page">
      <div className="pellets-container">
        <h1>Pellets Inventory</h1>

        {/* Form Modal */}
        {showForm && (
          <div className="form-overlay">
            <div className="form-card">
              <h2>{editingId ? 'Edit Item' : 'Add New Item'}</h2>
              <form onSubmit={handleSubmit}>
                <Input
                  type="text"
                  placeholder="Item Name"
                  value={form.itemName}
                  onChange={(e) => setForm({ ...form, itemName: e.target.value })}
                  required
                />
                <Input
                  type="number"
                  placeholder="Quantity"
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                  min="0"
                />
                <Select
                  value={form.unit}
                  onChange={(e) => setForm({ ...form, unit: e.target.value })}
                >
                  <option value="pieces">pieces</option>
                  <option value="kg">kg</option>
                  <option value="units">units</option>
                </Select>
                <Input
                  type="number"
                  placeholder="Min Stock"
                  value={form.minStock}
                  onChange={(e) => setForm({ ...form, minStock: e.target.value })}
                  min="0"
                />
                <Input
                  type="textarea"
                  placeholder="Notes"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
                <div className="form-actions">
                  <Button type="submit" className="btn-primary">
                    {editingId ? 'Update' : 'Add Item'}
                  </Button>
                  <Button
                    type="button"
                    onClick={() => {
                      setShowForm(false)
                      setForm({
                        itemName: '', quantity: '1', unit: 'pieces', minStock: '5', notes: ''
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
            Add New Item
          </Button>
          {lowStockItems.length > 0 && (
            <Alert variant="warning">
              ⚠️ {lowStockItems.length} item(s) below minimum stock level
            </Alert>
          )}
        </div>

        {/* Pellets Table */}
        <div className="table-responsive">
          <Table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Quantity</th>
                <th>Unit</th>
                <th>Min Stock</th>
                <th>Total Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.pellets.map((item) => (
                <tr key={item.id}>
                  <td>
                    <span>{item.itemName}</span>
                  </td>
                  <td>
                    <span>{item.quantity}</span>
                  </td>
                  <td>
                    <span>{item.unit}</span>
                  </td>
                  <td>
                    <span>{item.minStock}</span>
                  </td>
                  <td>
                    <span>{totalStock}</span>
                  </td>
                  <td>
                    {parseInt(item.quantity) <= parseInt(item.minStock) ? (
                      <Badge color="warning">Low Stock</Badge>
                    ) : (
                      <Badge color="success">OK</Badge>
                    )}
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        onClick={() => handleEdit(item.id)}
                        className="btn-action edit"
                        title="Edit"
                        aria-label={`Edit pellet item ${item.id}`}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="btn-action delete"
                        title="Delete"
                        aria-label={`Delete pellet item ${item.id}`}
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
