import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { questionsAPI, submissionsAPI } from '../utils/api';
import './QuizPage.css';

async function fetchExternalQuestions(topic, difficulty) {
  let url = `https://opentdb.com/api.php?amount=10&type=multiple`;
  const categoryMap = {
    'python': 18, 'java': 18, 'c++': 18, 'data-structures': 18, 'algorithms': 18, 'web-development': 18, 'databases': 18, 'computer-networks': 18, 'operating-systems': 18, 'programming': 18,
  };
  // 1. Try with topic and difficulty
  let tryUrl = url;
  if (difficulty) tryUrl += `&difficulty=${difficulty}`;
  if (topic && categoryMap[topic]) tryUrl += `&category=${categoryMap[topic]}`;
  let res = await fetch(tryUrl);
  let data = await res.json();
  const norm = s => (s || '').toString().trim().toLowerCase();
  if (data.results && data.results.length > 0) return data.results.map((q, idx) => {
    const decode = str => decodeURIComponent(str.replace(/&#\d+;/g, m => String.fromCharCode(m.match(/\d+/)[0]))
      .replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'));
    const allOptions = [
      ...q.incorrect_answers.map(a => decode(a)),
      decode(q.correct_answer)
    ];
    const options = shuffleArray(allOptions).map(opt => ({ display: opt, value: norm(opt) }));
    return {
      _id: `${q.question}-${idx}`,
      question: decode(q.question),
      options,
      correct_answer: norm(decode(q.correct_answer)),
    };
  });
  // 2. Try with just topic (category)
  if (topic && categoryMap[topic]) {
    let fallbackUrl = url + `&category=${categoryMap[topic]}`;
    res = await fetch(fallbackUrl);
    data = await res.json();
    if (data.results && data.results.length > 0) return data.results.map((q, idx) => {
      const decode = str => decodeURIComponent(str.replace(/&#\d+;/g, m => String.fromCharCode(m.match(/\d+/)[0]))
        .replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'));
      const allOptions = [
        ...q.incorrect_answers.map(a => decode(a)),
        decode(q.correct_answer)
      ];
      const options = shuffleArray(allOptions).map(opt => ({ display: opt, value: norm(opt) }));
      return {
        _id: `${q.question}-${idx}`,
        question: decode(q.question),
        options,
        correct_answer: norm(decode(q.correct_answer)),
      };
    });
  }
  // 3. Try with no filters (any questions)
  res = await fetch(url);
  data = await res.json();
  if (data.results && data.results.length > 0) return data.results.map((q, idx) => {
    const decode = str => decodeURIComponent(str.replace(/&#\d+;/g, m => String.fromCharCode(m.match(/\d+/)[0]))
      .replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'));
    const allOptions = [
      ...q.incorrect_answers.map(a => decode(a)),
      decode(q.correct_answer)
    ];
    const options = shuffleArray(allOptions).map(opt => ({ display: opt, value: norm(opt) }));
    return {
      _id: `${q.question}-${idx}`,
      question: decode(q.question),
      options,
      correct_answer: norm(decode(q.correct_answer)),
    };
  });
  // 4. If still nothing, return []
  return [];
}

function shuffleArray(array) {
  // Fisher-Yates shuffle
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function QuizPage() {
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(30);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const navigate = useNavigate();
  const { topic, difficulty } = useParams();

  useEffect(() => {
    if (topic && difficulty) {
      fetchExternalQuestions(topic, difficulty)
        .then(qs => {
          setQuestions(qs);
          setLoading(false);
        })
        .catch(() => {
          setError('Failed to fetch external questions');
          setLoading(false);
        });
    } else {
      fetchQuestions();
    }
    // eslint-disable-next-line
  }, [topic, difficulty]);

  useEffect(() => {
    if (timeLeft > 0 && !quizCompleted) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !quizCompleted) {
      handleNextQuestion();
    }
  }, [timeLeft, quizCompleted]);

  const fetchQuestions = async () => {
    try {
      const data = await questionsAPI.getQuestions();
      if (Array.isArray(data)) {
        setQuestions(data);
        setLoading(false);
      } else {
        setError('Failed to fetch questions');
        setLoading(false);
      }
    } catch (err) {
      setError('Network error');
      setLoading(false);
    }
  };

  const handleAnswerSelect = (answerText) => {
    console.log('Selected answer:', answerText);
    setSelectedAnswer(answerText);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer !== null) {
      let answerValue = selectedAnswer;
      if (topic && difficulty) {
        // For API quizzes, store normalized value
        answerValue = selectedAnswer;
      } else {
        // For DB quizzes, store index
        answerValue = questions[currentQuestionIndex].options.findIndex(opt => opt.display === selectedAnswer);
      }
      setAnswers({
        ...answers,
        [questions[currentQuestionIndex]._id]: answerValue
      });
    }
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setTimeLeft(30);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = async () => {
    // Gather all answers, including the last one if selected
    let allAnswers = { ...answers };
    if (selectedAnswer !== null) {
      let answerValue = selectedAnswer;
      if (topic && difficulty) {
        answerValue = selectedAnswer;
      } else {
        answerValue = questions[currentQuestionIndex].options.findIndex(opt => opt.display === selectedAnswer);
      }
      allAnswers[questions[currentQuestionIndex]._id] = answerValue;
    }
    setQuizCompleted(true);
    // If using external API, just show score locally
    if (topic && difficulty) {
      let localScore = 0;
      questions.forEach((q, idx) => {
        const userAnswer = allAnswers[q._id];
        const correct = q.correct_answer;
        // Normalize both answers for comparison
        const norm = s => (s || '').toString().trim().toLowerCase();
        const isCorrect = userAnswer && norm(userAnswer) === norm(correct);
        console.log(`Q${idx+1}: user='${userAnswer}' | correct='${correct}' | match=${isCorrect} | normUser='${norm(userAnswer)}' | normCorrect='${norm(correct)}'`);
        if (isCorrect) localScore += 1;
      });
      setScore(localScore);
      return;
    }
    // Otherwise, submit to backend
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Please login to submit your answers');
        return;
      }
      const data = await submissionsAPI.submitAnswers(allAnswers);
      if (data.score !== undefined) {
        setScore(data.score);
        setQuizCompleted(true);
      } else if (data.message && data.message.toLowerCase().includes('token')) {
        setError('Session expired. Please login again.');
        setTimeout(() => {
          localStorage.removeItem('token');
          localStorage.removeItem('user'); // Remove user info as well
          navigate('/login');
        }, 2000);
      } else {
        setError(data.message || 'Failed to submit answers');
      }
    } catch (err) {
      setError('Network error');
    }
  };

  if (loading) {
    return (
      <div className="quiz-container">
        <div className="loading">Loading questions...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="quiz-container">
        <div className="error-message">{error}</div>
        <button className="btn btn-primary" onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    );
  }

  if (quizCompleted) {
    return (
      <div className="quiz-container">
        <div className="quiz-results">
          <h2>Quiz Completed!</h2>
          <div className="score-display">
            <h3>Your Score: {score}</h3>
            <p>Out of {questions.length} questions</p>
          </div>
          <div className="result-buttons">
            <button className="btn btn-primary" onClick={() => navigate('/leaderboard')}>
              View Leaderboard
            </button>
            <button className="btn btn-secondary" onClick={() => window.location.reload()}>
              Take Quiz Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="quiz-container">
        <div className="no-questions">
          <div className="no-questions-icon">📝</div>
          <h2>No Questions Available</h2>
          <p>It looks like there are no questions in the database yet. This might be because:</p>
          <ul>
            <li>The database hasn't been seeded with sample questions</li>
            <li>There's a connection issue with the backend</li>
            <li>The questions are being updated</li>
          </ul>
          <div className="no-questions-actions">
            <button className="btn btn-primary" onClick={fetchQuestions}>
              Try Again
            </button>
            <button className="btn btn-secondary" onClick={() => navigate('/')}> 
              Go to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  console.log('Current answers:', answers);
  if (questions.length > 0) {
    console.log('Current question correct answer:', questions[currentQuestionIndex]?.correct_answer);
  }

  return (
    <div className="quiz-flex-layout">
      <div className="quiz-main">
        <div className="question-card">
          <h2 className="question-text">{currentQuestion.question}</h2>
          <div className="options">
            {currentQuestion.options.map((option, index) => {
              const isApiOption = typeof option === 'object' && option !== null && 'display' in option && 'value' in option;
              const display = isApiOption ? option.display : option;
              const value = isApiOption ? option.value : option;
              return (
                <button
                  key={index}
                  className={`option-btn ${selectedAnswer === value ? 'selected' : ''}`}
                  onClick={() => handleAnswerSelect(value)}
                >
                  {display}
                </button>
              );
            })}
          </div>
          <div className="quiz-controls">
            <button 
              className="btn btn-primary"
              onClick={handleNextQuestion}
              disabled={selectedAnswer === null}
            >
              {currentQuestionIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
            </button>
          </div>
        </div>
      </div>
      <aside className="quiz-sidebar">
        <button
          className="btn btn-danger finish-btn"
          onClick={finishQuiz}
          disabled={quizCompleted}
          style={{ marginBottom: '2rem', width: '100%' }}
        >
          Finish Quiz
        </button>
        <div className="sidebar-timer">
          <span className="timer-label">Time Left</span>
          <div className="sidebar-timer-value">{timeLeft}s</div>
        </div>
        <div className="sidebar-progress">
          <span className="progress-label">Question</span>
          <div className="sidebar-progress-value">{currentQuestionIndex + 1} / {questions.length}</div>
        </div>
      </aside>
    </div>
  );
}

export default QuizPage; 