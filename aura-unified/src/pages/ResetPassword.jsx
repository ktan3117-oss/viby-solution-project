import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout.jsx';
import { Eye } from '../components/Icons.jsx';
import { resetPassword } from '../api.js';

// Step 3 of a password reset, opened after the OTP page has checked the code.
export default function ResetPassword() {
  const navigate = useNavigate();
  const account = useLocation().state;
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState({});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  // Without a checked code there is nothing to reset.
  if (!account?.email || !(account.resetToken || account.done)) return <Navigate to="/forgot-password" replace />;
  const { email, role, resetToken, done } = account;

  const submit = async (e) => {
    e.preventDefault();
    setStatus('');
    const found = {};
    if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
      found.password = 'Use 8 or more characters with a letter and a number.';
    }
    if (!confirm) found.confirm = 'Enter the password again.';
    else if (confirm !== password) found.confirm = 'The passwords do not match.';
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) { document.getElementById(first).focus(); return; }
    setBusy(true);
    try {
      await resetPassword({ email, role, password, resetToken });
      // drop the token so the form cannot be sent a second time
      navigate('/reset-password', { replace: true, state: { email, role, done: true } });
    } catch (err) {
      setStatus(err.message);
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    return (
      <AuthLayout>
        <svg className="tick" viewBox="0 0 64 64" aria-hidden="true">
          <circle cx="32" cy="32" r="30" fill="#D2E69E" />
          <path d="m19 33 9 9 18-19" fill="none" stroke="#1e3023" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <h1>Password changed</h1>
        <p className="lead" role="status">Sign in with your new password.</p>
        <Link className="submit" to="/" state={{ email, role }}>Go to sign in</Link>
      </AuthLayout>
    );
  }

  const box = (id, label, placeholder, value, setValue) => (
    <>
      <label htmlFor={id}>{label}</label>
      <div className="password">
        <input id={id} type={show[id] ? 'text' : 'password'} autoComplete="new-password" placeholder={placeholder}
          value={value} onChange={(e) => { setValue(e.target.value); setErrors((x) => ({ ...x, [id]: '' })); }}
          aria-invalid={Boolean(errors[id])} aria-describedby={`${id}-error`} />
        <button type="button" onClick={() => setShow({ ...show, [id]: !show[id] })}
          aria-label={`${show[id] ? 'Hide' : 'Show'} ${label.toLowerCase()}`}>
          <Eye off={!show[id]} />
        </button>
      </div>
      <p className="error" id={`${id}-error`} role="alert">{errors[id]}</p>
    </>
  );

  return (
    <AuthLayout>
      <h1>Reset password</h1>
      <p className="lead">Choose a new password for <b>{email}</b></p>
      <form onSubmit={submit} noValidate>
        {box('password', 'New password', 'Enter a new password', password, setPassword)}
        {box('confirm', 'Confirm password', 'Enter the new password again', confirm, setConfirm)}
        <button className="submit" disabled={busy}>{busy ? 'Saving' : 'Reset password'}</button>
      </form>
      <p className="status" role="status">{status}</p>
      <p className="register"><Link to="/" state={{ email, role }}>Back to sign in</Link></p>
    </AuthLayout>
  );
}
