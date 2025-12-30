/**
 * LoginPage - Page Object Model for Login Page
 * 
 * Design Decision: Robust locators using multiple strategies:
 * - data-testid attributes (most reliable)
 * - Role-based locators (accessibility-friendly)
 * - Text-based locators (user-friendly)
 * - CSS selectors as fallback
 * 
 * This prevents flakiness from DOM changes and improves maintainability
 */
const BasePage = require('./BasePage');
const Logger = require('../utils/Logger');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    
    // Robust locators using multiple strategies
    // Priority: data-testid > role > text > CSS
    this.locators = {
      // Using role-based locator for username (most reliable)
      usernameInput: page.getByPlaceholder('Username'),
      
      // Using role-based locator for password
      passwordInput: page.getByPlaceholder('Password'),
      
      // Using role-based locator for login button
      loginButton: page.getByRole('button', { name: /login/i }),
      
      // Error message locator
      errorMessage: page.locator('.oxd-alert-content-text'),
      
      // Forgot password link
      forgotPasswordLink: page.getByRole('link', { name: /forgot your password/i }),
      
      // Logo/branding element
      logo: page.locator('.orangehrm-login-branding'),
      
      // Login form container
      loginForm: page.locator('.oxd-form'),
      
      // Username label
      usernameLabel: page.locator('label:has-text("Username")'),
      
      // Password label
      passwordLabel: page.locator('label:has-text("Password")')
    };
  }

  /**
   * Navigate to login page
   * @returns {Promise<void>}
   */
  async navigate() {
    Logger.step('Navigating to login page');
    await this.navigateTo('/web/index.php/auth/login');
    await this.waitForPageLoad();
    await this.waitHelper.waitForElementVisible(this.locators.loginForm);
  }

  /**
   * Perform login with credentials
   * @param {string} username - Username
   * @param {string} password - Password
   * @returns {Promise<void>}
   */
  async login(username, password) {
    Logger.step(`Logging in with username: ${username}`);
    
    // Wait for form to be ready
    await this.waitHelper.waitForElementVisible(this.locators.usernameInput);
    await this.waitHelper.waitForElementVisible(this.locators.passwordInput);
    
    // Fill credentials
    await this.locators.usernameInput.fill(username);
    await this.locators.passwordInput.fill(password);
    
    // Wait for button to be enabled and click
    await this.waitHelper.waitForElementVisible(this.locators.loginButton);
    await this.locators.loginButton.click();
    
    // Wait for navigation after login
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get error message text
   * @returns {Promise<string>}
   */
  async getErrorMessage() {
    try {
      await this.waitHelper.waitForElementVisible(
        this.locators.errorMessage,
        { timeout: 5000 }
      );
      return await this.locators.errorMessage.textContent();
    } catch {
      return '';
    }
  }

  /**
   * Check if error message is displayed
   * @returns {Promise<boolean>}
   */
  async isErrorMessageDisplayed() {
    return await this.isElementVisible(this.locators.errorMessage);
  }

  /**
   * Check if login form is visible
   * @returns {Promise<boolean>}
   */
  async isLoginFormVisible() {
    return await this.isElementVisible(this.locators.loginForm);
  }

  /**
   * Click forgot password link
   * @returns {Promise<void>}
   */
  async clickForgotPassword() {
    Logger.step('Clicking forgot password link');
    await this.locators.forgotPasswordLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Clear login form
   * @returns {Promise<void>}
   */
  async clearForm() {
    await this.locators.usernameInput.clear();
    await this.locators.passwordInput.clear();
  }

  /**
   * Verify login page elements are present
   * @returns {Promise<boolean>}
   */
  async verifyLoginPageElements() {
    const elements = [
      { name: 'usernameInput', locator: this.locators.usernameInput },
      { name: 'passwordInput', locator: this.locators.passwordInput },
      { name: 'loginButton', locator: this.locators.loginButton },
      { name: 'logo', locator: this.locators.logo }
    ];

    for (const element of elements) {
      const isVisible = await this.isElementVisible(element.locator);
      if (!isVisible) {
        Logger.error(`Element not visible: ${element.name}`);
        return false;
      }
    }
    return true;
  }
}

module.exports = LoginPage;

