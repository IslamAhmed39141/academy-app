import './AlertCard.css'

export default function AlertCard({ className, children, title }) {
  return (
    <div className={`alert-card ${className || ''}`}>
      {title && <div className="alert-card-title">{title}</div>}
      {children}
    </div>
  )
}