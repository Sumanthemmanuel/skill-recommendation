import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import { AssessmentProvider } from './context/AssessmentContext';
import { TeamAssessmentProvider } from './context/TeamAssessmentContext';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Home from './pages/Home';
import Disclaimer from './pages/Disclaimer';
import Assessment from './pages/Assessment';
import Results from './pages/Results';
import AssessmentDashboard from './pages/AssessmentDashboard';
import About from './pages/About';
import Mission from './pages/Mission';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Verify from './pages/Verify';
import NotFound from './pages/NotFound';
import Login from './pages/Login';
import TeamLogin from './pages/TeamLogin';
import TeamAssessment from './pages/TeamAssessment';
import TeamResults from './pages/TeamResults';
import TeamAdmin from './pages/TeamAdmin';
import DocumentGenerator from './pages/DocumentGenerator';
import CoFounderCertificates from './pages/CoFounderCertificates';
import HeroDemo from './pages/HeroDemo';
import IQDisclaimer from './pages/IQDisclaimer';
import IQTest from './pages/IQTest';
import IQResults from './pages/IQResults';
import { IQTestProvider } from './context/IQTestContext';
import LoadingScreen from './components/ui/LoadingScreen';
import SattvaChatbot from './components/ui/SattvaChatbot';
import './index.css';

// Simple Routes Component (no page transitions)
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout><Home /></Layout>} />
      {/* Protected Assessment Routes - Require Login */}
      <Route path="/assessment-dashboard" element={
        <ProtectedRoute>
          <Layout><AssessmentDashboard /></Layout>
        </ProtectedRoute>
      } />
      <Route path="/disclaimer" element={
        <ProtectedRoute>
          <Layout><Disclaimer /></Layout>
        </ProtectedRoute>
      } />
      <Route path="/assessment" element={
        <ProtectedRoute>
          <Layout hideFooter><Assessment /></Layout>
        </ProtectedRoute>
      } />
      <Route path="/results" element={
        <ProtectedRoute>
          <Layout><Results /></Layout>
        </ProtectedRoute>
      } />
      {/* Public Pages */}
      <Route path="/about" element={<Layout><About /></Layout>} />
      <Route path="/mission" element={<Layout><Mission /></Layout>} />
      <Route path="/contact" element={<Layout><Contact /></Layout>} />
      <Route path="/privacy" element={<Layout><Privacy /></Layout>} />
      <Route path="/terms" element={<Layout><Terms /></Layout>} />
      <Route path="/verify" element={<Layout><Verify /></Layout>} />
      <Route path="/login" element={<Login />} />
      {/* Team Assessment Routes */}
      <Route path="/team-login" element={<TeamLogin />} />
      <Route path="/team-assessment" element={<TeamAssessment />} />
      <Route path="/team-results" element={<TeamResults />} />
      <Route path="/team-admin" element={<TeamAdmin />} />
      <Route path="/hero-demo" element={<HeroDemo />} />
      <Route path="/document-generator" element={<DocumentGenerator />} />
      <Route path="/cofounder-certificates" element={<CoFounderCertificates />} />
      {/* IQ Test Routes */}
      <Route path="/iq-disclaimer" element={<IQDisclaimer />} />
      <Route path="/iq-test" element={<IQTest />} />
      <Route path="/iq-results" element={<IQResults />} />
      {/* 404 Catch-all route */}
      <Route path="*" element={<Layout><NotFound /></Layout>} />
    </Routes>
  );
}

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Show loading screen for 2 seconds on initial load
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <ThemeProvider>
        <LoadingScreen />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <AssessmentProvider>
            <TeamAssessmentProvider>
              <IQTestProvider>
                <Router>
                  <AppRoutes />
                  <SattvaChatbot />
                </Router>
              </IQTestProvider>
            </TeamAssessmentProvider>
          </AssessmentProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;

