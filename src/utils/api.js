// API utility for communicating with backend
const API_BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:5000';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // User authentication methods
  async saveUserData(userData) {
    return this.request('/api/auth/save-user', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async getUserData(userId) {
    return this.request(`/api/auth/user/${userId}`, {
      method: 'GET',
    });
  }

  async updateUserData(userId, userData) {
    return this.request(`/api/auth/user/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }

  async deleteUserData(userId) {
    return this.request(`/api/auth/user/${userId}`, {
      method: 'DELETE',
    });
  }

  // Login session methods
  async createLoginSession(sessionData) {
    return this.request('/api/auth/login-session', {
      method: 'POST',
      body: JSON.stringify(sessionData),
    });
  }

  async getLoginSessions(userId) {
    return this.request(`/api/auth/login-sessions/${userId}`, {
      method: 'GET',
    });
  }
}

export default new ApiService();
