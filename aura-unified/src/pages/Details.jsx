import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout.jsx';
import Field from '../components/Field.jsx';
import { ArrowRight, Briefcase, Calendar, ChevronDown, ChevronUp, MapPin, People, Phone, Stethoscope, User } from '../components/Icons.jsx';
import { saveDetails } from '../api.js';

const MIN_AGE = 18;
const MAX_AGE = 120;
const MAX_EXPERIENCE = 70;

// Sign up page for both roles, shown after the email has been verified with the OTP.
// Doctors also fill in specialization, years of experience and city.
export default function Details({ role }) {
  const isDoctor = role === 'doctor';
  const account = useLocation().state;
  const [form, setForm] = useState({ name: '', mobile: '', gender: '', age: '', specialization: '', experience: '', city: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  if (!account?.email || account.role !== role) return <Navigate to="/" replace />;

  const set = (name, value) => {
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((e) => ({ ...e, [name]: '' }));
  };
  const input = (name, clean = (v) => v) => ({
    id: name, value: form[name], 'aria-invalid': Boolean(errors[name]), 'aria-describedby': `${name}-error`,
    onChange: (e) => set(name, clean(e.target.value)),
  });
  const digits = (max) => (v) => v.replace(/\D/g, '').slice(0, max);
  // up and down arrows for number boxes
  const step = (name, by, min, max) => {
    const next = form[name] === '' ? min : Number(form[name]) + by;
    set(name, String(Math.min(max, Math.max(min, next))));
  };
  const arrows = (name, min, max) => (
    <span className="spin">
      <button type="button" aria-label={`Increase ${name}`} onClick={() => step(name, 1, min, max)}><ChevronUp /></button>
      <button type="button" aria-label={`Decrease ${name}`} onClick={() => step(name, -1, min, max)}><ChevronDown /></button>
    </span>
  );
  const arrowKeys = (name, min, max) => (e) => {
    if (e.key === 'ArrowUp') { e.preventDefault(); step(name, 1, min, max); }
    if (e.key === 'ArrowDown') { e.preventDefault(); step(name, -1, min, max); }
  };

  const submit = async (e) => {
    e.preventDefault();
    setStatus('');
    const name = form.name.trim();
    const age = Number(form.age);
    const found = {};
    if (name.length < 2) found.name = 'Enter your full name.';
    if (!/^[6-9]\d{9}$/.test(form.mobile)) found.mobile = 'Enter a 10 digit mobile number.';
    if (!form.gender) found.gender = 'Choose your gender.';
    if (!form.age || age < MIN_AGE || age > MAX_AGE) found.age = `Age must be from ${MIN_AGE} to ${MAX_AGE}.`;
    const specialization = form.specialization.trim();
    const city = form.city.trim();
    const experience = Number(form.experience);
    if (isDoctor) {
      if (specialization.length < 2) found.specialization = 'Enter your specialization.';
      if (form.experience === '' || experience > MAX_EXPERIENCE) found.experience = `Enter 0 to ${MAX_EXPERIENCE} years.`;
      else if (!found.age && experience > age - MIN_AGE) found.experience = 'Too high for your age.';
      if (city.length < 2) found.city = 'Enter your city.';
    }
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) { document.getElementById(first).focus(); return; }
    setBusy(true);
    try {
      await saveDetails({
        email: account.email, role, name, mobile: `+91${form.mobile}`, gender: form.gender, age,
        ...(isDoctor && { specialization, experience, city }),
      });
      setDone(true);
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
        <h1>Account created</h1>
        <p className="lead" role="status">Welcome, {form.name.trim()}. Your {role} account is ready.</p>
        <Link className="submit arrowed" to="/" state={{ email: account.email, role }}>Go to sign in<ArrowRight /></Link>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <h1>{role === 'doctor' ? 'Doctor' : 'Patient'} sign up</h1>
      <form onSubmit={submit} noValidate>
        <Field id="name" label="Full name" icon={User} error={errors.name}>
          <input autoComplete="name" placeholder="Enter your full name" maxLength={80} {...input('name')} />
        </Field>

        <Field id="mobile" label="Mobile number" icon={Phone} error={errors.mobile}>
          <span className="prefix">+91</span>
          <input type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="10 digit number" {...input('mobile', digits(10))} />
        </Field>

        <div className="pair">
          <Field id="gender" label="Gender" icon={People} error={errors.gender} after={<ChevronDown className="chevron" />}>
            <select className={form.gender ? '' : 'empty'} {...input('gender')}>
              <option value="" disabled>Select</option>
              <option>Female</option>
              <option>Male</option>
              <option>Other</option>
              <option>Prefer not to say</option>
            </select>
          </Field>

          <Field id="age" label="Age" icon={Calendar} error={errors.age} after={arrows('age', MIN_AGE, MAX_AGE)}>
            <input inputMode="numeric" placeholder="Age" {...input('age', digits(3))} onKeyDown={arrowKeys('age', MIN_AGE, MAX_AGE)} />
          </Field>
        </div>

        {isDoctor && (
          <>
            <Field id="specialization" label="Specialization" icon={Stethoscope} error={errors.specialization}>
              <input placeholder="Enter your specialization" maxLength={80} {...input('specialization')} />
            </Field>

            <div className="pair">
              <Field id="experience" label="Experience (years)" icon={Briefcase} error={errors.experience}
                after={arrows('experience', 0, MAX_EXPERIENCE)}>
                <input inputMode="numeric" placeholder="Years" {...input('experience', digits(2))} onKeyDown={arrowKeys('experience', 0, MAX_EXPERIENCE)} />
              </Field>

              <Field id="city" label="City" icon={MapPin} error={errors.city}>
                <input autoComplete="address-level2" placeholder="Your city" maxLength={60} {...input('city')} />
              </Field>
            </div>
          </>
        )}

        <button className="submit arrowed" disabled={busy}>{busy ? 'Saving' : 'Create account'}<ArrowRight /></button>
      </form>

      <p className="status" role="status">{status}</p>
    </AuthLayout>
  );
}
