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

test('owner workspace today widget fits the first screen column', async ({ page }) => {
  await page.goto('/')

  await page.getByPlaceholder(/owner \/ director/i).fill('owner')
  await page.getByPlaceholder('Пароль').fill('1')
  await page.getByRole('button', { name: 'Войти', exact: true }).click()

  await expect(page).toHaveURL(/#\/dashboard/)

  const calendar = page.getByTestId('workspace-calendar-widget')
  const today = page.getByTestId('workspace-today-widget')
  await expect(calendar).toBeVisible()
  await expect(today).toBeVisible()

  const viewport = page.viewportSize()
  const calendarBox = await calendar.boundingBox()
  const todayBox = await today.boundingBox()

  expect(viewport).not.toBeNull()
  expect(calendarBox).not.toBeNull()
  expect(todayBox).not.toBeNull()

  expect(Math.abs((calendarBox?.x ?? 0) - (todayBox?.x ?? 0))).toBeLessThanOrEqual(2)
  expect(Math.abs((calendarBox?.width ?? 0) - (todayBox?.width ?? 0))).toBeLessThanOrEqual(2)
  expect((todayBox?.y ?? 0) + (todayBox?.height ?? 0)).toBeLessThanOrEqual((viewport?.height ?? 0) + 1)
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
