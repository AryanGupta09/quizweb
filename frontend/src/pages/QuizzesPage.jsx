import { Link } from 'react-router-dom';
import './QuizPage.css';

const quizzes = [
  { title: 'Python Basics', topic: 'python', difficulty: 'easy', desc: 'Intro to Python programming.' },
  { title: 'Python Advanced', topic: 'python', difficulty: 'hard', desc: 'Advanced Python concepts.' },
  { title: 'Java Fundamentals', topic: 'java', difficulty: 'easy', desc: 'Core Java programming.' },
  { title: 'Java OOP', topic: 'java', difficulty: 'medium', desc: 'Object-Oriented Java.' },
  { title: 'C++ Basics', topic: 'c++', difficulty: 'easy', desc: 'C++ syntax and basics.' },
  { title: 'C++ STL', topic: 'c++', difficulty: 'medium', desc: 'Standard Template Library.' },
  { title: 'Data Structures (Easy)', topic: 'data-structures', difficulty: 'easy', desc: 'Arrays, Stacks, Queues.' },
  { title: 'Data Structures (Hard)', topic: 'data-structures', difficulty: 'hard', desc: 'Trees, Graphs, Heaps.' },
  { title: 'Algorithms (Easy)', topic: 'algorithms', difficulty: 'easy', desc: 'Sorting, Searching.' },
  { title: 'Algorithms (Hard)', topic: 'algorithms', difficulty: 'hard', desc: 'DP, Graph Algorithms.' },
  { title: 'Web Development', topic: 'web-development', difficulty: 'medium', desc: 'HTML, CSS, JS.' },
  { title: 'Databases', topic: 'databases', difficulty: 'medium', desc: 'SQL, NoSQL, DBMS.' },
  { title: 'Computer Networks', topic: 'computer-networks', difficulty: 'medium', desc: 'OSI, TCP/IP, Routing.' },
  { title: 'Operating Systems', topic: 'operating-systems', difficulty: 'medium', desc: 'Processes, Memory, Scheduling.' },
  { title: 'Programming Concepts', topic: 'programming', difficulty: 'easy', desc: 'General programming knowledge.' },
  { title: 'Programming Concepts (Hard)', topic: 'programming', difficulty: 'hard', desc: 'Advanced programming topics.' },
  { title: 'JavaScript Basics', topic: 'web-development', difficulty: 'easy', desc: 'JS syntax and DOM.' },
  { title: 'HTML & CSS', topic: 'web-development', difficulty: 'easy', desc: 'Web page structure and style.' },
  { title: 'SQL Queries', topic: 'databases', difficulty: 'easy', desc: 'Basic SQL commands.' },
  { title: 'NoSQL Databases', topic: 'databases', difficulty: 'hard', desc: 'MongoDB, Redis, etc.' },
  { title: 'OOP Concepts', topic: 'programming', difficulty: 'medium', desc: 'Classes, Inheritance, Polymorphism.' },
  { title: 'Recursion', topic: 'algorithms', difficulty: 'medium', desc: 'Recursive problem solving.' },
  { title: 'Graph Theory', topic: 'algorithms', difficulty: 'hard', desc: 'Graphs, BFS, DFS.' },
  { title: 'Heap & Priority Queue', topic: 'data-structures', difficulty: 'medium', desc: 'Heap, Priority Queue.' },
];

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function QuizzesPage() {
  return (
    <div className="quiz-container">
      <h1 style={{ textAlign: 'center', marginBottom: '2rem', color: '#333' }}>Quizzes</h1>
      <div className="quizzes-grid">
        {quizzes.map((quiz, idx) => (
          <div className="quiz-card" key={idx}>
            <div className="quiz-card-header">
              <h2>{quiz.title}</h2>
            </div>
            <p className="quiz-card-desc">{quiz.desc}</p>
            <div className={`difficulty-label ${quiz.difficulty}`}>Difficulty: {capitalize(quiz.difficulty)}</div>
            <Link to={`/quiz/${quiz.topic}/${quiz.difficulty}`} className="btn btn-primary quiz-card-btn">
              Take Quiz
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default QuizzesPage; 