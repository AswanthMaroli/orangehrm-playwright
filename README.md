# Playwright Automation Framework - OrangeHRM Demo

## 🏗️ Framework Architecture

### Project Structure
```
Playwright_Demo/
├── pages/                  # Page Object Model classes
│   ├── BasePage.js        # Base class for all pages
│   ├── LoginPage.js       # Login page object
│   └── DashboardPage.js   # Dashboard page object
├── utils/                  # Reusable utilities
│   ├── WaitHelper.js      # Wait strategies
│   ├── TestData.js        # Test data management
│   └── Logger.js          # Logging utility
├── tests/                  # Test specifications
│   ├── login.spec.js      # Login test suite
│   └── dashboard.spec.js  # Dashboard test suite
├── playwright.config.js   # Playwright configuration
└── package.json           # Dependencies
```

## 🎯 Key Design Decisions

### 1. **Page Object Model (POM) Pattern**

**Why POM?**
- **Separation of Concerns**: Test logic separated from page interaction logic
- **Reusability**: Page methods can be reused across multiple tests
- **Maintainability**: UI changes require updates in one place only
- **Readability**: Tests read like user stories

**Implementation:**
- `BasePage.js`: Common functionality (navigation, screenshots, element interactions)
- Page-specific classes extend `BasePage` for specialized behavior
- Each page object encapsulates all locators and actions for that page

**Example:**
```javascript
// Test file - Clean and readable
await loginPage.login(username, password);
await dashboardPage.verifyUserLoggedIn();

// Page Object - Encapsulates complexity
async login(username, password) {
  await this.locators.usernameInput.fill(username);
  await this.locators.passwordInput.fill(password);
  await this.locators.loginButton.click();
}
```

### 2. **Robust Locator Strategies**

**Design Decision: Multi-Strategy Locator Approach**

We use a prioritized locator strategy to prevent flakiness:

1. **Role-based locators** (Highest Priority)
   ```javascript
   page.getByRole('button', { name: /login/i })
   ```
   - Most reliable and accessibility-friendly
   - Resistant to CSS changes
   - Semantic and user-focused

2. **Placeholder/Text-based locators**
   ```javascript
   page.getByPlaceholder('Username')
   ```
   - User-visible attributes
   - Less likely to change

3. **CSS Selectors** (Fallback)
   ```javascript
   page.locator('.oxd-form')
   ```
   - Used when role-based not available
   - Documented as fallback strategy

**Why This Approach?**
- **Resilience**: Multiple strategies ensure tests don't break with minor UI changes
- **Accessibility**: Role-based locators align with accessibility standards
- **Maintainability**: Clear priority order for locator selection

### 3. **Wait Strategies (Avoiding Flakiness)**

**Problem with Fixed Waits:**
```javascript
// ❌ BAD - Flaky and slow
await page.waitForTimeout(5000);
```

**Solution: Explicit Waits:**
```javascript
// ✅ GOOD - Waits for actual condition
await locator.waitFor({ state: 'visible', timeout: 10000 });
await page.waitForLoadState('networkidle');
```

**WaitHelper Utility Provides:**
- `waitForElementVisible()`: Waits for element visibility with retry
- `waitForNetworkIdle()`: Waits for network requests to complete
- `waitForAPIResponse()`: Waits for specific API calls
- `waitForElementText()`: Waits for element to contain specific text
- `waitForCondition()`: Custom condition-based waiting

**Key Benefits:**
- **No Flakiness**: Tests wait for actual conditions, not arbitrary time
- **Faster Execution**: Tests proceed as soon as condition is met
- **Reliable**: Handles network delays and dynamic content

### 4. **Reusable Utilities**

#### **WaitHelper.js**
Centralized wait strategies prevent code duplication and ensure consistent wait patterns across all tests.

#### **TestData.js**
- Centralized test data management
- Easy to update credentials and test data
- Supports data-driven testing
- Environment-specific data support

#### **Logger.js**
- Structured logging for debugging
- Timestamped logs
- Different log levels (info, error, warn, debug)
- Production-ready error tracking

### 5. **Clean Assertions**

**Best Practices:**
```javascript
// ✅ GOOD - Clear, meaningful assertions
expect(isLoggedIn).toBe(true);
expect(dashboardTitle).toContain('Dashboard');
await expect(loginPage.locators.loginForm).toBeVisible();

// ❌ BAD - Vague assertions
expect(result).toBeTruthy();
```

**Why Clean Assertions?**
- **Clarity**: Test failures are immediately understandable
- **Debugging**: Clear failure messages point to exact issues
- **Maintainability**: Future developers understand test intent

### 6. **Production-Ready Configuration**

**playwright.config.js Features:**
- **Base URL**: Centralized URL management
- **Timeouts**: Appropriate timeouts for actions and navigation
- **Screenshots**: Automatic screenshots on failure
- **Video**: Video recording on failure
- **Trace**: Trace collection for debugging
- **Multiple Reporters**: HTML, list, and JSON reporters

**Benefits:**
- Easy debugging with screenshots and videos
- Comprehensive test reporting
- CI/CD ready configuration

### 7. **Avoiding Flaky Patterns**

#### ❌ **Anti-Patterns Avoided:**

1. **Fixed Timeouts**
   ```javascript
   // ❌ BAD
   await page.waitForTimeout(5000);
   ```

2. **Fragile Selectors**
   ```javascript
   // ❌ BAD - Breaks with CSS changes
   page.locator('#login-button-123')
   ```

3. **No Error Handling**
   ```javascript
   // ❌ BAD
   await page.click('button');
   ```

4. **Hardcoded Data**
   ```javascript
   // ❌ BAD
   await login('admin', 'password123');
   ```

#### ✅ **Best Practices Implemented:**

1. **Explicit Waits**
   ```javascript
   // ✅ GOOD
   await locator.waitFor({ state: 'visible' });
   ```

2. **Robust Locators**
   ```javascript
   // ✅ GOOD
   page.getByRole('button', { name: /login/i })
   ```

3. **Error Handling**
   ```javascript
   // ✅ GOOD
   try {
     await element.click();
   } catch (error) {
     Logger.error('Click failed', error);
     throw error;
   }
   ```

4. **Centralized Data**
   ```javascript
   // ✅ GOOD
   await login(TestData.CREDENTIALS.VALID.username, 
               TestData.CREDENTIALS.VALID.password);
   ```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Install Playwright Browsers**
   ```bash
   npx playwright install
   ```

### Running Tests

**Run all tests:**
```bash
npx playwright test
```

**Run specific test file:**
```bash
npx playwright test tests/login.spec.js
```

**Run tests in headed mode:**
```bash
npx playwright test --headed
```

**Run tests in specific browser:**
```bash
npx playwright test --project=chromium
```

**Run tests with debug mode:**
```bash
npx playwright test --debug
```

**Generate and view HTML report:**
```bash
npx playwright show-report
```

## 📋 Test Coverage

### Login Test Suite (`login.spec.js`)
- ✅ TC001: Successful login with valid credentials
- ✅ TC002: Login fails with invalid credentials
- ✅ TC003: Login fails with empty username
- ✅ TC004: Login fails with empty password
- ✅ TC005: Verify login page elements are present
- ✅ TC006: Forgot password link is functional
- ✅ TC007: Login form can be cleared
- ✅ TC008: Login button state verification

### Dashboard Test Suite (`dashboard.spec.js`)
- ✅ TC101: Verify dashboard loads successfully after login
- ✅ TC102: Verify dashboard widgets are displayed
- ✅ TC103: Verify user dropdown functionality
- ✅ TC104: Verify logout functionality
- ✅ TC105: Verify sidebar menu items are accessible
- ✅ TC106: Verify quick launch buttons are present
- ✅ TC107: Verify header is displayed correctly
- ✅ TC108: Navigate to different menu items

## 🔧 Configuration

### Environment Variables
Create a `.env` file for environment-specific configurations:
```env
BASE_URL=https://opensource-demo.orangehrmlive.com
USERNAME=Admin
PASSWORD=admin123
```

### Customizing Timeouts
Update `playwright.config.js`:
```javascript
use: {
  actionTimeout: 15000,      // Action timeout
  navigationTimeout: 30000,   // Navigation timeout
}
```

## 📊 Best Practices Summary

1. **✅ Use Page Object Model** - Separate page logic from test logic
2. **✅ Use Robust Locators** - Prioritize role-based locators
3. **✅ Use Explicit Waits** - Never use fixed timeouts
4. **✅ Centralize Test Data** - Use TestData utility
5. **✅ Meaningful Assertions** - Clear, specific assertions
6. **✅ Proper Error Handling** - Catch and log errors appropriately
7. **✅ Structured Logging** - Use Logger utility for debugging
8. **✅ Clean Code** - Follow DRY, SOLID principles
9. **✅ Comprehensive Comments** - Document design decisions
10. **✅ CI/CD Ready** - Configuration supports continuous integration

## 🐛 Debugging

### View Trace
```bash
npx playwright show-trace trace.zip
```

### Screenshots
Screenshots are automatically saved to `test-results/screenshots/` on test failures.

### Videos
Videos are saved to `test-results/` for failed tests.

## 📝 Code Quality Standards

- **ESLint**: Code linting (recommended to add)
- **JSDoc**: Comprehensive function documentation
- **Consistent Naming**: camelCase for variables, PascalCase for classes
- **Error Messages**: Descriptive error messages for debugging

## 🔄 Continuous Integration

The framework is CI/CD ready with:
- Retry logic for flaky tests
- HTML and JSON reporting
- Screenshot and video capture
- Trace collection for debugging

## 📚 Additional Resources

- [Playwright Documentation](https://playwright.dev/)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)

## 👨‍💻 Author

Aswanth Maroli
Qa Automation Engineer

---

**Note**: This framework is designed for the OrangeHRM demo application at https://opensource-demo.orangehrmlive.com

