/**
 * Authentication Service
 * Handles all authentication-related API calls
 */
class AuthService {
  /**
   * Login user with email and password
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Promise<{user: Object, token: string}>}
   */
  async login(email, password) {
    // TODO: Uncomment when backend is ready
    // const response = await apiClient.post(API_ENDPOINTS.AUTH.LOGIN, {
    //   email,
    //   password,
    // });

    // Mock response for development
    if (email === 'admin@example.com' && password === 'password123') {
      const mockResponse = {
        user: {
          id: 1,
          name: 'Admin User',
          email: email,
          role: 'admin',
        },
        token: 'mock-jwt-token-' + Date.now(),
      };

      return mockResponse;
    }

    throw new Error('Invalid credentials');
  }

  /**
   * Register new user
   * @param {Object} userData - User registration data
   * @returns {Promise<{user: Object, token: string}>}
   */
  async register(userData) {
    // TODO: Uncomment when backend is ready
    // const response = await apiClient.post(API_ENDPOINTS.AUTH.REGISTER, userData);
    // return response.data;

    // Mock response for development
    const mockResponse = {
      user: {
        id: Date.now(),
        name: userData.name,
        email: userData.email,
        role: 'user',
      },
      token: 'mock-jwt-token-' + Date.now(),
    };

    return mockResponse;
  }

  /**
   * Logout user
   * @returns {Promise<void>}
   */
  async logout() {
    // TODO: Uncomment when backend is ready
    // await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);

    // Clear local storage
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
  }

  /**
   * Refresh authentication token
   * @returns {Promise<{token: string}>}
   */
  async refreshToken() {
    // TODO: Uncomment when backend is ready
    // const response = await apiClient.post(API_ENDPOINTS.AUTH.REFRESH);
    // return response.data;

    // Mock response for development
    return {
      token: 'mock-refreshed-token-' + Date.now(),
    };
  }

  /**
   * Get current user profile
   * @returns {Promise<Object>}
   */
  async getProfile() {
    // TODO: Uncomment when backend is ready
    // const response = await apiClient.get(API_ENDPOINTS.AUTH.PROFILE);
    // return response.data;

    // Mock response for development
    const userData = localStorage.getItem('userData');
    if (userData) {
      return JSON.parse(userData);
    }
    throw new Error('No user profile found');
  }

  /**
   * Update user profile
   * @param {Object} profileData - Updated profile data
   * @returns {Promise<Object>}
   */
  async updateProfile(profileData) {
    // TODO: Uncomment when backend is ready
    // const response = await apiClient.put(API_ENDPOINTS.AUTH.PROFILE, profileData);
    // return response.data;

    // Mock response for development
    const currentUser = JSON.parse(localStorage.getItem('userData') || '{}');
    const updatedUser = { ...currentUser, ...profileData };
    localStorage.setItem('userData', JSON.stringify(updatedUser));
    return updatedUser;
  }
}

export default new AuthService();