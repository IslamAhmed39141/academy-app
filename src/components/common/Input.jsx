import './Input.css'

export default function Input({ type, placeholder, value, onChange, required, ...props }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      min={type === 'number' ? 0 : undefined}
      className="input"
      {...props}
    />
  )
}
