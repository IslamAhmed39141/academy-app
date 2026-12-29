import './Button.css'

export default function Button({ type, className, children, onClick, ...props }) {
  return (
    <button
      type={type}
      className={`button ${className || ''}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  )
}