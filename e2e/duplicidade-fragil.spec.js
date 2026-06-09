import { test, expect } from '@playwright/test';

test('cliques duplicados durante loading', async ({ page }) => {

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
    .fill('Webcam HD');

  await page.getByTestId('input-quantidade')
    .fill('4');

  // clique duplo rápido

  await page.getByTestId('botao-salvar')
    .dblclick();

  // aguarda renderização

  await page.waitForTimeout(3000);

  // verifica quantidade de itens

  const ocorrencias = await page
    .getByText('Webcam HD')
    .count();

  expect(ocorrencias).toBe(1);

});