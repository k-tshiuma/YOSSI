import { useState } from 'react';
import AuthPage from './components/auth/AuthPage';
import ApplicationPortal from './components/portal/ApplicationPortal';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <div className="min-h-screen bg-surface">
      {isAuthenticated ? (
        <ApplicationPortal />
      ) : (
        <AuthPage onLogin={() => setIsAuthenticated(true)} />
      )}
    </div>
  );
}

