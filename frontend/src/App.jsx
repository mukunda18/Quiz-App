import { useState, useEffect } from 'react';
import * as api from './api';

function App() {
  const [view, setView] = useState('HOME');
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [submissions, setSubmissions] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (view === 'CATEGORIES') {
      setLoading(true);
      api.getCategories().then(data => {
        setCategories(data);
        setLoading(false);
      });
    }
  }, [view]);

  const startQuiz = async (category) => {
    setLoading(true);
    setSelectedCategory(category);
    const data = await api.getQuestions(category.id);
    setQuestions(data);
    setCurrentQuestionIndex(0);
    setSubmissions([]);
    setLoading(false);
    setView('QUIZ');
  };

  const handleAnswer = (choiceId) => {
    const newSubmissions = [
      ...submissions,
      { question_id: questions[currentQuestionIndex].id, choice_id: choiceId }
    ];
    setSubmissions(newSubmissions);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      finishQuiz(newSubmissions);
    }
  };

  const finishQuiz = async (finalSubmissions) => {
    setLoading(true);
    const data = await api.submitQuiz(finalSubmissions);
    setResult(data);
    setLoading(false);
    setView('RESULTS');
  };

  const reset = () => {
    setView('HOME');
    setResult(null);
    setSelectedCategory(null);
    setQuestions([]);
  };

  return (
    <div className="container">
      {view === 'HOME' && (
        <div className="home">
          <h1>Quiz Game</h1>
          <p style={{ textAlign: 'center', marginBottom: '2rem' }}>Test your knowledge across various categories!</p>
          <button onClick={() => setView('CATEGORIES')}>Start Quiz</button>
        </div>
      )}

      {view === 'CATEGORIES' && (
        <div className="categories">
          <h1>Select a Category</h1>
          {loading ? <p>Loading...</p> : (
            categories.map(cat => (
              <div key={cat.id} className="category-card" onClick={() => startQuiz(cat)}>
                <h3>{cat.name}</h3>
                <p>{cat.description}</p>
              </div>
            ))
          )}
          <button className="secondary" onClick={() => setView('HOME')}>Back</button>
        </div>
      )}

      {view === 'QUIZ' && questions.length > 0 && (
        <div className="quiz">
          <div className="progress">
            <div
              className="progress-bar"
              style={{ width: `${((currentQuestionIndex) / questions.length) * 100}%` }}
            ></div>
          </div>
          <h2>{selectedCategory.name}</h2>
          <p style={{ marginBottom: '1rem', fontWeight: 'bold' }}>
            Question {currentQuestionIndex + 1} of {questions.length}
          </p>
          <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>
            {questions[currentQuestionIndex].text}
          </p>
          <div className="choices">
            {questions[currentQuestionIndex].choices.map(choice => (
              <button
                key={choice.id}
                className="choice-btn"
                onClick={() => handleAnswer(choice.id)}
              >
                {choice.text}
              </button>
            ))}
          </div>
        </div>
      )}

      {view === 'RESULTS' && result && (
        <div className="results">
          <h1>Quiz Complete!</h1>
          <p>Your Score</p>
          <div className="score">{result.score} / {result.total}</div>
          <p style={{ marginBottom: '2rem' }}>
            {result.score === result.total ? "Perfect score! You're a genius!" :
              result.score > result.total / 2 ? "Great job! You know your stuff." :
                "Keep practicing! You'll get better."}
          </p>
          <button onClick={reset}>Play Again</button>
          <button className="secondary" onClick={() => setView('CATEGORIES')}>Pick Different Category</button>
        </div>
      )}

      {loading && view !== 'CATEGORIES' && <p style={{ textAlign: 'center' }}>Loading...</p>}
    </div>
  );
}

export default App;
