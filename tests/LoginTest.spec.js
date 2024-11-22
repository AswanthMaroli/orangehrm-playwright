const { test, expect } = require('@playwright/test');
import { LoginPage } from '../pages/loginPage';

test('Successful Login', async ({ page }) => {

    const Login = new LoginPage(page);

    await Login.gotoTheURL();
    await Login.clickLoginMenu();
    await Login.inputEmail('aswanthm385@gmail.com');
    await Login.inputPassword('112233');
    await Login.clickLoginButton();
   
});

test('Invalid Login', async ({ page }) => {

    const Login = new LoginPage(page);

    await Login.gotoTheURL();
    await Login.clickLoginMenu();
    await Login.inputEmail('aswanthm385@gmail.com');
    await Login.inputPassword('1');
    await Login.clickLoginButton();
   
});