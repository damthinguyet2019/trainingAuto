import { test, expect } from '@playwright/test';
import type { loginData } from '../result/LoginCase';

// If the imported symbol is a type-only export, provide a runtime array here.
// Replace the empty array with the actual data source when available.
const loginDataList: loginData[] = [];

//BT3: Data driven test case dang nhap
test.describe('Data driven test case đăng nhập', () => {
  for (const data of loginDataList) {
    test(`Đăng nhập với username: ${data.username} và password: ${data.password}`, async ({ page }) => {
      await page.goto('https://the-internet.herokuapp.com/login');
      await page.getByRole('textbox', { name: 'Username' }).click();
      await page.getByRole('textbox', { name: 'Username' }).fill(data.username);
      await page.getByRole('textbox', { name: 'Password' }).click();
      await page.getByRole('textbox', { name: 'Password' }).fill(data.password);
      await page.getByRole('button', { name: 'Login' }).click();
      await expect(page.locator('#flash')).toContainText(data.expectedMessage);
    });
  }
});