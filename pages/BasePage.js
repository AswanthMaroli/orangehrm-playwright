/**
 * BasePage - Base class for all page objects
 * 
 * Design Decision: Base class provides:
 * - Common functionality shared across pages
 * - Consistent patterns for page interactions
 * - DRY principle implementation
 * - Centralized wait and utility access
 */
const WaitHelper = require('../utils/WaitHelper');
const Logger = require('../utils/Logger');

class BasePage {
  constructor(page) {
    this.page = page;
    this.waitHelper = new WaitHelper(page);
  }

  /**
   * Navigate to a specific path
   * @param {string} path - Path to navigate to
   * @returns {Promise<void>}
   */
  async navigateTo(path = '') {
    Logger.step(`Navigating to: ${path}`);
    await this.page.goto(path, {
      waitUntil: 'domcontentloaded',
      timeout: 30000
    });
    await this.waitHelper.waitForNetworkIdle(30000);
  }

  /**
   * Get page title
   * @returns {Promise<string>}
   */
  async getTitle() {
    return await this.page.title();
  }

  /**
   * Get current URL
   * @returns {string}
   */
  getCurrentUrl() {
    return this.page.url();
  }

  /**
   * Wait for page to load completely
   * @returns {Promise<void>}
   */
  async waitForPageLoad() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Take screenshot
   * @param {string} name - Screenshot name
   * @returns {Promise<Buffer>}
   */
  async takeScreenshot(name) {
    return await this.page.screenshot({ 
      path: `test-results/screenshots/${name}-${Date.now()}.png`,
      fullPage: true 
    });
  }

  /**
   * Check if element is visible
   * @param {string|Locator} selector - Element selector or Locator object
   * @returns {Promise<boolean>}
   */
  async isElementVisible(selector) {
    try {
      const locator = typeof selector === 'string' 
        ? this.page.locator(selector).first()
        : selector;
      await locator.waitFor({ state: 'visible', timeout: 5000 });
      return await locator.isVisible();
    } catch {
      return false;
    }
  }

  /**
   * Get element text
   * @param {string|Locator} selector - Element selector or Locator object
   * @returns {Promise<string>}
   */
  async getElementText(selector) {
    const locator = typeof selector === 'string' 
      ? this.page.locator(selector).first()
      : selector;
    await locator.waitFor({ state: 'visible', timeout: 10000 });
    return await locator.textContent();
  }

  /**
   * Click element with retry
   * @param {string|Locator} selector - Element selector or Locator object
   * @param {object} options - Click options
   * @returns {Promise<void>}
   */
  async click(selector, options = {}) {
    const locator = typeof selector === 'string' 
      ? this.page.locator(selector).first()
      : selector;
    await locator.waitFor({ state: 'visible', timeout: 10000 });
    await locator.click(options);
  }

  /**
   * Fill input field
   * @param {string|Locator} selector - Element selector or Locator object
   * @param {string} value - Value to fill
   * @returns {Promise<void>}
   */
  async fill(selector, value) {
    const locator = typeof selector === 'string' 
      ? this.page.locator(selector).first()
      : selector;
    await locator.waitFor({ state: 'visible', timeout: 10000 });
    await locator.clear();
    await locator.fill(value);
  }

  /**
   * Type text with human-like delay
   * @param {string|Locator} selector - Element selector or Locator object
   * @param {string} text - Text to type
   * @param {number} delay - Delay between keystrokes
   * @returns {Promise<void>}
   */
  async type(selector, text, delay = 50) {
    const locator = typeof selector === 'string' 
      ? this.page.locator(selector).first()
      : selector;
    await locator.waitFor({ state: 'visible', timeout: 10000 });
    await locator.clear();
    await locator.type(text, { delay });
  }
}

module.exports = BasePage;

