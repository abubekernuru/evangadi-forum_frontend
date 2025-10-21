import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../../contexts/AppContext';
import classes from './Header.module.css';
import logo from '../../../assets/images/evangai-logo.png';

const Header = () => {
  const { user, logout } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Safely get username from user object
  const username =
    user?.username ||
    (typeof user === 'string' ? user : null) ||
    user?.user?.username ||
    '';

  return (
    <header className={classes.header}>
      <div className={classes.container}>
        {/* Logo */}
        <div className={classes.logo}>
          <Link to="/">
            <img src={logo} alt="Evangadi Forum" />
          </Link>
        </div>

        {/* Mobile menu checkbox */}
        <input type="checkbox" id="nav-toggle" className={classes.navToggle} />
        <label htmlFor="nav-toggle" className={classes.menuBtn}>
          <span className={classes.bar}></span>
          <span className={classes.bar}></span>
          <span className={classes.bar}></span>
        </label>

        {/* Navigation */}
        <nav className={classes.nav}>
          <Link to="/" className={classes.navLink}>Home</Link>
          <Link to="/about" className={classes.navLink}>About</Link>

          {username ? (
            <>
              <span className={classes.userWelcome}>👋 {username}</span>
              <Link to="/ask" className={`${classes.navLink} ${classes.askBtn}`}>
                Ask Question
              </Link>
              <button onClick={handleLogout} className={`${classes.navLink} ${classes.logoutBtn}`}>
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className={`${classes.navLink} ${classes.loginBtn}`}>
              Sign In
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
