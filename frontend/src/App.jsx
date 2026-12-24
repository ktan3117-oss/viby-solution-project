
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import RoleSelection from "./pages/auth/RoleSelection";
import PatientLogin from "./pages/auth/PatientLogin";
import PatientRegister from "./pages/auth/PatientRegister";
import DoctorLogin from "./pages/auth/DoctorLogin";
import DoctorRegister from "./pages/auth/DoctorRegister";
import ForgotPassword from "./pages/auth/ForgotPassword";
import DoctorApplicationSubmitted from "./pages/auth/DoctorApplicationSubmitted";
import VerifyEmail from "./pages/auth/VerifyEmail";
import ResetPassword from "./pages/auth/ResetPassword";
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Account selection */}
        <Route path="/" element={<RoleSelection />} />

        {/* Patient authentication */}
        <Route path="/patient-login" element={<PatientLogin />} />
        <Route path="/patient-register" element={<PatientRegister />} />

        {/* Doctor authentication */}
        <Route path="/doctor-login" element={<DoctorLogin />} />
        <Route path="/doctor-register" element={<DoctorRegister />} />

        {/* Doctor application confirmation */}
        <Route
          path="/doctor-application-submitted"
          element={<DoctorApplicationSubmitted />}
        />

        {/* Email verification */}
        <Route path="/verify-email" element={<VerifyEmail />} />
        
        <Route
          path="/reset-password"
          element={<ResetPassword />}
        />

        {/* Shared password recovery */}
        <Route path="/forgot-password" element={<ForgotPassword />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;



