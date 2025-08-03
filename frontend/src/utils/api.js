const API_BASE_URL = 'http://localhost:5000/api';

// Helper function to get auth headers
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
};

// Auth API calls
export const authAPI = {
  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Login failed');
    }
    
    return data;
  },

  signup: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Signup failed');
    }
    
    return data;
  },
};

// Questions API calls
export const questionsAPI = {
  getQuestions: async () => {
    const response = await fetch(`${API_BASE_URL}/questions`, {
      headers: getAuthHeaders(),
    });
    return response.json();
  },

  addQuestion: async (questionData) => {
    const response = await fetch(`${API_BASE_URL}/questions/add`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(questionData),
    });
    return response.json();
  },
};

// Submissions API calls
export const submissionsAPI = {
  submitAnswers: async (answers) => {
    const response = await fetch(`${API_BASE_URL}/submissions/submit`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ answers }),
    });
    return response.json();
  },

  getMySubmissions: async () => {
    const response = await fetch(`${API_BASE_URL}/submissions/me`, {
      headers: getAuthHeaders(),
    });
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch submissions');
    }
    
    return data;
  },
};

// Leaderboard API calls
export const leaderboardAPI = {
  getLeaderboard: async () => {
    const response = await fetch(`${API_BASE_URL}/leaderboard`, {
      headers: getAuthHeaders(),
    });
    return response.json();
  },
}; 