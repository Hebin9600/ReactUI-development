const InputField = ({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  error,
  maxLength,
}) => (
  <div className="mb-3">
    <label htmlFor={id} className="form-label">
      {label}
    </label>
    <input
      id={id}
      type={type}
      className={`form-control ${error ? "is-invalid" : ""}`}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      maxLength={maxLength}
    />
    {error ? <div className="invalid-feedback">{error}</div> : null}
  </div>
);

export default InputField;
