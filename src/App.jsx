import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import ResetMethod from "./pages/ResetMethod";
import EmailEntry from "./pages/EmailEntry";
import Otp from "./pages/Otp";
import MobileEntry from "./pages/MobileEntry";
import MobileAuth from "./pages/MobileAuth";
import ResetPassword from "./pages/ResetPassword";
import Success from "./pages/Success";
import ErrorPage from "./pages/Error";
import Dashboard from "./pages/Dashboard";

const App = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/login" replace />} />
    <Route path="/login" element={<Login />} />
    <Route path="/forgot" element={<ForgotPassword />} />
    <Route path="/reset-method" element={<ResetMethod />} />
    <Route path="/email" element={<EmailEntry />} />
    <Route path="/otp" element={<Otp />} />
    <Route path="/mobile" element={<MobileEntry />} />
    <Route path="/mobile-auth" element={<MobileAuth />} />
    <Route path="/reset-password" element={<ResetPassword />} />
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/success" element={<Success />} />
    <Route path="/error" element={<ErrorPage />} />
    <Route path="*" element={<Navigate to="/login" replace />} />
  </Routes>
);

export default App;
