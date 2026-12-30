import './KPICard.css'

export default function KPICard({ title, value, trend, color, subtitle }) {
  return (
    <div className={`kpi-card kpi-${color || 'default'}`}>
      <div className="kpi-title">{title}</div>
      <div className="kpi-value">{value}</div>
      {trend && <div className="kpi-trend">{trend}</div>}
      {subtitle && <div className="kpi-subtitle">{subtitle}</div>}
    </div>
  )
}
