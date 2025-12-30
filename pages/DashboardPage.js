/**
 * DashboardPage - Page Object Model for Dashboard Page
 * 
 * Design Decision: Comprehensive page object with:
 * - Multiple locator strategies for reliability
 * - Reusable methods for common actions
 * - Proper wait strategies to avoid flakiness
 * - Clear separation of concerns
 */
const BasePage = require('./BasePage');
const Logger = require('../utils/Logger');

class DashboardPage extends BasePage {
  constructor(page) {
    super(page);
    
    // Robust locators
    this.locators = {
      // Header elements
      header: page.locator('.oxd-topbar-header'),
      userDropdown: page.locator('.oxd-userdropdown'),
      userDropdownMenu: page.locator('.oxd-dropdown-menu'),
      logoutButton: page.getByRole('menuitem', { name: /logout/i }),
      
      // Sidebar navigation
      sidebar: page.locator('.oxd-sidepanel'),
      menuItems: page.locator('.oxd-main-menu-item'),
      
      // Dashboard widgets
      dashboardTitle: page.getByRole('heading', { name: /dashboard/i }),
      timeAtWorkWidget: page.locator('.orangehrm-dashboard-widget-header:has-text("Time at Work")'),
      myActionsWidget: page.locator('.orangehrm-dashboard-widget-header:has-text("My Actions")'),
      quickLaunchWidget: page.locator('.orangehrm-dashboard-widget-header:has-text("Quick Launch")'),
      
      // Quick launch buttons
      assignLeaveButton: page.getByRole('button', { name: /assign leave/i }),
      leaveListButton: page.getByRole('button', { name: /leave list/i }),
      timesheetsButton: page.getByRole('button', { name: /timesheets/i }),
      applyLeaveButton: page.getByRole('button', { name: /apply leave/i }),
      myLeaveButton: page.getByRole('button', { name: /my leave/i }),
      myTimesheetButton: page.getByRole('button', { name: /my timesheet/i }),
      
      // Breadcrumb
      breadcrumb: page.locator('.oxd-breadcrumb'),
      
      // Profile dropdown
      profileDropdown: page.locator('.oxd-userdropdown-tab'),
      aboutLink: page.getByRole('menuitem', { name: /about/i }),
      supportLink: page.getByRole('menuitem', { name: /support/i }),
      changePasswordLink: page.getByRole('menuitem', { name: /change password/i })
    };
  }

  /**
   * Wait for dashboard to load
   * @returns {Promise<void>}
   */
  async waitForDashboardLoad() {
    Logger.step('Waiting for dashboard to load');
    await this.waitForPageLoad();
    await this.waitHelper.waitForElementVisible(this.locators.dashboardTitle);
    await this.waitHelper.waitForElementVisible(this.locators.sidebar);
  }

  /**
   * Verify user is logged in
   * @returns {Promise<boolean>}
   */
  async verifyUserLoggedIn() {
    try {
      await this.waitForDashboardLoad();
      const isHeaderVisible = await this.isElementVisible(this.locators.header);
      const isDashboardTitleVisible = await this.isElementVisible(this.locators.dashboardTitle);
      return isHeaderVisible && isDashboardTitleVisible;
    } catch (error) {
      Logger.error('Failed to verify user login', error);
      return false;
    }
  }

  /**
   * Get dashboard title text
   * @returns {Promise<string>}
   */
  async getDashboardTitle() {
    await this.waitHelper.waitForElementVisible(this.locators.dashboardTitle);
    return await this.locators.dashboardTitle.textContent();
  }

  /**
   * Click on menu item by name
   * @param {string} menuName - Name of the menu item
   * @returns {Promise<void>}
   */
  async clickMenuItem(menuName) {
    Logger.step(`Clicking menu item: ${menuName}`);
    const menuItem = this.page.getByRole('link', { name: new RegExp(menuName, 'i') });
    await this.waitHelper.waitForElementVisible(menuItem);
    await menuItem.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Logout from application
   * @returns {Promise<void>}
   */
  async logout() {
    Logger.step('Logging out from application');
    
    // Wait for user dropdown to be visible
    await this.waitHelper.waitForElementVisible(this.locators.userDropdown);
    await this.locators.userDropdown.click();
    
    // Wait for dropdown menu to appear
    await this.waitHelper.waitForElementVisible(this.locators.userDropdownMenu);
    
    // Click logout
    await this.locators.logoutButton.click();
    
    // Wait for navigation to login page
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get menu items count
   * @returns {Promise<number>}
   */
  async getMenuItemsCount() {
    await this.waitHelper.waitForElementVisible(this.locators.menuItems.first());
    return await this.locators.menuItems.count();
  }

  /**
   * Verify dashboard widgets are visible
   * @returns {Promise<boolean>}
   */
  async verifyDashboardWidgets() {
    const widgets = [
      { name: 'timeAtWorkWidget', locator: this.locators.timeAtWorkWidget },
      { name: 'myActionsWidget', locator: this.locators.myActionsWidget },
      { name: 'quickLaunchWidget', locator: this.locators.quickLaunchWidget }
    ];

    for (const widget of widgets) {
      try {
        const isVisible = await this.isElementVisible(widget.locator);
        if (!isVisible) {
          Logger.warn(`Widget not visible: ${widget.name}`);
          return false;
        }
      } catch (error) {
        Logger.error(`Error checking widget visibility for ${widget.name}: ${error.message}`);
        return false;
      }
    }
    return true;
  }

  /**
   * Click quick launch button
   * @param {string} buttonName - Name of the quick launch button
   * @returns {Promise<void>}
   */
  async clickQuickLaunchButton(buttonName) {
    Logger.step(`Clicking quick launch button: ${buttonName}`);
    const button = this.page.getByRole('button', { 
      name: new RegExp(buttonName, 'i') 
    });
    await this.waitHelper.waitForElementVisible(button);
    await button.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get user dropdown text
   * @returns {Promise<string>}
   */
  async getUserDropdownText() {
    await this.waitHelper.waitForElementVisible(this.locators.userDropdown);
    return await this.locators.userDropdown.textContent();
  }

  /**
   * Verify sidebar is visible
   * @returns {Promise<boolean>}
   */
  async isSidebarVisible() {
    return await this.isElementVisible(this.locators.sidebar);
  }
}

module.exports = DashboardPage;

