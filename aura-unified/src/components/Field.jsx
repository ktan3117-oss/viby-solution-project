// A labelled text box with an icon on the left and its error message below.
export default function Field({ id, label, icon: Icon, error, children, after }) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <div className="box">
        <Icon className="box-icon" />
        {children}
        {after}
      </div>
      <p className="error" id={`${id}-error`} role="alert">{error}</p>
    </div>
  );
}
