import { test, expect } from '@playwright/test';

test('teste adaptativo com fallback', async ({ page }) => {

  await page.goto('http://localhost:5173');

  // tenta primeiro seletor novo

  let emailInput = page.getByTestId('input-email');

  // fallback antigo

  if (await emailInput.count() === 0) {
    emailInput = page.getByTestId('campo-email');
  }

  await emailInput.fill('admin@test.com');

  await page.getByTestId('input-senha')
    .fill('123');

  await page.getByTestId('botao-login')
    .click();

  await expect(page).toHaveURL(/dashboard/);

});