import { Link } from 'react-router-dom';
import './Landing.css';

function Landing() {
  const motivationalQuotes = [
    {
      text: "The only way to do great work is to love what you do.",
      author: "Steve Jobs"
    },
    {
      text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
      author: "Winston Churchill"
    },
    {
      text: "The future belongs to those who believe in the beauty of their dreams.",
      author: "Eleanor Roosevelt"
    },
    {
      text: "Knowledge is power. Information is liberating. Education is the premise of progress.",
      author: "Kofi Annan"
    }
  ];

  const features = [
    {
      icon: "🧠",
      title: "Test Your Knowledge",
      description: "Challenge yourself with questions from various categories and difficulty levels"
    },
    {
      icon: "⏱️",
      title: "Race Against Time",
      description: "Each question has a timer to keep you on your toes and test your quick thinking"
    },
    {
      icon: "🏆",
      title: "Compete & Win",
      description: "Earn points for correct answers and compete on our real-time leaderboard"
    },
    {
      icon: "📊",
      title: "Track Progress",
      description: "Monitor your performance and see how you improve over time"
    },
    {
      icon: "🎯",
      title: "Smart Scoring",
      description: "+5 points for correct answers, -1 for wrong ones - every decision matters"
    },
    {
      icon: "🌟",
      title: "Daily Challenges",
      description: "New questions added regularly to keep your mind sharp and engaged"
    }
  ];

  return (
    <div className="landing">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to <span className="highlight">Quizzy</span>
          </h1>
          <p className="hero-subtitle">
            Where knowledge meets challenge, and learning becomes an adventure
          </p>
          <div className="hero-buttons">
            <Link to="/signup" className="btn btn-primary btn-large">
              Get Started
            </Link>
            <Link to="/login" className="btn btn-secondary btn-large">
              Sign In
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-quiz-icon">
            {/* You can replace this emoji with an SVG for a more custom look */}
            <span role="img" aria-label="Quiz" style={{ fontSize: '15rem', display: 'block', textAlign: 'center', filter: 'drop-shadow(0 4px 24px rgba(0,0,0,0.12))' }}>
              📝
            </span>
          </div>
        </div>
      </section>

      {/* Motivational Quote Section */}
      <section className="quote-section">
        <div className="quote-container">
          <div className="quote-content">
            <h2>Words of Wisdom</h2>
            <div className="quote-carousel">
              {motivationalQuotes.map((quote, index) => (
                <div key={index} className="quote-item">
                  <blockquote>"{quote.text}"</blockquote>
                  <cite>— {quote.author}</cite>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose Quizzy?</h2>
          <p className="section-subtitle">
            Join thousands of learners who are already challenging themselves daily
          </p>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">10K+</div>
              <div className="stat-label">Active Users</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Questions</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Categories</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <h2>Ready to Start Your Learning Journey?</h2>
          <p>Join our community of knowledge seekers and challenge yourself today!</p>
          <div className="cta-buttons">
            <Link to="/signup" className="btn btn-primary btn-large">
              Create Account
            </Link>
            <Link to="/login" className="btn btn-outline btn-large">
              Already have an account? Sign In
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Landing; 