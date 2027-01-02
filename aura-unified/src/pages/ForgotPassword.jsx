import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout.jsx';
import RoleToggle from '../components/RoleToggle.jsx';
import { requestPasswordReset } from '../api.js';

// Step 1 of a password reset: ask for the email, then send a code to it.
export default function ForgotPassword() {
  const navigate = useNavigate();
  const back = useLocation().state;
  const [role, setRole] = useState(back?.role || 'patient');
  const [email, setEmail] = useState(back?.email || '');
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const address = email.trim();
    setStatus('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
      setError('Enter a valid email address.');
      document.getElementById('email').focus();
      return;
    }
    setError('');
    setBusy(true);
    try {
      await requestPasswordReset({ email: address, role });
      navigate('/verify-otp', { state: { email: address, role, purpose: 'reset' } });
    } catch (err) {
      setStatus(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout>
      <h1>Forgot password</h1>
      <p className="lead">Enter your email address and we will send you a code to reset your password.</p>

      <RoleToggle role={role} onChange={setRole} />

      <form onSubmit={submit} noValidate>
        <label htmlFor="email">Email address</label>
        <input id="email" type="email" autoComplete="email" placeholder="Enter your email address"
          value={email} onChange={(e) => { setEmail(e.target.value); setError(''); }}
          aria-invalid={Boolean(error)} aria-describedby="email-error" />
        <p className="error" id="email-error" role="alert">{error}</p>
        <button className="submit" disabled={busy}>{busy ? 'Sending code' : 'Send OTP'}</button>
      </form>

      <p className="status" role="status">{status}</p>
      <p className="register"><Link to="/" state={{ email: email.trim(), role }}>Back to sign in</Link></p>
    </AuthLayout>
  );
}
