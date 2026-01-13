import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { AuthProvider, useAuth } from './context/AuthContext';
import { TaskProvider } from './context/TaskContext';
import { TasksPage } from './pages/Tasks';
import { FinanceProvider } from './context/FinanceContext';
import { FinancePage } from './pages/Finance';
import type { JSX } from 'react';

// Protected Route Wrapper
const RequireAuth = ({ children }: { children: JSX.Element }) => {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

// Placeholder Home Component
const Home = () => {
  const { user } = useAuth();
  return (
    <div className="flex-center" style={{ flexDirection: 'column', gap: '2rem', marginTop: '10vh' }}>
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        style={{ textAlign: 'center' }}
      >
        <h1 style={{ fontSize: '4rem', fontWeight: '800', letterSpacing: '-0.05em', background: 'linear-gradient(to right, #fff, var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '0.5rem' }}>
          Onyx.
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>Welcome back, {user?.displayName || 'User'}.</p>
      </motion.div>
    </div>
  );
};

const PlaceholderPage = ({ title }: { title: string }) => (
  <div style={{ textAlign: 'center', marginTop: '20vh' }}>
    <h2 style={{ fontSize: '2rem', color: 'var(--text-primary)' }}>{title}</h2>
    <p style={{ color: 'var(--text-muted)' }}>Coming soon...</p>
  </div>
);



function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route path="/*" element={
        <RequireAuth>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/tasks" element={<TasksPage />} />
              <Route path="/finance" element={<FinancePage />} />
              <Route path="/calendar" element={<PlaceholderPage title="Mi Agenda" />} />
            </Routes>
          </Layout>
        </RequireAuth>
      } />
    </Routes>
  );
}



function App() {
  return (
    <AuthProvider>
      <TaskProvider>
        <FinanceProvider>
          <Router>
            <AppRoutes />
          </Router>
        </FinanceProvider>
      </TaskProvider>
    </AuthProvider>
  );
}

export default App;
