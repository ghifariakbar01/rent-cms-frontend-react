import { useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // IMPORTANT: Add the CSS
import UserProvider, { useUser } from './contexts/UserContext';
import { DashboardPage } from './views/DashboardPage';
import { LoginPage } from './views/LoginPage';

function AppContent() {
  const { user, loading, checkAuth } = useUser();

  useEffect(() => {
    checkAuth();
  }, []);

  // Show loading while checking authentication
  if (loading) {
    return <div>Loading...</div>;
  }



  return (
    <>
      <ToastContainer autoclose={3000} closeOnClick={true} />
      <Routes>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={user ? <DashboardPage /> : <LoginPage />} />
      </Routes>
    </>
  )
}

function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </UserProvider>
  );
}

export default App;
