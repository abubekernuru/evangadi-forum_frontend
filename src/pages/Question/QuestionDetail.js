import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext';
import { questionService } from '../../services/questionService';
import { answerService } from '../../services/answerService';
import './QuestionDetail.css';

export default function QuestionDetail() {
  const { user } = useApp();
  const { id } = useParams();
  const [question, setQuestion] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [answerLoading, setAnswerLoading] = useState(false);
  const answerRef = useRef();

  useEffect(() => {
    let mounted = true;
    
    async function loadQuestionData() {
      try {
        const [questionData, answersData] = await Promise.all([
          questionService.getQuestionById(id),
          answerService.getAnswers(id)
        ]);
        
        if (mounted) {
          setQuestion(questionData.question);
          setAnswers(answersData.answers || []);
        }
      } catch (err) {
        if (mounted) {
          setError(err?.response?.data?.msg || 'Failed to load question');
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    loadQuestionData();
    return () => mounted = false;
  }, [id]);

  async function handleSubmitAnswer(e) {
    e.preventDefault();
    const answerContent = answerRef.current.value.trim();
    
    if (!answerContent) {
      alert('Please write an answer');
      return;
    }

    if (!user) {
      alert('Please login to post an answer');
      return;
    }

    setAnswerLoading(true);

    try {
      // FIX: Changed 'questionid' to 'question_id' to match backend
      await answerService.createAnswer({
        question_id: parseInt(id), // Changed to match backend field name
        answer: answerContent
      });

      // Refresh answers after successful post
      const answersData = await answerService.getAnswers(id);
      setAnswers(answersData.answers || []);
      answerRef.current.value = '';
      alert('Answer posted successfully!');
    } catch (err) {
      console.error('Post answer error:', err);
      const errorMessage = err?.response?.data?.msg || 'Failed to post answer. Please try again.';
      alert(errorMessage);
    } finally {
      setAnswerLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="question-detail-page">
        <div className="container-narrow">
          <div className="loading">Loading question...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="question-detail-page">
        <div className="container-narrow">
          <div className="error-message">{error}</div>
          <Link to="/" className="btn btn-primary">Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="question-detail-page">
      <div className="container-narrow">
        {question && (
          <article className="question-card">
            <h1 className="question-title">{question.title}</h1>
            <div className="question-meta">
              Asked by <strong>{question.username}</strong> • {new Date(question.created_at).toLocaleString()}
            </div>
            <div className="question-content">
              {question.description}
            </div>
          </article>
        )}

        <section className="answers-section">
          <div className="answers-header">
            <h2>Answers ({answers.length})</h2>
          </div>

          {user ? (
            <form onSubmit={handleSubmitAnswer} className="answer-form">
              <div className="form-group">
                <label htmlFor="answer" className="form-label">Your Answer</label>
                <textarea
                  ref={answerRef}
                  id="answer"
                  className="form-textarea"
                  rows="6"
                  placeholder="Write your answer here..."
                  required
                />
              </div>
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={answerLoading}
              >
                {answerLoading ? 'Posting Answer...' : 'Post Answer'}
              </button>
            </form>
          ) : (
            <div className="login-prompt">
              <p>
                Please <Link to="/login" className="login-link">login</Link> to post an answer.
              </p>
            </div>
          )}

          <div className="answers-list">
            {answers.length === 0 ? (
              <div className="no-answers">
                <p>No answers yet. Be the first to answer this question!</p>
              </div>
            ) : (
              answers.map(answer => (
                <div key={answer.answer_id} className="answer-card">
                  <div className="answer-meta">
                    Answered by <strong>{answer.username}</strong> • {new Date(answer.created_at).toLocaleString()}
                  </div>
                  <div className="answer-content">
                    {answer.answer}
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}