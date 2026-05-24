
import React, { useState, useContext } from 'react';
import { AuthProvider, AuthContext } from './AuthContext';
import Login from './Login';
import Signup from './Signup';
import Dashboard from './Dashboard';
import AdminPanel from './AdminPanel';


function MainApp() {
  const { user, isAdmin, logout } = useContext(AuthContext);
  const [page, setPage] = useState(window.location.hash.replace('#/', '') || 'dashboard');
  const [showSignup, setShowSignup] = useState(false);

  React.useEffect(() => {
    const onHashChange = () => setPage(window.location.hash.replace('#/', '') || 'dashboard');
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  if (!user && !isAdmin) {
    return showSignup ? <Signup onSwitch={() => setShowSignup(false)} /> : <Login onSwitch={() => setShowSignup(true)} />;
  }

  if (isAdmin && page === 'admin') return <><button onClick={logout}>Logout</button><AdminPanel /></>;

  return (
    <div>
      <nav>
        <button onClick={() => setPage('dashboard')}>Dashboard</button>
        {isAdmin && <button onClick={() => setPage('admin')}>Admin Panel</button>}
        <button onClick={logout}>Logout</button>
      </nav>
      <Dashboard />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}

export default App;
