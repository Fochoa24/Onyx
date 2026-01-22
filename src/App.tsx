import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { AuthProvider, useAuth } from './context/AuthContext';
import { TaskProvider } from './context/TaskContext';
import { TasksPage } from './pages/Tasks';
import { FinanceProvider } from './context/FinanceContext';
import { FinancePage } from './pages/Finance';
import { Home } from './pages/Home';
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
