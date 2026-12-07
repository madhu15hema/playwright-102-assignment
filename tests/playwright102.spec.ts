import { expect } from '@playwright/test';
import { test } from './testmu-setup';

const BASE_URL =
  process.env.BASE_URL ||
  'https://www.testmuai.com/selenium-playground/';



test('Test Scenario 1: Simple Form Demo', async ({ page }) => {
  await page.goto('https://www.testmuai.com/selenium-playground/');

  await page.getByRole('link', { name: 'Simple Form Demo' }).click();

  const messageText = 'Welcome to TestMu AI';

  await page
    .getByRole('textbox', {
      name: 'Please enter your Message'
    })
    .fill(messageText);

  await page
    .getByRole('button', {
      name: 'Get Checked Value'
    })
    .click();


  await page.waitForTimeout(2000);
await page.getByRole('button', {
  name: 'Get Checked Value'
}).click();

const pageText = await page.textContent('body');

console.log('PAGE TEXT');
console.log(pageText);

 
});
test('Test Scenario 2: Drag & Drop Sliders', async ({ page }) => {
  await page.goto('https://www.testmuai.com/selenium-playground/');

  await page.getByRole('link', {
    name: 'Drag & Drop Sliders'
  }).click();

  const slider = page.locator('#slider3').getByRole('slider');

  await slider.fill('95');

  console.log('Slider Value =', await slider.inputValue());

  const outputs = page.locator('output');
  const count = await outputs.count();

  for (let i = 0; i < count; i++) {
    console.log(
      `Output ${i}:`,
      await outputs.nth(i).textContent()
    );
  }

});
test('Test Scenario 3: Input Form Submit', async ({ page }) => {
  await page.goto('https://www.testmuai.com/selenium-playground/');

  await page.getByRole('link', {
    name: 'Input Form Submit'
  }).click();

  const submitButton =
    page.getByRole('button', { name: 'Submit' });

  await submitButton.click();

  const nameField = page.locator('#name');

  const validationMessage =
    await nameField.evaluate(
      (el: HTMLInputElement) => el.validationMessage
    );

  expect(validationMessage).toContain('Please');

  await nameField.fill('Hemamalini');

  await page.locator('#inputEmail4')
    .fill('hemamalini.qa@example.com');

  await page.locator('#inputPassword4')
    .fill('SecurePass@123');

  await page.locator('#company')
    .fill('Hexaware');

  await page.locator('#websitename')
    .fill('https://www.testmuai.com');

  await page.locator('select[name="country"]')
    .selectOption({ label: 'United States' });

  await page.locator('#inputCity')
    .fill('Chennai');

  await page.locator('#inputAddress1')
    .fill('123 Anna Salai');

  await page.locator('#inputAddress2')
    .fill('Ambattur');

  await page.locator('#inputState')
    .fill('Tamil Nadu');

  await page.locator('#inputZip')
    .fill('600053');

  await submitButton.click();

  await expect(
    page.locator('p.success-msg')
  ).toContainText(
    'Thanks for contacting us'
  );
});