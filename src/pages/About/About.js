import React from 'react';
import './About.css';

export default function About() {
  return (
    <div className="about-page">
      <div className="container-narrow">
        <div className="about-hero">
          <h1>About Evangadi Network</h1>
          <p className="about-subtitle">
            Empowering students through community-driven learning
          </p>
        </div>

        <div className="about-content">
          <section className="about-section">
            <h2>Our Mission</h2>
            <p>
              Evangadi Network is dedicated to providing quality education and creating 
              a supportive community for students learning programming and technology skills. 
              We believe in learning by doing and supporting each other through collaboration.
            </p>
          </section>

          <section className="about-section">
            <h2>What is Evangadi Forum?</h2>
            <p>
              The Evangadi Forum is a Q&A platform designed specifically for Evangadi students 
              to ask programming-related questions and get answers from fellow students and instructors. 
              It's a safe space to learn, share knowledge, and grow together.
            </p>
          </section>

          <section className="about-section">
            <h2>Our Values</h2>
            <div className="values-grid">
              <div className="value-card">
                <h3>🤝 Community First</h3>
                <p>We believe in the power of community and collaborative learning.</p>
              </div>
              <div className="value-card">
                <h3>💡 Practical Learning</h3>
                <p>Focus on real-world programming problems and solutions.</p>
              </div>
              <div className="value-card">
                <h3>🚀 Growth Mindset</h3>
                <p>Every question is an opportunity to learn and grow together.</p>
              </div>
              <div className="value-card">
                <h3>🔒 Safe Environment</h3>
                <p>A respectful space where everyone feels comfortable asking questions.</p>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>How to Use the Forum</h2>
            <ol className="usage-steps">
              <li>
                <strong>Create an account</strong> - Join our community of learners
              </li>
              <li>
                <strong>Ask questions</strong> - Get help with programming challenges
              </li>
              <li>
                <strong>Answer questions</strong> - Help others and reinforce your knowledge
              </li>
              <li>
                <strong>Learn together</strong> - Collaborate and grow as a developer
              </li>
            </ol>
          </section>

          <section className="about-section contact-section">
            <h2>Get in Touch</h2>
            <p>
              Have questions about Evangadi Network? We'd love to hear from you.
            </p>
            <div className="contact-info">
              <p>📧 Email: support@evangadi.com</p>
              <p>🌐 Website: www.evangadi.com</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}