import { test, expect } from '@playwright/test';

test('Login test', async ({ page }) => {
  //Arrange
  await page.goto('https://www.edgewordstraining.co.uk/webdriver2/');
  //A small change
  await page.getByRole('link', { name: 'Login To Restricted Area' }).click();
  //Act
  await page.getByRole('row', { name: 'User Name?' }).locator('#username').click();
  await page.locator('//*[@id="username"]').first().fill('edgewords');
  await page.locator('#password').click();
  await page.locator('#password').fill('edgewords123xxxx');
  await page.getByRole('link', { name: 'Submit' }).click();
  console.log("This will be logged");
  //Assert
  await expect(page.locator('h1')).toContainText('Add A Record To the Database',{timeout: 10000});
  console.log("This wont be logged if the assertion fails");

  await page.getByRole('row', { name: 'User Name? edgewords' }).locator('#username').click({
    button: 'right'
  });
  await page.getByRole('row', { name: 'User Name? edgewords' }).locator('#username').click({
    button: 'right'
  });
});