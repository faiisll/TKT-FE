const TextArea = ({ label, error, ...props }) => {
  return (
    <div className="form-group">
      {label && <label className="form-label">{label}</label>}
      <textarea
        className={`form-textarea ${error ? 'input-error' : ''}`}
        rows="4"
        {...props}
      />
      {error && <span className="error-text">{error}</span>}
    </div>
  );
};

export default TextArea;
