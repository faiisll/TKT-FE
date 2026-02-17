const Button = ({ children, variant = 'primary', isLoading, ...props }) => {
  return (
    <button
      className={`btn btn-${variant} ${isLoading ? 'btn-loading' : ''}`}
      disabled={isLoading}
      {...props}
    >
      {isLoading ? (
        <>
          <svg viewBox="0 0 24 24" fill="none" style={{ width: 16, height: 16 }} className="spinner">
            <circle cx="12" cy="12" r="10" strokeWidth="2" stroke="currentColor" strokeOpacity="0.25" />
            <path d="M12 2C17.5228 2 22 6.47715 22 12" strokeWidth="2" strokeLinecap="round" stroke="currentColor" />
          </svg>
          Checking...
        </>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
