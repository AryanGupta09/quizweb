import { useState, useEffect } from 'react';
import { leaderboardAPI } from '../utils/api';
import './LeaderboardPage.css';

function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const data = await leaderboardAPI.getLeaderboard();
      
      if (Array.isArray(data)) {
        setLeaderboard(data);
        setLoading(false);
      } else {
        setError('Failed to fetch leaderboard');
        setLoading(false);
      }
    } catch (err) {
      setError('Network error');
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="leaderboard-container">
        <div className="loading">Loading leaderboard...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="leaderboard-container">
        <div className="error-message">{error}</div>
        <button className="btn btn-primary" onClick={fetchLeaderboard}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="leaderboard-container">
      <div className="leaderboard-header">
        <h1>🏆 Leaderboard</h1>
        <p>Top performers in Quizzy</p>
      </div>

      {leaderboard.length === 0 ? (
        <div className="no-data">
          <h2>No scores yet</h2>
          <p>Be the first to take a quiz and appear on the leaderboard!</p>
        </div>
      ) : (
        <div className="leaderboard-table">
          <div className="table-header">
            <div className="rank">Rank</div>
            <div className="username">Username</div>
            <div className="score">Score</div>
          </div>
          
          {leaderboard.map((user, index) => (
            <div key={user.userId} className={`table-row ${index < 3 ? 'top-three' : ''}`}>
              <div className="rank">
                {index === 0 && '🥇'}
                {index === 1 && '🥈'}
                {index === 2 && '🥉'}
                {index > 2 && `#${index + 1}`}
              </div>
              <div className="username">{user.username}</div>
              <div className="score">{user.score} pts</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default LeaderboardPage; 