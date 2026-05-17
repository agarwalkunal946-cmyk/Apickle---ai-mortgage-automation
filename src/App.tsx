/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, Navigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar, Footer } from './components/Navigation';
import { useLocalStorage } from './hooks/useLocalStorage';

// Pages
import { HomePage } from './pages/HomePage';
import { DemoPage } from './pages/DemoPage';
import { ArchitecturePage } from './pages/ArchitecturePage';
import { ApplicationsPage } from './pages/ApplicationsPage';
import { ApplicationDetailsPage } from './pages/ApplicationDetailsPage';
import { DashboardPage } from './pages/DashboardPage';
import { LenderMatchPage } from './pages/LenderMatchPage';
import { PolicyRulesPage } from './pages/PolicyRulesPage';
import { AuditTrailPage } from './pages/AuditTrailPage';
import { ReportsPage } from './pages/ReportsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage, LoginPage, SignupPage } from './pages/ContactAndAuthPages';
import { AIDecisionPage } from './pages/AIDecisionPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useLocalStorage();
  if (!user) return <Navigate to="/login" />;
  return <>{children}</>;
};

function AppRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="min-h-screen flex flex-col"
      >
        <ScrollToTop />
        {location.pathname !== '/login' && location.pathname !== '/signup' && <Navbar />}
        <main className="flex-grow">
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/demo" element={<DemoPage />} />
            <Route path="/architecture" element={<ArchitecturePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            
            <Route path="/applications" element={<ProtectedRoute><ApplicationsPage /></ProtectedRoute>} />
            <Route path="/applications/:id" element={<ProtectedRoute><ApplicationDetailsPage /></ProtectedRoute>} />
            <Route path="/decision/:id" element={<ProtectedRoute><AIDecisionPage /></ProtectedRoute>} />
            <Route path="/lenders" element={<ProtectedRoute><LenderMatchPage /></ProtectedRoute>} />
            <Route path="/policies" element={<ProtectedRoute><PolicyRulesPage /></ProtectedRoute>} />
            <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
            <Route path="/audit" element={<ProtectedRoute><AuditTrailPage /></ProtectedRoute>} />
            <Route path="/reports" element={<ProtectedRoute><ReportsPage /></ProtectedRoute>} />
          </Routes>
        </main>
        {location.pathname !== '/login' && location.pathname !== '/signup' && <Footer />}
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

