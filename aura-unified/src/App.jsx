import { Navigate, Route, Routes } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Otp from './pages/Otp.jsx';
import Details from './pages/Details.jsx';
import ForgotPassword from './pages/ForgotPassword.jsx';
import ResetPassword from './pages/ResetPassword.jsx';
import PatientWelcome from './pages/PatientWelcome.jsx';
import DoctorWelcome from './pages/DoctorWelcome.jsx';
import AuraOnboarding from './components/AuraOnboarding.jsx';
import { useLocation, useNavigate } from 'react-router-dom';

function PatientWelcomeRoute() {
  const navigate = useNavigate();
  const account = useLocation().state;
  return <PatientWelcome
    name={account?.name || 'Aarav'}
    onCompleteProfile={() => navigate('/patient/onboarding', { state: account })}
    onContinue={() => navigate('/patient/dashboard', { state: account })}
  />;
}

function DoctorWelcomeRoute() {
  const navigate = useNavigate();
  const account = useLocation().state;
  return <DoctorWelcome
    name={account?.name || 'Dr. Meera'}
    onCompleteProfile={() => navigate('/doctor/profile', { state: account })}
    onContinue={() => navigate('/doctor/dashboard', { state: account })}
  />;
}

function DoctorProfile() {
  const navigate = useNavigate();
  return <main style={{minHeight:'100vh',display:'grid',placeContent:'center',gap:16,padding:24,background:'#FBFAF6',color:'#344F3B',fontFamily:'Helvetica,Arial,sans-serif',textAlign:'center'}}>
    <h1>Doctor profile setup</h1>
    <p>Complete your professional profile here.</p>
    <button style={{padding:'13px 22px',background:'#344F3B',color:'#fff',border:0,borderRadius:8}} onClick={() => navigate('/doctor/dashboard')}>Continue to dashboard</button>
  </main>;
}

function SimpleDashboard({ role }) {
  return <main style={{minHeight:'100vh',display:'grid',placeContent:'center',gap:12,padding:24,background:'#FBFAF6',color:'#344F3B',fontFamily:'Helvetica,Arial,sans-serif',textAlign:'center'}}>
    <h1>{role === 'doctor' ? 'Doctor' : 'Patient'} dashboard</h1>
    <p>Your dashboard will appear here.</p>
  </main>;
}

export default function App() {
  return <Routes>
    <Route path="/" element={<Login />} />
    <Route path="/verify-otp" element={<Otp />} />
    <Route path="/signup/patient" element={<Details key="patient" role="patient" />} />
    <Route path="/signup/doctor" element={<Details key="doctor" role="doctor" />} />
    <Route path="/forgot-password" element={<ForgotPassword />} />
    <Route path="/reset-password" element={<ResetPassword />} />
    <Route path="/patient/welcome" element={<PatientWelcomeRoute />} />
    <Route path="/doctor/welcome" element={<DoctorWelcomeRoute />} />
    <Route path="/patient/onboarding" element={<AuraOnboarding />} />
    <Route path="/doctor/profile" element={<DoctorProfile />} />
    <Route path="/patient/dashboard" element={<SimpleDashboard role="patient" />} />
    <Route path="/doctor/dashboard" element={<SimpleDashboard role="doctor" />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>;
}
