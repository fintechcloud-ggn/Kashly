import { Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import LoanCalculatorPage from './pages/LoanCalculatorPage';
import ContactPage from './pages/ContactPage';
import RepayPage from './pages/RepayPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/loan-calculator" element={<LoanCalculatorPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/repay" element={<RepayPage />} />
      <Route path="/apply" element={<SignupPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  );
}
