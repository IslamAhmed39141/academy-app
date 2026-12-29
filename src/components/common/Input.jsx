import './Input.css'

export default function Input({ type, placeholder, value, onChange, required, ...props }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      className="input"
      {...props}
    />
  )
}