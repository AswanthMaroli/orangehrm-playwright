/**
 * TestData - Centralized test data management
 * 
 * Design Decision: Separating test data from test logic:
 * - Easy to maintain and update test data
 * - Supports data-driven testing
 * - Prevents hardcoding values in tests
 * - Enables environment-specific data
 */
class TestData {
  // OrangeHRM Demo Credentials
  static CREDENTIALS = {
    VALID: {
      username: 'Admin',
      password: 'admin123'
    },
    INVALID: {
      username: 'InvalidUser',
      password: 'InvalidPass'
    },
    EMPTY: {
      username: '',
      password: ''
    }
  };

  // Test user data
  static USERS = {
    ADMIN: {
      username: 'Admin',
      password: 'admin123',
      role: 'Admin'
    }
  };

  // Error messages
  static ERROR_MESSAGES = {
    INVALID_CREDENTIALS: 'Invalid credentials',
    REQUIRED_FIELD: 'Required',
    EMPTY_USERNAME: 'Username cannot be empty',
    EMPTY_PASSWORD: 'Password cannot be empty'
  };

  // Dashboard elements
  static DASHBOARD = {
    WIDGETS: [
      'Time at Work',
      'My Actions',
      'Quick Launch',
      'Buzz Latest Posts',
      'Employees on Leave Today',
      'Employee Distribution by Sub Unit',
      'Employee Distribution by Location'
    ]
  };

  /**
   * Generate random string for test data
   * @param {number} length - Length of string
   * @returns {string}
   */
  static generateRandomString(length = 10) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  /**
   * Generate random email
   * @returns {string}
   */
  static generateRandomEmail() {
    return `test_${Date.now()}@example.com`;
  }

  /**
   * Get timestamp string
   * @returns {string}
   */
  static getTimestamp() {
    return new Date().toISOString().replace(/[:.]/g, '-');
  }
}

module.exports = TestData;

