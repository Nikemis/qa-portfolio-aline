const { test, expect } = require('@playwright/test');
const { readFile } = require('node:fs/promises');
const path = require('node:path');

test.beforeEach(async ({ page }) => {
  await page.setContent(await readFile(path.join(__dirname, '../fixtures/chamados.html'), 'utf8'));
});

test('combina busca, sem distinguir maiúsculas, e status', async ({ page }) => {
  await page.getByRole('searchbox', { name: 'Buscar chamado' }).fill('  PEDIDO  ');
  await page.getByRole('combobox', { name: 'Status' }).selectOption('Aberto');

  const lista = page.getByRole('list', { name: 'Chamados' });
  await expect(lista.getByRole('listitem')).toHaveText(['Pedido não apareceu no painel (Aberto)']);
  await expect(page.getByRole('status')).toHaveText('1 chamado encontrado.');
});

test('mostra estado vazio quando texto e status não combinam', async ({ page }) => {
  await page.getByRole('searchbox', { name: 'Buscar chamado' }).fill('endereço');
  await page.getByRole('combobox', { name: 'Status' }).selectOption('Resolvido');

  await expect(page.getByRole('listitem')).toHaveCount(0);
  await expect(page.getByRole('status')).toHaveText('Nenhum chamado encontrado.');
});

test('limpa os dois filtros, restaura a lista e devolve o foco à busca', async ({ page }) => {
  const busca = page.getByRole('searchbox', { name: 'Buscar chamado' });
  const status = page.getByRole('combobox', { name: 'Status' });
  await busca.fill('pedido');
  await status.selectOption('Resolvido');
  await page.getByRole('button', { name: 'Limpar filtros' }).click();

  await expect(busca).toHaveValue('');
  await expect(status).toHaveValue('');
  await expect(page.getByRole('listitem')).toHaveCount(4);
  await expect(page.getByRole('status')).toHaveText('4 chamados encontrados.');
  await expect(busca).toBeFocused();
});
