import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { submissionsAPI } from '../utils/api';
import './Home.css';

function Home() {
  const { user } = useAuth();
  const [userStats, setUserStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchUserStats();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchUserStats = async () => {
    try {
      console.log('Fetching user stats...');
      const submissions = await submissionsAPI.getMySubmissions();
      console.log('Submissions received:', submissions);
      
      const totalQuizzes = submissions.length;
      const totalScore = submissions.reduce((sum, sub) => sum + sub.score, 0);
      const averageScore = totalQuizzes > 0 ? Math.round(totalScore / totalQuizzes) : 0;
      const bestScore = submissions.length > 0 ? Math.max(...submissions.map(s => s.score)) : 0;
      
      const stats = {
        totalQuizzes,
        totalScore,
        averageScore,
        bestScore,
        recentSubmissions: submissions.slice(0, 5) // Last 5 quizzes
      };
      
      console.log('Calculated stats:', stats);
      setUserStats(stats);
    } catch (error) {
      console.error('Error fetching user stats:', error);
      // Set default stats even if there's an error
      setUserStats({
        totalQuizzes: 0,
        totalScore: 0,
        averageScore: 0,
        bestScore: 0,
        recentSubmissions: []
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="home">
        <div className="loading">Loading your dashboard...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="home">
        <div className="hero-section">
          <h1>Welcome to Quizzy</h1>
          <p>Test your knowledge with our interactive quiz platform</p>
          <div className="hero-buttons">
            <Link to="/signup" className="btn btn-primary">Get Started</Link>
            <Link to="/login" className="btn btn-secondary">Sign In</Link>
          </div>
        </div>

        <div className="features-section">
          <h2>Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>📚 Multiple Categories</h3>
              <p>Questions from various topics and difficulty levels</p>
            </div>
            <div className="feature-card">
              <h3>⏱️ Timer</h3>
              <p>Race against time with per-question timers</p>
            </div>
            <div className="feature-card">
              <h3>🏆 Leaderboard</h3>
              <p>Compete with others and track your progress</p>
            </div>
            <div className="feature-card">
              <h3>📊 Scoring</h3>
              <p>Earn points for correct answers and see your score</p>
            </div>
          </div>
        </div>

        <div className="cta-section">
          <h2>Ready to Challenge Yourself?</h2>
          <p>Join thousands of users testing their knowledge daily</p>
          <Link to="/signup" className="btn btn-primary">Create Account</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="home">
      <div className="hero-section">
        <h1>Welcome back, {user.username}! 👋</h1>
        <p>Ready to test your knowledge today?</p>
        <div className="hero-buttons">
          <Link to="/quizzes" className="btn btn-primary">Start New Quiz</Link>
          <Link to="/leaderboard" className="btn btn-secondary">View Leaderboard</Link>
        </div>
      </div>

      <div className="stats-section">
        <h2>Your Quiz Stats</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-number">{userStats?.totalQuizzes || 0}</div>
            <div className="stat-label">Quizzes Taken</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🎯</div>
            <div className="stat-number">{userStats?.bestScore || 0}</div>
            <div className="stat-label">Best Score</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📈</div>
            <div className="stat-number">{userStats?.averageScore || 0}</div>
            <div className="stat-label">Average Score</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🏆</div>
            <div className="stat-number">{userStats?.totalScore || 0}</div>
            <div className="stat-label">Total Points</div>
          </div>
        </div>
      </div>

      <div className="recent-quizzes-section">
        <h2>Recent Quizzes</h2>
        {userStats?.recentSubmissions && userStats.recentSubmissions.length > 0 ? (
          <div className="recent-quizzes-grid">
            {userStats.recentSubmissions.map((submission, index) => (
              <div key={submission._id} className="quiz-result-card">
                <div className="quiz-result-header">
                  <span className="quiz-number">Quiz #{userStats.totalQuizzes - index}</span>
                  <span className="quiz-date">
                    {new Date(submission.submittedAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="quiz-score">
                  <span className="score-number">{submission.score}</span>
                  <span className="score-label">points</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-quizzes-message">
            <p>No quizzes taken yet. Start your first quiz to see your stats!</p>
            <Link to="/quiz" className="btn btn-primary">Take Your First Quiz</Link>
          </div>
        )}
      </div>

      <div className="features-section">
        <h2>What's New</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>🎯 Smart Scoring</h3>
            <p>+5 points for correct answers, -1 for wrong ones</p>
          </div>
          <div className="feature-card">
            <h3>⏱️ Timer Challenge</h3>
            <p>30 seconds per question to keep you on your toes</p>
          </div>
          <div className="feature-card">
            <h3>📊 Progress Tracking</h3>
            <p>Monitor your improvement over time</p>
          </div>
          <div className="feature-card">
            <h3>🏆 Global Leaderboard</h3>
            <p>Compete with users worldwide</p>
          </div>
        </div>
      </div>

      <div className="cta-section">
        <h2>Ready for Another Challenge?</h2>
        <p>Keep improving your knowledge and climb the leaderboard!</p>
        <Link to="/quiz" className="btn btn-primary">Take Another Quiz</Link>
      </div>
    </div>
  );
}

export default Home; 