import { Stethoscope } from './Icons.jsx';

const Person = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="7" r="4" /><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z" />
  </svg>
);

const ROLES = { patient: ['Patient', Person], doctor: ['Doctor', Stethoscope] };

// Patient / Doctor buttons used by the login and forgot password pages.
export default function RoleToggle({ role, onChange }) {
  return (
    <div className="roles" role="group" aria-label="Account type">
      {Object.entries(ROLES).map(([key, [label, Icon]]) => (
        <button key={key} type="button" aria-pressed={role === key} onClick={() => onChange(key)}>
          <Icon />{label}
        </button>
      ))}
    </div>
  );
}
