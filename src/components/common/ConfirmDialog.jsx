export default function ConfirmDialog({ open, title = 'Confirm deletion', message = 'This record will be removed from this browser.', onConfirm, onCancel }) {
  if (!open) return null
  return (
    <div className="form-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onCancel() }}>
      <section className="form-card confirm-dialog" role="alertdialog" aria-modal="true" aria-labelledby="confirm-dialog-title">
        <h2 id="confirm-dialog-title">{title}</h2>
        <p>{message}</p>
        <div className="form-actions">
          <button type="button" className="button btn-danger" onClick={onConfirm}>Delete</button>
          <button type="button" className="button" onClick={onCancel}>Cancel</button>
        </div>
      </section>
    </div>
  )
}
