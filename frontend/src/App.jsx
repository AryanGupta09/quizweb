import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import { AuthProvider, useAuth } from './context/AuthContext';
import Home from './pages/Home.jsx';
import Landing from './pages/Landing.jsx';
import QuizPage from './pages/QuizPage.jsx';
import LeaderboardPage from './pages/LeaderboardPage.jsx';
import Login from './components/Login.jsx';
import Signup from './components/Signup.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import Breadcrumb from './components/Breadcrumb.jsx';
import QuizzesPage from './pages/QuizzesPage.jsx';

function AuthenticatedApp() {
  const { user, logout } = useAuth();

  return (
    <div className="App">
      <nav className="navbar">
        <div className="nav-brand">
          <Link to="/">Quizzy</Link>
        </div>
        <div className="nav-links">
          <Link to="/">Dashboard</Link>
          <Link to="/quizzes">Quiz</Link>
          <Link to="/leaderboard">Leaderboard</Link>
          <div className="user-menu">
            <span>Welcome, {user?.username}!</span>
            <button onClick={logout} className="btn btn-secondary">Logout</button>
          </div>
        </div>
      </nav>
      
      <Breadcrumb />
      
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quiz" element={
            <ProtectedRoute>
              <QuizPage />
            </ProtectedRoute>
          } />
          <Route path="/quiz/:topic/:difficulty" element={
            <ProtectedRoute>
              <QuizPage />
            </ProtectedRoute>
          } />
          <Route path="/leaderboard" element={
            <ProtectedRoute>
              <LeaderboardPage />
            </ProtectedRoute>
          } />
          <Route path="/quizzes" element={<QuizzesPage />} />
        </Routes>
      </main>
      <footer className="landing-footer">
        <div className="footer-content">
          <span>&copy; {new Date().getFullYear()} Aryan Gupta. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}

function UnauthenticatedApp() {
  return (
    <div className="App">
      <nav className="navbar">
        <div className="nav-brand">
          <Link to="/">Quizzy</Link>
        </div>
        <div className="nav-links">
          <Link to="/login">Login</Link>
          <Link to="/signup">Signup</Link>
        </div>
      </nav>
      
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </main>
      <footer className="landing-footer">
        <div className="footer-content">
          <span>&copy; {new Date().getFullYear()} Aryan Gupta. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}

function AppContent() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  return user ? <AuthenticatedApp /> : <UnauthenticatedApp />;
}

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Router>
          <AppContent />
        </Router>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App; 