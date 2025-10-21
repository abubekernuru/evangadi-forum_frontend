import { useRef, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext';
import { authService } from '../../services/authService';
import './Auth.css';

function Login() {
  const navigate = useNavigate();
  const { setUser } = useApp();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const emailDom = useRef();
  const passwordDom = useRef();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    const emailValue = emailDom.current.value;
    const passValue = passwordDom.current.value;

    if (!emailValue || !passValue) {
      setError('Please provide all required information');
      setLoading(false);
      return;
    }

   try {
  const data = await authService.login(emailValue, passValue);
  alert('Login successful. Welcome back!');

  // Save token
  localStorage.setItem('token', data.token);

  // Construct consistent user object for AppContext
  const userData = {
    username: data.username,
    email: emailValue,
  };

  // Save user in context and localStorage
  setUser(userData);
  localStorage.setItem('user', JSON.stringify(userData));

  navigate('/');
} catch (err) {
  const errorMessage = err?.response?.data?.msg || 'Login failed';
  setError(errorMessage);
  console.error(err?.response?.data || err);
} finally {
  setLoading(false);
}

  }

  return (
    <section className="auth-page">
      <main className="auth-container">
        <div className="auth-card">
          <h2 className="auth-title">Login</h2>
          {error && <div className="error-message">{error}</div>}
          <form onSubmit={handleSubmit} className="auth-form">
            <label className="form-row">
              <span className="label">Email</span>
              <input 
                ref={emailDom} 
                type="email" 
                placeholder="Enter your email" 
                required 
              />
            </label>
            <label className="form-row">
              <span className="label">Password</span>
              <input 
                ref={passwordDom} 
                type="password" 
                placeholder="Enter your password" 
                required 
              />
            </label>
            <div className="actions">
              <button className="btn btn-primary" type="submit" disabled={loading}>
                {loading ? 'Signing In...' : 'Login'}
              </button>
              <Link className="link" to="/register">
                Don't have an account? Register
              </Link>
            </div>
          </form>
        </div>

        <aside className="auth-about">
          <h3>About Evangadi Q&amp;A</h3>
          <p>
            Evangadi Forum is a community Q&amp;A platform for learners and
            developers. Ask practical questions, share solutions, and collaborate
            with peers to grow your skills.
          </p>
          <ul>
            <li>Ask clear, focused questions</li>
            <li>Share reproducible examples</li>
            <li>Help others and earn recognition</li>
          </ul>
        </aside>
      </main>
    </section>
  );
}

export default Login;