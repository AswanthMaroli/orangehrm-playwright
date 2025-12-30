/**
 * Logger - Utility for structured logging
 * 
 * Design Decision: Centralized logging provides:
 * - Consistent log format across tests
 * - Easy debugging and troubleshooting
 * - Better test reporting
 * - Production-ready error tracking
 */
class Logger {
  /**
   * Log info message
   * @param {string} message - Log message
   * @param {object} context - Additional context
   */
  static info(message, context = {}) {
    const timestamp = new Date().toISOString();
    console.log(`[INFO] [${timestamp}] ${message}`, Object.keys(context).length > 0 ? context : '');
  }

  /**
   * Log error message
   * @param {string} message - Error message
   * @param {Error} error - Error object
   */
  static error(message, error = null) {
    const timestamp = new Date().toISOString();
    console.error(`[ERROR] [${timestamp}] ${message}`);
    if (error) {
      console.error(`[ERROR] Stack: ${error.stack}`);
    }
  }

  /**
   * Log warning message
   * @param {string} message - Warning message
   */
  static warn(message) {
    const timestamp = new Date().toISOString();
    console.warn(`[WARN] [${timestamp}] ${message}`);
  }

  /**
   * Log debug message
   * @param {string} message - Debug message
   * @param {object} data - Debug data
   */
  static debug(message, data = {}) {
    if (process.env.DEBUG === 'true') {
      const timestamp = new Date().toISOString();
      console.log(`[DEBUG] [${timestamp}] ${message}`, data);
    }
  }

  /**
   * Log test step
   * @param {string} step - Step description
   */
  static step(step) {
    const timestamp = new Date().toISOString();
    console.log(`[STEP] [${timestamp}] ${step}`);
  }
}

module.exports = Logger;

