import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

let loginPage: LoginPage;

Given('User launches the application', async function () {
  loginPage = new LoginPage(this.page);
  await loginPage.navigate();
});

When('User enters username {string}', async function (username) {
  await loginPage.enterUsername(username);
});

When('User enters password {string}', async function (password) {
  await loginPage.enterPassword(password);
});

When('User clicks on login button', async function () {
  await loginPage.clickLogin();
});

Then('User should be logged in successfully', async function () {
  await expect(
    this.page.locator('#flash')
  ).toContainText('You logged into a secure area!');
});