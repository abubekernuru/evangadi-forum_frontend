import { useRef, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../../services/authService';
import './Auth.css';

function Register() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const usernameDom = useRef();
  const firstnameDom = useRef();
  const lastnameDom = useRef();
  const emailDom = useRef();
  const passwordDom = useRef();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    const usernameValue = usernameDom.current.value;
    const firstValue = firstnameDom.current.value;
    const lastValue = lastnameDom.current.value;
    const emailValue = emailDom.current.value;
    const passValue = passwordDom.current.value;

    if (!usernameValue || !firstValue || !lastValue || !emailValue || !passValue) {
      setError('Please provide all required information');
      setLoading(false);
      return;
    }

    if (passValue.length < 8) {
      setError('Password must be at least 8 characters long');
      setLoading(false);
      return;
    }

    try {
      await authService.register({
        username: usernameValue,
        first_name: firstValue,
        last_name: lastValue,
        email: emailValue,
        password: passValue,
      });
      alert('Registration successful! Please login.');
      navigate('/login');
    } catch (err) {
      const errorMessage = err?.response?.data?.msg || 'Registration failed';
      setError(errorMessage);
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="auth-page">
      <main className="auth-container">
        <div className="auth-card">
          <h2 className="auth-title">Register</h2>
          {error && <div className="error-message">{error}</div>}
          <form onSubmit={handleSubmit} className="auth-form">
            <label className="form-row">
              <span className="label">Username</span>
              <input 
                ref={usernameDom} 
                type="text" 
                placeholder='Choose a username' 
                required 
              />
            </label>
            <label className="form-row">
              <span className="label">First name</span>
              <input 
                ref={firstnameDom} 
                type="text" 
                placeholder='Your first name' 
                required 
              />
            </label>
            <label className="form-row">
              <span className="label">Last name</span>
              <input 
                ref={lastnameDom} 
                type="text" 
                placeholder='Your last name' 
                required 
              />
            </label>
            <label className="form-row">
              <span className="label">Email</span>
              <input 
                ref={emailDom} 
                type="email" 
                placeholder='your@email.com' 
                required 
              />
            </label>
            <label className="form-row">
              <span className="label">Password</span>
              <input 
                ref={passwordDom} 
                type="password" 
                placeholder='At least 8 characters' 
                required 
              />
            </label>
            <div className="actions">
              <button className="btn btn-primary" type="submit" disabled={loading}>
                {loading ? 'Creating Account...' : 'Register'}
              </button>
              <Link className="link" to="/login">
                Already have an account? Login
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

export default Register;