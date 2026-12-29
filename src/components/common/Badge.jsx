import './Badge.css'

export default function Badge({ color, children }) {
  const colors = {
    primary: '#1e3a5f',
    secondary: '#e53e3e',
    success: '#38a169',
    warning: '#f59e0b',
    danger: '#ef4444',
    info: '#3b82f3',
  }
  const bgColor = colors[color] || '#6b7280'

  return (
    <span className={`badge badge-${bgColor}`}>
      {children}
    </span>
  )
}