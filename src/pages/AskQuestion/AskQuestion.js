import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext';
import { questionService } from '../../services/questionService';
import './AskQuestion.css';

export default function AskQuestion() {
  const { user } = useApp();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!title.trim() || !description.trim()) {
      setError('Please provide both title and description');
      return;
    }

    if (title.length > 200) {
      setError('Title must be less than 200 characters');
      return;
    }

    if (!user) {
      setError('Please login to ask a question');
      return;
    }

    setLoading(true);

    try {
      await questionService.createQuestion({
        title: title.trim(),
        description: description.trim()
      });
      
      alert('Question posted successfully!');
      navigate('/');
    } catch (err) {
      setError(err?.response?.data?.msg || 'Failed to post question');
    } finally {
      setLoading(false);
    }
  }

  // Redirect if not logged in
  if (!user) {
    return (
      <div className="ask-question-page">
        <div className="container-narrow">
          <div className="auth-required">
            <h2>Authentication Required</h2>
            <p>Please log in to ask a question.</p>
            <Link to="/login" className="btn btn-primary">Go to Login</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ask-question-page">
      <div className="container-narrow">
        <h1 className="ask-title">Ask a Question</h1>
        
        {error && (
          <div className="error-message">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="ask-form">
          <div className="form-group">
            <label htmlFor="title" className="form-label">
              Question Title *
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What's your programming question? Be specific."
              className="form-input"
              maxLength={200}
              required
            />
            <div className="char-count">
              {title.length}/200 characters
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description" className="form-label">
              Question Description *
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your problem in detail. Include what you've tried and what you expected to happen."
              rows="8"
              className="form-textarea"
              required
            />
          </div>

          <div className="form-actions">
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Posting Question...' : 'Post Question'}
            </button>
            <button 
              type="button" 
              onClick={() => navigate('/')}
              className="btn btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>

        <div className="writing-tips">
          <h3>Writing a Good Question</h3>
          <ul className="tips-list">
            <li>✓ Summarize your problem in a one-line title</li>
            <li>✓ Describe your problem in more detail</li>
            <li>✓ Describe what you tried and what you expected to happen</li>
            <li>✓ Review your question and post it to the site</li>
          </ul>
        </div>
      </div>
    </div>
  );
}