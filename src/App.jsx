import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { StudyProvider } from './context/StudyContext';
import PageWrapper from './components/layout/PageWrapper';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import Dashboard from './pages/dashboard/Dashboard';
import Planner from './pages/planner/Planner';
import { Loader2 } from 'lucide-react';

// Advanced React: Lazy load heavy routes to optimize initial bundle size
const ProductivityStats = lazy(() => import('./pages/stats/ProductivityStats'));

function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function LoadingScreen() {
  return (
    <div className="h-[60vh] flex items-center justify-center">
      <Loader2 className="w-8 h-8 text-primary animate-spin" />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <StudyProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            
            <Route path="/" element={
              <ProtectedRoute>
                <PageWrapper>
                  <Dashboard />
                </PageWrapper>
              </ProtectedRoute>
            } />
            
            <Route path="/planner" element={
              <ProtectedRoute>
                <PageWrapper>
                  <Planner />
                </PageWrapper>
              </ProtectedRoute>
            } />
            
            <Route path="/stats" element={
              <ProtectedRoute>
                <PageWrapper>
                  <Suspense fallback={<LoadingScreen />}>
                    <ProductivityStats />
                  </Suspense>
                </PageWrapper>
              </ProtectedRoute>
            } />
            
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </StudyProvider>
    </AuthProvider>
  );
}

export default App;
