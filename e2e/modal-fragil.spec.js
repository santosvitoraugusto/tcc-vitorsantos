import { test, expect } from '@playwright/test';

test('modal frágil usando estrutura', async ({ page }) => {

    await page.goto('http://localhost:5173');

    await page.locator('input').nth(2)
        .fill('admin@test.com');

    await page.locator('input').nth(3)
        .fill('123');

    await page.locator('button').nth(0)
        .click();

    await page.getByTestId('botao-novo-produto')
        .click();

    await page.locator('input[placeholder="Nome do produto"]')
        .fill('Teclado Mecânico');

    await page.locator('input[placeholder="Quantidade"]')
        .fill('10');

    await page.locator('button').nth(3)
        .click();

});