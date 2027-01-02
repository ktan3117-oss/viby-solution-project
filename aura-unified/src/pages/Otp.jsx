import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout.jsx';
import { DEMO_OTP, OTP_LENGTH, RESEND_SECONDS, sendOtp, verifyOtp } from '../api.js';

const empty = () => Array(OTP_LENGTH).fill('');

// Open this page with: navigate('/verify-otp', { state: { email, role, purpose } })
// purpose is 'signin', 'signup' or 'reset'.
export default function Otp() {
  const details = useLocation().state;
  const navigate = useNavigate();
  const [digits, setDigits] = useState(empty);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [verified, setVerified] = useState(false);
  const [seconds, setSeconds] = useState(RESEND_SECONDS);
  const boxes = useRef([]);

  useEffect(() => {
    if (seconds <= 0) return undefined;
    const timer = setTimeout(() => setSeconds(seconds - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  useEffect(() => { boxes.current[0]?.focus(); }, []);

  // Someone who opens /verify-otp directly is sent to sign in.
  if (!details?.email) return <Navigate to="/" replace />;
  const { email, role, purpose } = details;

  const focus = (i) => boxes.current[Math.max(0, Math.min(i, OTP_LENGTH - 1))]?.focus();

  // Handles typing one digit, and pasting or auto-filling the whole code.
  const fill = (start, value) => {
    const typed = value.replace(/\D/g, '');
    if (!typed) return;
    const from = typed.length >= OTP_LENGTH ? 0 : start;
    const next = [...digits];
    [...typed.slice(0, OTP_LENGTH - from)].forEach((d, n) => { next[from + n] = d; });
    setDigits(next);
    setError('');
    focus(from + typed.length);
  };

  const onChange = (i) => (e) => {
    let value = e.target.value;
    // typing into a filled box gives old + new digit: keep the new one
    if (digits[i] && value.length === 2) value = value.replace(digits[i], '');
    if (value) fill(i, value);
    else setDigits(digits.map((d, n) => (n === i ? '' : d)));
  };

  const onKeyDown = (i) => (e) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) {
      e.preventDefault();
      setDigits(digits.map((d, n) => (n === i - 1 ? '' : d)));
      focus(i - 1);
    }
    if (e.key === 'ArrowLeft') { e.preventDefault(); focus(i - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); focus(i + 1); }
  };

  const verify = async (e) => {
    e.preventDefault();
    const otp = digits.join('');
    setNotice('');
    if (otp.length < OTP_LENGTH) {
      setError(`Enter all ${OTP_LENGTH} digits.`);
      focus(digits.findIndex((d) => !d));
      return;
    }
    setBusy(true);
    try {
      const { needsDetails, resetToken } = await verifyOtp({ email, otp, role, purpose });
      // a password reset goes on to the new password page
      if (purpose === 'reset') navigate('/reset-password', { replace: true, state: { email, role, resetToken } });
      // new users go on to the sign up page for the role they chose
      else if (needsDetails) navigate(`/signup/${role}`, { replace: true, state: { email, role } });
      else navigate(role === 'doctor' ? '/doctor/welcome' : '/patient/welcome', { replace: true, state: { email, role } });
    } catch (err) {
      setError(err.message);
      setDigits(empty());
      focus(0);
    } finally {
      setBusy(false);
    }
  };

  const resend = async () => {
    setBusy(true);
    setError('');
    try {
      await sendOtp({ email, role, purpose });
      setDigits(empty());
      setSeconds(RESEND_SECONDS);
      setNotice('A new code has been sent.');
      focus(0);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  if (verified) {
    return (
      <AuthLayout>
        <svg className="tick" viewBox="0 0 64 64" aria-hidden="true">
          <circle cx="32" cy="32" r="30" fill="#D2E69E" />
          <path d="m19 33 9 9 18-19" fill="none" stroke="#1e3023" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <h1>Email verified</h1>
        <p className="lead" role="status">
          You are signed in.
        </p>
        <Link className="submit" to="/">Back to sign in</Link>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <h1>Verify your email</h1>
      <p className="lead">Enter the {OTP_LENGTH} digit code sent to <b>{email}</b></p>

      <form onSubmit={verify} noValidate>
        <div className="otp" role="group" aria-label="One time password">
          {digits.map((digit, i) => (
            <input key={i} ref={(el) => { boxes.current[i] = el; }} value={digit} inputMode="numeric"
              autoComplete={i === 0 ? 'one-time-code' : 'off'} aria-label={`Digit ${i + 1}`} aria-invalid={Boolean(error)}
              onChange={onChange(i)} onKeyDown={onKeyDown(i)} onFocus={(e) => e.target.select()}
              onPaste={(e) => { e.preventDefault(); fill(i, e.clipboardData.getData('text')); }} />
          ))}
        </div>
        <p className="error" role="alert">{error}</p>
        <button className="submit" disabled={busy}>{busy ? 'Please wait' : 'Verify OTP'}</button>
      </form>

      <p className="status" role="status">{notice}</p>
      <p className="register">
        Didn’t get the code?{' '}
        {seconds > 0
          ? <span className="timer">Resend in {seconds}s</span>
          : <button type="button" className="textlink" disabled={busy} onClick={resend}>Resend OTP</button>}
      </p>
      <p className="register"><Link to={purpose === 'reset' ? '/forgot-password' : '/'} state={{ email, role }}>Use a different email</Link></p>
      {DEMO_OTP && <p className="demo">Demo mode: no email is sent. Use code {DEMO_OTP}.</p>}
    </AuthLayout>
  );
}
