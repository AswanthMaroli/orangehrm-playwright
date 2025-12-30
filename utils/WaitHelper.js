/**
 * WaitHelper - Utility class for robust wait strategies
 * 
 * Design Decision: Centralized wait utilities prevent flaky tests by:
 * - Using explicit waits instead of fixed timeouts
 * - Providing consistent wait patterns across tests
 * - Handling edge cases like network delays and dynamic content
 */
class WaitHelper {
  constructor(page) {
    this.page = page;
  }

  /**
   * Wait for element to be visible with retry logic
   * @param {string} selector - Element selector
   * @param {object} options - Wait options
   * @returns {Promise<void>}
   */
  async waitForElementVisible(selector, options = {}) {
    const {
      timeout = 10000,
      state = 'visible'
    } = options;

    try {
      // Handle both string selectors and Playwright locators
      const locator = typeof selector === 'string' 
        ? this.page.locator(selector).first()
        : selector;
      
      await locator.waitFor({ state, timeout });
      return locator;
    } catch (error) {
      throw new Error(`Element not visible: ${selector}. Error: ${error.message}`);
    }
  }

  /**
   * Wait for element to be attached to DOM
   * @param {string} selector - Element selector
   * @param {number} timeout - Timeout in milliseconds
   * @returns {Promise<void>}
   */
  async waitForElementAttached(selector, timeout = 10000) {
    await this.page.waitForSelector(selector, { 
      state: 'attached', 
      timeout 
    });
  }

  /**
   * Wait for network to be idle
   * @param {number} timeout - Timeout in milliseconds
   * @returns {Promise<void>}
   */
  async waitForNetworkIdle(timeout = 30000) {
    await this.page.waitForLoadState('networkidle', { timeout });
  }

  /**
   * Wait for navigation to complete
   * @param {Promise} navigationPromise - Navigation promise
   * @param {number} timeout - Timeout in milliseconds
   * @returns {Promise<void>}
   */
  async waitForNavigation(navigationPromise, timeout = 30000) {
    await Promise.all([
      this.page.waitForLoadState('domcontentloaded', { timeout }),
      navigationPromise
    ]);
  }

  /**
   * Wait for API response
   * @param {string|RegExp} urlPattern - URL pattern to wait for
   * @param {number} timeout - Timeout in milliseconds
   * @returns {Promise<object>} Response object
   */
  async waitForAPIResponse(urlPattern, timeout = 30000) {
    const response = await this.page.waitForResponse(
      response => {
        const url = response.url();
        if (typeof urlPattern === 'string') {
          return url.includes(urlPattern);
        }
        return urlPattern.test(url);
      },
      { timeout }
    );
    return response;
  }

  /**
   * Wait for element to have specific text
   * @param {string} selector - Element selector
   * @param {string|RegExp} text - Expected text
   * @param {number} timeout - Timeout in milliseconds
   * @returns {Promise<void>}
   */
  async waitForElementText(selector, text, timeout = 10000) {
    const locator = this.page.locator(selector).first();
    await locator.waitFor({ state: 'visible', timeout });
    
    // Poll until text matches
    const startTime = Date.now();
    while (Date.now() - startTime < timeout) {
      const elementText = await locator.textContent();
      if (typeof text === 'string' && elementText?.includes(text)) {
        return;
      }
      if (text instanceof RegExp && text.test(elementText || '')) {
        return;
      }
      await this.page.waitForTimeout(200);
    }
    throw new Error(`Element text did not match "${text}" within ${timeout}ms`);
  }

  /**
   * Wait for element count to match expected value
   * @param {string} selector - Element selector
   * @param {number} count - Expected count
   * @param {number} timeout - Timeout in milliseconds
   * @returns {Promise<void>}
   */
  async waitForElementCount(selector, count, timeout = 10000) {
    const locator = this.page.locator(selector);
    const startTime = Date.now();
    
    while (Date.now() - startTime < timeout) {
      const currentCount = await locator.count();
      if (currentCount === count) {
        return;
      }
      await this.page.waitForTimeout(200);
    }
    
    const actualCount = await locator.count();
    throw new Error(`Element count did not match. Expected: ${count}, Actual: ${actualCount}`);
  }

  /**
   * Wait with custom condition
   * @param {Function} condition - Condition function that returns boolean
   * @param {number} timeout - Timeout in milliseconds
   * @param {number} interval - Polling interval in milliseconds
   * @returns {Promise<void>}
   */
  async waitForCondition(condition, timeout = 10000, interval = 500) {
    const startTime = Date.now();
    
    while (Date.now() - startTime < timeout) {
      if (await condition()) {
        return;
      }
      await this.page.waitForTimeout(interval);
    }
    
    throw new Error(`Condition not met within ${timeout}ms`);
  }
}

module.exports = WaitHelper;

