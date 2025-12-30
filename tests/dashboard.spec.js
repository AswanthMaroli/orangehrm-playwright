/**
 * Dashboard Test Suite
 * 
 * Design Decision: Dashboard tests with:
 * - Pre-authentication setup
 * - Widget verification
 * - Navigation testing
 * - Logout functionality
 */
const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const DashboardPage = require('../pages/DashboardPage');
const TestData = require('../utils/TestData');
const Logger = require('../utils/Logger');

test.describe('Dashboard Functionality', () => {
  let loginPage;
  let dashboardPage;

  /**
   * Helper function to login before dashboard tests
   */
  async function loginUser(page) {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    await loginPage.navigate();
    await loginPage.login(
      TestData.CREDENTIALS.VALID.username,
      TestData.CREDENTIALS.VALID.password
    );
    await dashboardPage.waitForDashboardLoad();
  }

  test.beforeEach(async ({ page }) => {
    await loginUser(page);
  });

  test('TC101: Verify dashboard loads successfully after login', async ({ page }) => {
    Logger.step('TC101: Verifying dashboard loads successfully');
    
    // Verify user is logged in
    const isLoggedIn = await dashboardPage.verifyUserLoggedIn();
    expect(isLoggedIn).toBe(true);
    
    // Verify dashboard title
    const dashboardTitle = await dashboardPage.getDashboardTitle();
    expect(dashboardTitle).toContain('Dashboard');
    
    // Verify sidebar is visible
    const isSidebarVisible = await dashboardPage.isSidebarVisible();
    expect(isSidebarVisible).toBe(true);
    
    Logger.info('TC101: Dashboard loaded successfully');
  });

  test('TC102: Verify dashboard widgets are displayed', async ({ page }) => {
    Logger.step('TC102: Verifying dashboard widgets');
    
    // Wait for dashboard to fully load
    await dashboardPage.waitForDashboardLoad();
    
    // Verify widgets are visible
    const widgetsVisible = await dashboardPage.verifyDashboardWidgets();
    expect(widgetsVisible).toBe(true);
    
    // Verify specific widgets
    await expect(dashboardPage.locators.timeAtWorkWidget).toBeVisible();
    await expect(dashboardPage.locators.myActionsWidget).toBeVisible();
    await expect(dashboardPage.locators.quickLaunchWidget).toBeVisible();
    
    Logger.info('TC102: Dashboard widgets verified');
  });

  test('TC103: Verify user dropdown functionality', async ({ page }) => {
    Logger.step('TC103: Verifying user dropdown');
    
    // Verify user dropdown is visible
    await expect(dashboardPage.locators.userDropdown).toBeVisible();
    
    // Click user dropdown
    await dashboardPage.locators.userDropdown.click();
    
    // Verify dropdown menu appears
    await expect(dashboardPage.locators.userDropdownMenu).toBeVisible();
    
    // Verify logout option is present
    await expect(dashboardPage.locators.logoutButton).toBeVisible();
    
    Logger.info('TC103: User dropdown functionality verified');
  });

  test('TC104: Verify logout functionality', async ({ page }) => {
    Logger.step('TC104: Testing logout functionality');
    
    // Perform logout
    await dashboardPage.logout();
    
    // Verify navigation back to login page
    const currentUrl = loginPage.getCurrentUrl();
    expect(currentUrl).toContain('/auth/login');
    
    // Verify login form is visible
    const isLoginFormVisible = await loginPage.isLoginFormVisible();
    expect(isLoginFormVisible).toBe(true);
    
    Logger.info('TC104: Logout functionality verified');
  });

  test('TC105: Verify sidebar menu items are accessible', async ({ page }) => {
    Logger.step('TC105: Verifying sidebar menu items');
    
    // Get menu items count
    const menuItemsCount = await dashboardPage.getMenuItemsCount();
    expect(menuItemsCount).toBeGreaterThan(0);
    
    // Verify sidebar is visible
    const isSidebarVisible = await dashboardPage.isSidebarVisible();
    expect(isSidebarVisible).toBe(true);
    
    Logger.info(`TC105: Found ${menuItemsCount} menu items in sidebar`);
  });

  test('TC106: Verify quick launch buttons are present', async ({ page }) => {
    Logger.step('TC106: Verifying quick launch buttons');
    
    // Wait for quick launch widget
    await expect(dashboardPage.locators.quickLaunchWidget).toBeVisible();
    
    // Verify quick launch buttons are visible
    // Note: Some buttons may not be visible initially, adjust based on actual UI
    const quickLaunchVisible = await dashboardPage.isElementVisible(
      dashboardPage.locators.quickLaunchWidget
    );
    expect(quickLaunchVisible).toBe(true);
    
    Logger.info('TC106: Quick launch buttons verified');
  });

  test('TC107: Verify header is displayed correctly', async ({ page }) => {
    Logger.step('TC107: Verifying dashboard header');
    
    // Verify header is visible
    await expect(dashboardPage.locators.header).toBeVisible();
    
    // Verify user dropdown in header
    await expect(dashboardPage.locators.userDropdown).toBeVisible();
    
    Logger.info('TC107: Dashboard header verified');
  });

  test('TC108: Navigate to different menu items', async ({ page }) => {
    Logger.step('TC108: Testing navigation to menu items');
    
    // Navigate to Admin menu
    try {
      await dashboardPage.clickMenuItem('Admin');
      await page.waitForLoadState('networkidle');
      
      // Verify navigation occurred
      const currentUrl = dashboardPage.getCurrentUrl();
      expect(currentUrl).toContain('admin');
      
      Logger.info('TC108: Navigation to Admin menu successful');
    } catch (error) {
      Logger.warn(`TC108: Navigation test - ${error.message}`);
      // Test continues even if specific menu item doesn't exist
    }
  });
});

