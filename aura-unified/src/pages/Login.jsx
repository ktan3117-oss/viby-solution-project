import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout.jsx';
import RoleToggle from '../components/RoleToggle.jsx';
import { signIn, signUp } from '../api.js';

const icon = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };

export default function Login() {
  const navigate = useNavigate();
  const back = useLocation().state; // filled when coming back from the OTP page
  const [role, setRole] = useState(back?.role || 'patient');
  const [email, setEmail] = useState(back?.email || '');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [isNew, setIsNew] = useState(false); // true after "Register here"
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const found = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) found.email = 'Enter a valid email address.';
    if (!password) found.password = 'Enter your password.';
    else if (isNew && (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password))) {
      found.password = 'Use 8 or more characters with a letter and a number.';
    }
    setErrors(found);
    setStatus('');
    if (Object.keys(found).length) {
      document.getElementById(found.email ? 'email' : 'password').focus();
      return;
    }
    setBusy(true);
    try {
      const address = email.trim();
      await (isNew ? signUp : signIn)({ role, email: address, password });
      // the password is not passed on to the next page
      navigate('/verify-otp', { state: { email: address, role, purpose: isNew ? 'signup' : 'signin' } });
    } catch (err) {
      setStatus(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout>
        <h1>{isNew ? 'Register' : 'Welcome'}</h1>

        <RoleToggle role={role} onChange={(key) => { setRole(key); setStatus(''); }} />

        <form onSubmit={submit} noValidate>
          <label htmlFor="email">Email address</label>
          <input id="email" type="email" autoComplete="email" placeholder="Enter your email address"
            value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby="email-error" />
          <p className="error" id="email-error" role="alert">{errors.email}</p>

          <label htmlFor="password">Password</label>
          <div className="password">
            <input id="password" type={show ? 'text' : 'password'} autoComplete={isNew ? 'new-password' : 'current-password'} placeholder="Enter your password"
              value={password} onChange={(e) => setPassword(e.target.value)} aria-invalid={Boolean(errors.password)} aria-describedby="password-error" />
            <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>
              <svg {...icon}><path d="M2 12s3.6-6.500 10-6.500S22 12 22 12s-3.6 6.500-10 6.500S2 12 2 12z" /><circle cx="12" cy="12" r="3" />{!show && <path d="M4 20 20 4" />}</svg>
            </button>
          </div>
          <p className="error" id="password-error" role="alert">{errors.password}</p>

          {!isNew && <Link className="forgot" to="/forgot-password" state={{ email: email.trim(), role }}>Forgot password?</Link>}
          <button className="submit" disabled={busy}>{busy ? 'Sending code' : isNew ? 'Register' : 'Sign In'}</button>
        </form>

        <p className="status" role="status">{status}</p>
        <p className="register">
          {isNew ? 'Already have an account?' : 'Don’t have an account?'}{' '}
          <button type="button" className="textlink" onClick={() => { setIsNew(!isNew); setErrors({}); setStatus(''); }}>
            {isNew ? 'Sign in' : 'Register here'}
          </button>
        </p>
    </AuthLayout>
  );
}
