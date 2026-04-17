import { expect, test } from '@playwright/test'

test('team BI report renders manager analytics without network leftovers', async ({ page }) => {
  await page.goto('/')

  await page.getByPlaceholder(/owner \/ director/i).fill('owner')
  await page.getByPlaceholder('Пароль').fill('1')
  await page.getByRole('button', { name: 'Войти', exact: true }).click()

  await expect(page).toHaveURL(/#\/dashboard/)
  await page.goto('/#/dashboard/reports/team')

  await expect(page.getByRole('heading', { name: 'Отчёт по работе менеджеров' })).toBeVisible()
  await expect(page.getByText('Топ-5 менеджеров по лидам')).toBeVisible()
  await expect(page.getByText('Рейтинг менеджеров')).toBeVisible()
  await expect(page.getByText('$154,6M')).toBeVisible()
  await expect(page.getByRole('tab', { name: 'Продажи' }).last()).toBeVisible()
  await expect(page.getByRole('tab', { name: 'Собственник' })).toBeVisible()
  await expect(page.getByRole('tab', { name: 'Команда' })).toBeVisible()
  await expect(page.getByRole('tab', { name: 'Посредник' })).toBeVisible()
  await expect(page.getByText(/₽|руб/i)).toHaveCount(0)
  await expect(page.getByText(/реферал|партнёр|партнер|CSV|демо|Solitaire|Games/i)).toHaveCount(0)

  await page.screenshot({
    path: 'test-results/team-report.png',
    fullPage: true,
  })
})

test('manager BI report reuses full report layout for selected employee', async ({ page }) => {
  await page.goto('/')

  await page.getByPlaceholder(/owner \/ director/i).fill('owner')
  await page.getByPlaceholder('Пароль').fill('1')
  await page.getByRole('button', { name: 'Войти', exact: true }).click()

  await expect(page).toHaveURL(/#\/dashboard/)
  await page.goto('/#/dashboard/reports/manager')

  await expect(page.getByRole('heading', { name: 'Отчёт по менеджеру' })).toBeVisible()
  await page.getByRole('combobox').first().selectOption('emp-mgr-1')

  await expect(page.getByRole('combobox').first()).toHaveValue('emp-mgr-1')
  await expect(page.getByText('Фокус менеджера')).toBeVisible()
  await expect(page.locator('[data-slot="card-title"]').filter({ hasText: /^Конверсии$/ })).toBeVisible()
  await expect(page.locator('[data-slot="card-title"]').filter({ hasText: /^Воронки в канбане$/ })).toBeVisible()
  await expect(page.locator('[data-slot="card-title"]').filter({ hasText: /^Карточка менеджера$/ })).toBeVisible()
  await expect(page.getByText(/шаблон под API|Динамика по неделям \(мок\)|демо/i)).toHaveCount(0)
})
