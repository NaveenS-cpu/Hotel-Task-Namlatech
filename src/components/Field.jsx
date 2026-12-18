function Field({ label, name, error, ...props }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} {...props} />
      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default Field;
