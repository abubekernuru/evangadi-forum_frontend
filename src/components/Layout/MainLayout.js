import React from 'react';
import { useApp } from '../../contexts/AppContext';
import Header from '../UI/Header/Header';
import Footer from '../UI/Footer/Footer';
import './Layout.css';

const MainLayout = ({ children }) => {
  const { loading } = useApp();

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Loading...</div>
      </div>
    );
  }

  return (
    <div className="main-layout">
      <Header />
      <main className="main-content">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;