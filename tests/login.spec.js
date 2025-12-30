/**
 * Login Test Suite
 * 
 * Design Decision: Comprehensive test coverage with:
 * - Clear test descriptions
 * - Proper setup and teardown
 * - Isolated test cases
 * - Meaningful assertions
 * - Error handling
 */
const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const DashboardPage = require('../pages/DashboardPage');
const TestData = require('../utils/TestData');
const Logger = require('../utils/Logger');

test.describe('Login Functionality', () => {
  let loginPage;
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    await loginPage.navigate();
  });

  test('TC001: Successful login with valid credentials', async ({ page }) => {
    Logger.step('TC001: Testing successful login with valid credentials');
    
    // Verify login page is loaded
    const isLoginFormVisible = await loginPage.isLoginFormVisible();
    expect(isLoginFormVisible).toBe(true);
    
    // Perform login
    await loginPage.login(
      TestData.CREDENTIALS.VALID.username,
      TestData.CREDENTIALS.VALID.password
    );
    
    // Verify successful navigation to dashboard
    const isLoggedIn = await dashboardPage.verifyUserLoggedIn();
    expect(isLoggedIn).toBe(true);
    
    // Verify dashboard title
    const dashboardTitle = await dashboardPage.getDashboardTitle();
    expect(dashboardTitle).toContain('Dashboard');
    
    Logger.info('TC001: Login successful');
  });

  test('TC002: Login fails with invalid credentials', async ({ page }) => {
    Logger.step('TC002: Testing login with invalid credentials');
    
    // Verify login page is loaded
    await expect(loginPage.locators.loginForm).toBeVisible();
    
    // Attempt login with invalid credentials
    await loginPage.login(
      TestData.CREDENTIALS.INVALID.username,
      TestData.CREDENTIALS.INVALID.password
    );
    
    // Wait for error message to appear
    await page.waitForTimeout(2000); // Give time for error message to appear
    
    // Verify error message is displayed
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBe(true);
    
    // Verify still on login page
    const currentUrl = loginPage.getCurrentUrl();
    expect(currentUrl).toContain('/auth/login');
    
    Logger.info('TC002: Invalid credentials handled correctly');
  });

  test('TC003: Login fails with empty username', async ({ page }) => {
    Logger.step('TC003: Testing login with empty username');
    
    // Attempt login with empty username
    await loginPage.login(
      TestData.CREDENTIALS.EMPTY.username,
      TestData.CREDENTIALS.VALID.password
    );
    
    // Verify validation message or error
    // Note: Actual behavior may vary, adjust assertion based on app behavior
    const currentUrl = loginPage.getCurrentUrl();
    expect(currentUrl).toContain('/auth/login');
    
    Logger.info('TC003: Empty username handled correctly');
  });

  test('TC004: Login fails with empty password', async ({ page }) => {
    Logger.step('TC004: Testing login with empty password');
    
    // Attempt login with empty password
    await loginPage.login(
      TestData.CREDENTIALS.VALID.username,
      TestData.CREDENTIALS.EMPTY.password
    );
    
    // Verify still on login page
    const currentUrl = loginPage.getCurrentUrl();
    expect(currentUrl).toContain('/auth/login');
    
    Logger.info('TC004: Empty password handled correctly');
  });

  test('TC005: Verify login page elements are present', async ({ page }) => {
    Logger.step('TC005: Verifying login page elements');
    
    // Verify all login page elements are visible
    const elementsPresent = await loginPage.verifyLoginPageElements();
    expect(elementsPresent).toBe(true);
    
    // Additional explicit checks
    await expect(loginPage.locators.usernameInput).toBeVisible();
    await expect(loginPage.locators.passwordInput).toBeVisible();
    await expect(loginPage.locators.loginButton).toBeVisible();
    await expect(loginPage.locators.logo).toBeVisible();
    
    Logger.info('TC005: All login page elements verified');
  });

  test('TC006: Forgot password link is functional', async ({ page }) => {
    Logger.step('TC006: Testing forgot password link');
    
    // Click forgot password link
    await loginPage.clickForgotPassword();
    
    // Verify navigation to forgot password page
    const currentUrl = loginPage.getCurrentUrl();
    expect(currentUrl).toContain('requestPasswordResetCode');
    
    Logger.info('TC006: Forgot password link functional');
  });

  test('TC007: Login form can be cleared', async ({ page }) => {
    Logger.step('TC007: Testing form clear functionality');
    
    // Fill form with data
    await loginPage.locators.usernameInput.fill('testuser');
    await loginPage.locators.passwordInput.fill('testpass');
    
    // Clear form
    await loginPage.clearForm();
    
    // Verify fields are empty
    const usernameValue = await loginPage.locators.usernameInput.inputValue();
    const passwordValue = await loginPage.locators.passwordInput.inputValue();
    
    expect(usernameValue).toBe('');
    expect(passwordValue).toBe('');
    
    Logger.info('TC007: Form clear functionality verified');
  });

  test('TC008: Login button state verification', async ({ page }) => {
    Logger.step('TC008: Verifying login button state');
    
    // Verify login button is visible and enabled
    const loginButton = loginPage.locators.loginButton;
    await expect(loginButton).toBeVisible();
    
    // Check if button is enabled
    const isEnabled = await loginButton.isEnabled();
    expect(isEnabled).toBe(true);
    
    Logger.info('TC008: Login button state verified');
  });
});

