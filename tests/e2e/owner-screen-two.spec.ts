import { expect, test } from '@playwright/test'

test('owner dashboard screen two renders executive widgets', async ({ page }) => {
  await page.goto('/')

  await page.getByPlaceholder(/owner \/ director/i).fill('owner')
  await page.getByPlaceholder('Пароль').fill('1')
  await page.getByRole('button', { name: 'Войти', exact: true }).click()

  await expect(page).toHaveURL(/#\/dashboard/)
  await page.getByRole('tab', { name: '2' }).click()

  await expect(page.getByRole('heading', { name: 'Воронка продаж' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Доход и финрезультат' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Пульс бизнеса' })).toBeVisible()
  await expect(page.getByText(/Этапы из CSV|демо-счётчики/)).toHaveCount(0)

  await page.screenshot({
    path: 'test-results/owner-screen-two.png',
    fullPage: true,
  })
})

test('owner funnel widget opens team BI report', async ({ page }) => {
  await page.goto('/')

  await page.getByPlaceholder(/owner \/ director/i).fill('owner')
  await page.getByPlaceholder('Пароль').fill('1')
  await page.getByRole('button', { name: 'Войти', exact: true }).click()

  await expect(page).toHaveURL(/#\/dashboard/)
  await page.getByRole('tab', { name: '2' }).click()
  await page.getByRole('link', { name: 'BI →' }).first().click()

  await expect(page).toHaveURL(/#\/dashboard\/reports\/team/)
  await expect(page.getByRole('heading', { name: 'Отчёт по работе менеджеров' })).toBeVisible()
})
