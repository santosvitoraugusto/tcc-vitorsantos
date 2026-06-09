import { test, expect } from '@playwright/test';

test('teste frágil sem espera', async ({ page }) => {

  await page.goto('http://localhost:5173');

  await page.getByTestId('campo-email')
    .fill('admin@test.com');

  await page.getByTestId('input-senha')
    .fill('123');

  await page.getByTestId('botao-login')
    .click();

  await expect(page).toHaveURL(/dashboard/);

  await page.getByTestId('botao-novo-produto')
    .click();

  await page.getByTestId('input-produto')
    .fill('Headset Gamer');

  await page.getByTestId('input-quantidade')
    .fill('7');

  await page.getByTestId('botao-salvar')
    .click();

  // tenta validar IMEDIATAMENTE

  await expect(
    page.getByText('Headset Gamer')
  ).toBeVisible();

});