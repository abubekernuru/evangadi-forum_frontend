import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { AppProvider, useApp } from './contexts/AppContext';
import { authService } from './services/authService';
import MainLayout from './components/Layout/MainLayout';
import Home from './pages/Home/Home';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import QuestionDetail from './pages/Question/QuestionDetail';
import AskQuestion from './pages/AskQuestion/AskQuestion';
import About from './pages/About/About';
import './styles/globals.css';

function AppContent() {
  const { setUser, setLoading } = useApp();
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    // Only run once when component mounts
    if (authChecked) return;

    const checkAuth = async () => {
      const token = localStorage.getItem('token');
      
      if (!token) {
        setLoading(false);
        setAuthChecked(true);
        return;
      }

      try {
        const userData = await authService.checkUser();
        setUser(userData);
      } catch (error) {
        console.error('Auth check failed:', error);
        localStorage.removeItem('token');
        setUser(null);
      } finally {
        setLoading(false);
        setAuthChecked(true);
      }
    };

    checkAuth();
  }, [setUser, setLoading, authChecked]); // Add authChecked to dependencies

  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/question/:id" element={<QuestionDetail />} />
        <Route path="/ask" element={<AskQuestion />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </MainLayout>
  );
}

function App() {
  return (
    <Router>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </Router>
  );
}

export default App;