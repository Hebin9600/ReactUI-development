const Button = ({ children, onClick, type = "button", variant = "primary", disabled, className = "" }) => (
  <button type={type} className={`btn btn-${variant} w-100 ${className}`} onClick={onClick} disabled={disabled}>
    {children}
  </button>
);

export default Button;
