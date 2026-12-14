// Satu kolom formulir: label, input/select (children), dan pesan error
export default function Field({ label, error, wajib = false, hint, children }) {
  return (
    <label className={`field ${error ? 'invalid' : ''}`}>
      <span>{label} {wajib && <i className="wajib">*</i>}</span>
      {children}
      {hint && !error && <small className="hint">{hint}</small>}
      {error && <small className="pesan-error">{error}</small>}
    </label>
  );
}
