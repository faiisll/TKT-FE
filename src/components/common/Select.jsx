const Select = ({ label, error, children, ...props }) => {
  return (
    <div className="form-group">
      {label && <label className="form-label">{label}</label>}
      <select
        className={`form-select ${error ? 'input-error' : ''}`}
        {...props}
      >
        {children}
      </select>
      {error && <span className="error-text">{error}</span>}
    </div>
  );
};

export default Select;
