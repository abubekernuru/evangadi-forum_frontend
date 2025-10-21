import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext';
import { questionService } from '../../services/questionService';
import './Home.css';

export default function Home(){
  const { user } = useApp();
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    
    async function fetchQuestions(){
      try {
        const data = await questionService.getAllQuestions();
        if (mounted) {
          setQuestions(data.questions || []);
        }
      } catch (err) {
        if (mounted) {
          setError(err?.response?.data?.msg || 'Failed to load questions');
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }
    
    fetchQuestions();
    return () => mounted = false;
  }, []);

  return (
    <div className="home-page">
      <div className="home-container">
        <div className="home-topbar">
          <div className="welcome">
            {user ? `Welcome, ${user.username}` : 'Welcome, Guest'}
          </div>
          {user && (
            <div>
              <Link to="/ask" className="btn ask-btn">Ask Question</Link>
            </div>
          )}
        </div>
        
        <h1 className="home-title-main">Recent Questions</h1>
        
        {loading && <p className="loading-text">Loading questions...</p>}
        {error && <p className="error-text">{error}</p>}
        
        {!loading && !error && (
          <div className="home-list">
            {questions.length === 0 ? (
              <div className="empty-state">
                <p>No questions yet. Be the first to ask!</p>
                {user && (
                  <Link to="/ask" className="btn ask-btn" style={{marginTop: '1rem'}}>
                    Ask First Question
                  </Link>
                )}
              </div>
            ) : (
              questions.map(q => (
                <article key={q.question_id} className="home-item">
                  <div className="home-item-row">
                    <h3 className="home-title">
                      <Link to={`/question/${q.question_id}`} className="home-title-link">
                        {q.title}
                      </Link>
                    </h3>
                    <Link to={`/question/${q.question_id}`} className="home-go">›</Link>
                  </div>
                  <div className="home-meta">
                    Asked by {q.username} • {new Date(q.created_at).toLocaleDateString()}
                  </div>
                  {/* Description is HIDDEN as required - only shows on question detail page */}
                </article>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}