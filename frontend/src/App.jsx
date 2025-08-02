import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { Login } from './pages/Auth/Login';
import { Signup } from './pages/Auth/Signup';
import BusinessSignup from './auth/business/BusinessSignup';
import CustomerSignup from './auth/customer/CustomerSignup';
import BusinessLogin from './auth/business/BusinessLogin';
import CustomerLogin from './auth/customer/CustomerLogin';
import BusinessCustomerSignup from './auth/BusinessCustomerSignup';
import BusinessCustomerLogin from './auth/BusinessCustomerLogin';
import { ForgotPassword } from './pages/Auth/ForgotPassword';
import { ResetPassword } from './pages/Auth/ResetPassword';
import DashboardRouter from './pages/DashboardRouter';
import { Tickets } from './pages/Tickets';
import { Customers } from './pages/Customers';
import { Analytics } from './pages/Analytics';
import { Settings } from './pages/Settings';
import ProtectedRoute from './components/ProtectedRoute';
// Enhanced professional pages
import PricingPage from './pages/PricingPage';
import HelpCenter from './pages/HelpCenter';
import BlogPage from './pages/BlogPage';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import OnboardingFlow from './pages/OnboardingFlow';
import KnowledgeBase from './pages/KnowledgeBase';
import Marketing from './pages/Marketing';
import Inbox from './pages/Inbox';
import Reports from './pages/Reports';
import Integrations from './pages/Integrations';
import CustomerPortal from './pages/CustomerPortal';
import NewTicket from './pages/NewTicket';
import AIChat from './components/AIChat/AIChat';
import LandingPage from './pages/LandingPage';
import DemoPage from './pages/DemoPage';
import TestSignup from './pages/TestSignup';
import './styles/global.css';
import './styles/neurodesk-theme.css';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Authentication Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/register" element={<BusinessCustomerSignup />} />
          <Route path="/signin" element={<BusinessCustomerLogin />} />
          <Route path="/auth/business/login" element={<BusinessLogin />} />
          <Route path="/auth/business/signup" element={<BusinessSignup />} />
          <Route path="/auth/customer/login" element={<CustomerLogin />} />
          <Route path="/auth/customer/signup" element={<CustomerSignup />} />
          {/* Legacy routes for backward compatibility */}
          <Route path="/business-signup" element={<BusinessSignup />} />
          <Route path="/customer-signup" element={<CustomerSignup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
          
                    {/* Landing Page Route */}
                    <Route path="/" element={<LandingPage />} />
          <Route element={<ProtectedRoute userType="business" />}>
            <Route path="/dashboard" element={<DashboardRouter />} />
            <Route path="/inbox" element={<Inbox />} />
            <Route path="/tickets" element={<Tickets />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/marketing" element={<Marketing />} />
            <Route path="/integrations" element={<Integrations />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/onboarding" element={<OnboardingFlow />} />
            <Route path="/knowledge-base" element={<KnowledgeBase />} />
          </Route>

          {/* Customer Portal - Protected Routes */}
          <Route element={<ProtectedRoute userType="customer" />}>
            <Route path="/customer/dashboard" element={<CustomerPortal />} />
            <Route path="/customer-portal" element={<CustomerPortal />} />
            <Route path="/my-tickets" element={<CustomerPortal />} />
            <Route path="/tickets/new" element={<NewTicket />} />
          </Route>
          
          {/* Public Routes */}
          <Route path="/test" element={<TestSignup />} />
          <Route path="/demo" element={<DemoPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/help" element={<HelpCenter />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />
        </Routes>
        
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#1f2937',
              color: '#fff',
              borderRadius: '8px',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
            },
          }}
        />
        
        {/* AI Chat Widget - Available on all pages */}
        <AIChat />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;