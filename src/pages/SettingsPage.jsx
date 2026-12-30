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

export default function SettingsPage() {
  const { data, setData } = useData()

  // Settings defaults
  const defaultSettings = {
    academyName: 'Academy of Sports',
    address: '',
    phone: '',
    email: '',
    website: '',
    currency: 'EGP',
    openingHours: '9:00 AM - 9:00 PM',
    emergencyContact: '',
    membershipDuration: '3',
    packagePrices: { Premium: 500, Standard: 350, Trial: 100 },
    autoRenew: 'true',
    notificationEmail: 'true',
    smsNotifications: 'false'
  }

  const [form, setForm] = useState(() => ({ ...defaultSettings }))
  const [showForm, setShowForm] = useState(false)
  const [showResetConfirm, setShowResetConfirm] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setData({ ...data, settings: form })
    setShowForm(false)
  }

  const handleReset = () => {
    setShowResetConfirm(true)
  }
  const confirmReset = () => {
    setForm({ ...defaultSettings })
    setData({ ...data, settings: { ...defaultSettings } })
    setShowResetConfirm(false)
    setShowForm(false)
  }

  const exportBackup = () => {
    const backup = new Blob([JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), data }, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(backup)
    const link = document.createElement('a')
    link.href = url
    link.download = `academy-backup-${new Date().toISOString().slice(0, 10)}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <section className="settings-page">
      <div className="settings-container">
        <h1>Academy Settings</h1>
        <div className="toolbar">
          <Button type="button" onClick={exportBackup}>Download Data Backup</Button>
          <Button
            className="btn-add"
            onClick={() => {
              setForm({ ...defaultSettings, ...data.settings })
              setShowForm(true)
            }}
          >
            Edit Settings
          </Button>
        </div>

        <div className="settings-summary" aria-live="polite">
          <div><span>Academy</span><strong>{data.settings?.academyName || defaultSettings.academyName}</strong></div>
          <div><span>Currency</span><strong>{data.settings?.currency || defaultSettings.currency}</strong></div>
          <div><span>Opening Hours</span><strong>{data.settings?.openingHours || defaultSettings.openingHours}</strong></div>
          <div><span>Contact</span><strong>{data.settings?.phone || data.settings?.email || 'Not configured'}</strong></div>
        </div>

        {/* Form Modal */}
        {showForm && (
          <div className="form-overlay">
            <div className="form-card">
              <h2>Academy Configuration</h2>
              <form onSubmit={handleSubmit}>
                <Input
                  type="text"
                  placeholder="Academy Name"
                  value={form.academyName}
                  onChange={(e) => setForm({ ...form, academyName: e.target.value })}
                  required
                />
                <Input
                  type="text"
                  placeholder="Address"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                />
                <Input
                  type="tel"
                  placeholder="Phone"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
                <Input
                  type="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                <Input
                  type="url"
                  placeholder="Website"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
                <Select
                  value={form.currency}
                  onChange={(e) => setForm({ ...form, currency: e.target.value })}
                >
                  <option value="EGP">EGP (Egyptian Pound)</option>
                  <option value="USD">USD (US Dollar)</option>
                  <option value="SAR">SAR (Saudi Riyal)</option>
                  <option value="AED">AED (UAE Dirham)</option>
                </Select>
                <Input
                  type="text"
                  placeholder="Opening Hours"
                  value={form.openingHours}
                  onChange={(e) => setForm({ ...form, openingHours: e.target.value })}
                />
                <Input
                  type="text"
                  placeholder="Emergency Contact"
                  value={form.emergencyContact}
                  onChange={(e) => setForm({ ...form, emergencyContact: e.target.value })}
                />
                <Input
                  type="number"
                  placeholder="Membership Duration (months)"
                  value={form.membershipDuration}
                  onChange={(e) => setForm({ ...form, membershipDuration: e.target.value })}
                  min="1"
                />
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder={`Standard Monthly Price (${form.currency})`}
                  value={form.packagePrices?.Standard ?? 350}
                  onChange={(e) => setForm({ ...form, packagePrices: { ...form.packagePrices, Standard: e.target.value } })}
                />
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder={`Premium Monthly Price (${form.currency})`}
                  value={form.packagePrices?.Premium ?? 500}
                  onChange={(e) => setForm({ ...form, packagePrices: { ...form.packagePrices, Premium: e.target.value } })}
                />
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder={`Trial Monthly Price (${form.currency})`}
                  value={form.packagePrices?.Trial ?? 100}
                  onChange={(e) => setForm({ ...form, packagePrices: { ...form.packagePrices, Trial: e.target.value } })}
                />
                <Select
                  value={form.autoRenew}
                  onChange={(e) => setForm({ ...form, autoRenew: e.target.value })}
                >
                  <option value="true">Auto-Renew On</option>
                  <option value="false">Auto-Renew Off</option>
                </Select>
                <Select
                  value={form.notificationEmail}
                  onChange={(e) => setForm({ ...form, notificationEmail: e.target.value })}
                >
                  <option value="true">Email Notifications On</option>
                  <option value="false">Email Notifications Off</option>
                </Select>
                <Select
                  value={form.smsNotifications}
                  onChange={(e) => setForm({ ...form, smsNotifications: e.target.value })}
                >
                  <option value="true">SMS Notifications On</option>
                  <option value="false">SMS Notifications Off</option>
                </Select>
                <div className="form-actions">
                  <Button type="submit" className="btn-primary">
                    Save Settings
                  </Button>
                  <Button
                    type="button"
                    onClick={() => handleReset()}
                  >
                    Reset
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Reset confirmation */}
        {showResetConfirm && (
          <div className="form-overlay">
            <div className="form-card">
              <h2>Reset All Settings</h2>
              <p>Are you sure you want to reset all settings to default?</p>
              <div className="form-actions">
                <Button
                  type="button"
                  onClick={() => confirmReset()}
                  className="btn-primary"
                >
                  Yes, Reset
                </Button>
                <Button
                  type="button"
                  onClick={() => setShowResetConfirm(false)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Quick stats about settings */}
        <div className="quick-stats">
          <div className="stat-box">
            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M12 22s8-4 8-10V5l-8-5-8 5v7c0 6 8 10 8 10z"></path>
            </svg>
            <div>
              <div className="stat-value">1</div>
              <div className="stat-label">Settings Group</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
