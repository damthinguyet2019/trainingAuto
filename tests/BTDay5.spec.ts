import { test, expect } from '@playwright/test';

//BT1: Viet test case dang nhap
test('Đăng nhập thành công', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('user01');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('123456789');
  await page.getByRole('button', { name: ' Login' }).click();
  await expect(page.locator('#flash')).toContainText('Your username is invalid!');
});

//BT2: Viet test case tim kiem
test('Tìm kiếm sản phẩm thành công', async ({ page }) => {
  await page.goto('https://www.google.com/');
  await page.getByRole('combobox', { name: 'Tìm kiếm' }).fill('playwright');
  await page.waitForTimeout(5000);
  await page.keyboard.press('Enter');
  //cho nay bi chan robot
  const resultList = page.getByRole('listbox');
  await expect(resultList).toBeVisible();
  // Lấy kết quả đầu tiên
  const firstResult = resultList.getByRole('option').first();
  await expect(firstResult).toBeVisible();
  // Click kết quả đầu tiên
  await firstResult.click();
});




