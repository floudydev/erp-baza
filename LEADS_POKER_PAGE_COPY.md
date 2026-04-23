# Страница Leads Poker — Код для вставки в другой проект

> Полный код страницы `/dashboard/leads/poker` (покерный стол лидов) со всеми зависимостями.

---

## Обзор файлов

| # | Файл | Строк | Описание |
|---|---|---|---|
| 1 | `components/leads/LeadsPokerPage.tsx` | 49 | Точка входа — проверка прав + рендер таблицы |
| 2 | `components/leads/LeadsCardTableView.tsx` | 1405 | Основной компонент: покерный стол, фильтры, DnD, список |
| 3 | `components/leads/LeadsPokerTable.tsx` | 411 | Альтернативный вид покерного стола (упрощённый) |
| 4 | `components/leads/LeadsSecretDistributionDialog.tsx` | 1472 | Диалог секретного распределения лидов |
| 5 | `components/leads/LeadHistoryTimeline.tsx` | 660 | Таймлайн истории лида (комментарии, задачи, звонки) |
| 6 | `components/leads/LeadDetailPanel.tsx` | 387 | Панель деталей лида |
| 7 | `components/leads/BuyerRegistrationForm.tsx` | 163 | Форма регистрации покупателя |
| 8 | `components/leads/CreateLeadModal.tsx` | 173 | Модалка создания лида |
| 9 | `components/leads/LeadAnalyticsTab.tsx` | — | Вкладка аналитики лидов |
| 10 | `components/leads/LeadCloudTab.tsx` | — | Вкладка облака лидов |
| 11 | `components/leads/LeadSourcesTab.tsx` | — | Вкладка источников лидов |
| 12 | `components/leads/LeadPartnersTab.tsx` | — | Вкладка партнёров лидов |
| 13 | `components/leads/LeadSettingsTab.tsx` | — | Вкладка настроек лидов |
| 14 | `components/leads/LeadSourcesPage.tsx` | — | Страница источников лидов |
| 15 | `components/leads/LeadsGeneralReportPage.tsx` | — | Общий отчёт по лидам |
| 16 | `components/leads/LeadsMarketingReportPage.tsx` | — | Маркетинговый отчёт |
| 17 | `components/leads/LeadsCardTableDialog.tsx` | — | Диалог карточного стола |
| 18 | `components/leads/SlaTimer.tsx` | — | SLA-таймер |
| 19 | `components/leads/leadAnalyticsShared.ts` | — | Общие утилиты аналитики |
| 20 | `components/leads/leads-secret-table.css` | 3339 | CSS стили покерного стола |

### Контексты и хуки:
| # | Файл | Описание |
|---|---|---|
| 21 | `context/LeadsContext.tsx` | 314 — Провайдер состояния лидов (reducer) |
| 22 | `context/AuthContext.tsx` | 225 — Авторизация, текущий пользователь |
| 23 | `hooks/useRolePermissions.ts` | 36 — Хук ролевых прав |
| 24 | `hooks/useFormValidation.ts` | — | Валидация форм |
| 25 | `hooks/useAgencyBranding.ts` | — | Брендинг агентства |
| 26 | `hooks/useTheme.ts` | — | Тема (light/dark) |

### Типы и данные:
| # | Файл | Описание |
|---|---|---|
| 27 | `types/leads.ts` | 180 — Типы лидов, стадий, событий |
| 28 | `types/auth.ts` | — | Типы авторизации, роли, права |
| 29 | `data/leads-mock.ts` | 286 — Моковые данные: стадии, менеджеры, пул лидов |
| 30 | `lib/permissions.ts` | 71 — Функции проверки прав |
| 31 | `lib/utils.ts` | — | Утилита `cn()` |
| 32 | `lib/validation/schemas.ts` | — | Схема валидации лида |

### UI-компоненты (shadcn/ui):
| # | Компонент |
|---|---|
| 33 | `components/ui/button.tsx` |
| 34 | `components/ui/dialog.tsx` |
| 35 | `components/ui/dropdown-menu.tsx` |
| 36 | `components/ui/select.tsx` |
| 37 | `components/ui/input.tsx` |
| 38 | `components/ui/label.tsx` |
| 39 | `components/ui/textarea.tsx` |
| 40 | `components/ui/tooltip.tsx` |
| 41 | `components/ui/Form.tsx` |
| 42 | `components/shared/EisenhowerChips.tsx` | 169 — Чипы срочности/важности |

---

## npm-зависимости

```json
{
  "react": "^18.x",
  "react-router-dom": "^6.x",
  "lucide-react": "^0.x",
  "@dnd-kit/core": "^6.x",
  "clsx": "^2.x",
  "tailwind-merge": "^2.x",
  "date-fns": "^3.x"
}
```

---

## CSS-переменные (добавить в :root)

```css
:root {
  --gold: #c9a84c;
  --gold-light: #f7e8c6;
  --gold-dark: #a8893d;
  --app-bg: #f0f7f2;
  --app-text: #1f2937;
  --app-text-muted: #6b7280;
  --app-text-subtle: #9ca3af;
  --green-border: #d1e7d5;
  --corporate-green: #2e7d32;
  --rail-bg: #f8faf9;
  --rail-surface: #0a2b1f;
  --rail-product-title: #e8f5e9;
  --rail-active-fg: #1b5e20;
  --rail-active-border: #4caf50;
  --nav-item-text: #374151;
  --nav-item-bg-active: #e8f5e9;
  --hub-tile-icon-hover-fg: #ffffff;
  --hub-tile-icon-border: rgba(0,0,0,0.1);
  --hub-tile-icon-bg: rgba(0,0,0,0.05);
  --hub-tile-icon-fg: #374151;
  --hub-body: #374151;
  --dropdown-border: rgba(255,255,255,0.1);
  --dropdown-bg: #1a2e25;
  --dropdown-text: #e8f5e9;
  --dropdown-text-muted: rgba(232,245,233,0.6);
  --dropdown-shadow: 0 8px 32px rgba(0,0,0,0.3);
  --workspace-row-border: rgba(0,0,0,0.08);
  --workspace-row-bg: #f9fafb;
  --workspace-text: #1f2937;
  --workspace-text-muted: #6b7280;
  --theme-accent-heading: #1b5e20;
  --theme-accent-link: #2e7d32;
  --theme-accent-icon-dim: rgba(255,255,255,0.5);
  --theme-accent-link-dim: rgba(255,255,255,0.4);
  --section-cta-radius: 8px;
}
```

---

## ИНСТРУКЦИЯ ДЛЯ ИИ — Вставка страницы Leads Poker

### Шаг 1: Создать структуру файлов

Скопировать ВСЕ файлы из `agencynew/src/components/leads/` в целевой проект:

```
src/components/leads/
├── LeadsPokerPage.tsx              ← Точка входа
├── LeadsCardTableView.tsx          ← Основной компонент (1405 строк)
├── LeadsPokerTable.tsx             ← Альтернативный вид
├── LeadsSecretDistributionDialog.tsx ← Диалог распределения
├── LeadHistoryTimeline.tsx         ← Таймлайн истории
├── LeadDetailPanel.tsx             ← Панель деталей
├── BuyerRegistrationForm.tsx       ← Форма регистрации
├── CreateLeadModal.tsx             ← Модалка создания
├── LeadAnalyticsTab.tsx
├── LeadCloudTab.tsx
├── LeadSourcesTab.tsx
├── LeadPartnersTab.tsx
├── LeadSettingsTab.tsx
├── LeadSourcesPage.tsx
├── LeadsGeneralReportPage.tsx
├── LeadsMarketingReportPage.tsx
├── LeadsCardTableDialog.tsx
├── SlaTimer.tsx
├── leadAnalyticsShared.ts
└── leads-secret-table.css          ← CSS (3339 строк)
```

### Шаг 2: Скопировать контексты

```
src/context/
├── LeadsContext.tsx    ← Состояние лидов (reducer)
└── AuthContext.tsx     ← Авторизация
```

### Шаг 3: Скопировать хуки

```
src/hooks/
├── useRolePermissions.ts
├── useFormValidation.ts
├── useAgencyBranding.ts
└── useTheme.ts
```

### Шаг 4: Скопировать типы и данные

```
src/types/
├── leads.ts
└── auth.ts

src/data/
└── leads-mock.ts

src/lib/
├── permissions.ts
├── utils.ts
└── validation/schemas.ts
```

### Шаг 5: Скопировать shared-компоненты

```
src/components/shared/
└── EisenhowerChips.tsx

src/components/ui/
├── button.tsx
├── dialog.tsx
├── dropdown-menu.tsx
├── select.tsx
├── input.tsx
├── label.tsx
├── textarea.tsx
├── tooltip.tsx
└── Form.tsx
```

### Шаг 6: Установить npm-зависимости

```bash
npm install @dnd-kit/core lucide-react clsx tailwind-merge date-fns
```

### Шаг 7: Добавить CSS

Скопировать содержимое `leads-secret-table.css` в CSS целевого проекта.

### Шаг 8: Настроить роутинг

Добавить маршрут в роутер:

```tsx
import { LeadsPokerPage } from '@/components/leads/LeadsPokerPage'

// В роутере:
<Route path="leads/poker" element={<LeadsPokerPage />} />
```

### Шаг 9: Обернуть в провайдеры

Убедиться что приложение обёрнуто в:

```tsx
import { AuthProvider } from '@/context/AuthContext'
import { LeadsProvider } from '@/context/LeadsContext'

<AuthProvider>
  <LeadsProvider>
    <App />
  </LeadsProvider>
</AuthProvider>
```

### Шаг 10: Адаптация импортов

Если в целевом проекте alias `@/` не настроен — заменить все `@/` на относительные пути.

---

## ПОЛНЫЙ КОД ФАЙЛОВ

### Файл 1: `types/leads.ts`

```typescript
/**
 * Типы для рабочего стола лидов:
 * портальный пользователь (Директор/РОП), лид, облако, правило раздачи, менеджеры и пользователи с доступом к разделу (по email ЛК).
 */

export type LeadStatus = 'new' | 'in_progress' | 'qualified' | 'no_answer' | 'lost' | 'postponed'

export const LEAD_STATUS_LABELS: Record<LeadStatus, string> = {
  new:        'Новый',
  in_progress:'В работе',
  qualified:  'Квалифицирован',
  no_answer:  'Недозвон',
  lost:       'Потерян',
  postponed:  'Отложен',
}

export const LEAD_STATUS_COLORS: Record<LeadStatus, string> = {
  new:        '#22d3ee',
  in_progress:'#60a5fa',
  qualified:  '#4ade80',
  no_answer:  '#fb923c',
  lost:       '#ef4444',
  postponed:  '#a78bfa',
}

export type LeadAdminRole = 'director' | 'rop'

export interface PortalUser {
  id: string
  email: string
  displayName: string
  leadAdminRole: LeadAdminRole
}

export type LeadSource =
  | 'primary'
  | 'secondary'
  | 'rent'
  | 'ad_campaigns'

export type LeadStageId = string

export interface LeadStage {
  id: LeadStageId
  name: string
  order: number
}

export interface Lead {
  id: string
  source: LeadSource
  stageId: LeadStageId
  managerId: string | null
  createdAt: string
  channel?: 'form' | 'ad' | 'partner' | 'other'
  name?: string
  updatedAt?: string
  hasTask?: boolean
  taskOverdue?: boolean
  commissionUsd?: number
  campaignId?: string
  status?: LeadStatus
}

export type LeadPool = Lead[]

export type DistributionRuleType = 'round_robin' | 'by_load' | 'manual'

export interface DistributionRule {
  type: DistributionRuleType
  params?: Record<string, unknown>
}

export type ManualDistributorId = string | null

export interface LeadManager {
  id: string
  login: string
  name: string
  sourceTypes: LeadSource[]
  isUnavailable?: boolean
  substituteId?: string | null
}

export interface LeadPartnerByEmail {
  id: string
  email: string
  sourceType: LeadSource
  cityId?: string
}

export type LeadEventType =
  | 'created'
  | 'stage_change'
  | 'comment'
  | 'buyer_registration'
  | 'call'
  | 'task'
  | 'task_created'
  | 'task_completed'
  | 'overdue'
  | 'assign'

export type TaskSetByRole = 'rop' | 'director' | 'owner'

export interface LeadEvent {
  id: string
  type: LeadEventType
  timestamp: string
  authorId: string
  authorName: string
  payload: {
    comment?: string
    fromStage?: string
    fromStageName?: string
    toStage?: string
    toStageName?: string
    registrationData?: BuyerRegistration
    managerId?: string
    managerName?: string
    duration?: number
    deadline?: string
    taskName?: string
    setByRole?: TaskSetByRole
    eisenhowerUrgent?: boolean
    eisenhowerImportant?: boolean
  }
}

export interface BuyerRegistration {
  id: string
  clientName: string
  projectName: string
  managerName: string
  developerName: string
  date: string
}

export interface LeadWithHistory extends Lead {
  history: LeadEvent[]
  registrations: BuyerRegistration[]
}
```

### Файл 2: `data/leads-mock.ts`

```typescript
import type {
  DistributionRule,
  Lead,
  LeadEvent,
  LeadManager,
  LeadPartnerByEmail,
  LeadStage,
  LeadStageId,
  PortalUser,
} from '@/types/leads'

export const LEAD_STAGES: LeadStage[] = [
  { id: 'defective',   name: 'Бракованный лид',     order: 1 },
  { id: 'refused',     name: 'Отказ',               order: 2 },
  { id: 'no_answer_3', name: 'Недозвонился 3',      order: 3 },
  { id: 'no_answer_2', name: 'Недозвонился 2',      order: 4 },
  { id: 'no_answer_1', name: 'Недозвонился 1',      order: 5 },
  { id: 'new',              name: 'Новый лид',                    order: 6 },
  { id: 'callback',         name: 'Попросил связаться позже',     order: 7 },
  { id: 'presented',        name: 'Презентовали компанию',        order: 8 },
  { id: 'country_discussed', name: 'Обсудили ситуацию в стране',  order: 9 },
  { id: 'need_identified',  name: 'Выявлена потребность',         order: 10 },
  { id: 'need_adjusted',    name: 'Потребность скорректирована',  order: 11 },
  { id: 'kp_sent',          name: 'Отправлено КП',                order: 12 },
  { id: 'objections',       name: 'Отработка возражений',         order: 13 },
  { id: 'deferred',         name: 'Отложенный спрос',             order: 14 },
  { id: 'warmup',           name: 'Прогрев',                      order: 15 },
  { id: 'showing',          name: 'Показ',                        order: 16 },
  { id: 'deposit',          name: 'Задаток получен',              order: 17 },
  { id: 'deal',             name: 'Заключен договор',             order: 18 },
  { id: 'golden',     name: 'Золотой фонд',                          order: 19 },
  { id: 'check_in',   name: 'Узнал как дела',                        order: 20 },
  { id: 'referral',   name: 'Взять рекомендацию',                    order: 21 },
  { id: 'new_deals',  name: 'Выявление потребности о новых сделках', order: 22 },
]

export type FunnelColumnId = 'rejection' | 'in_progress' | 'success'

export const LEAD_STAGE_COLUMN: Record<string, FunnelColumnId> = {
  defective:          'rejection',
  refused:            'rejection',
  no_answer_3:        'rejection',
  no_answer_2:        'rejection',
  no_answer_1:        'rejection',
  new:                'in_progress',
  callback:           'in_progress',
  presented:          'in_progress',
  country_discussed:  'in_progress',
  need_identified:    'in_progress',
  need_adjusted:      'in_progress',
  kp_sent:            'in_progress',
  objections:         'in_progress',
  deferred:           'in_progress',
  warmup:             'in_progress',
  showing:            'in_progress',
  deposit:            'in_progress',
  deal:               'in_progress',
  golden:             'success',
  check_in:           'success',
  referral:           'success',
  new_deals:          'success',
}

export const LEAD_STAGE_ORDER: readonly LeadStageId[] = LEAD_STAGES.map((s) => s.id)

export const PORTAL_USERS: PortalUser[] = [
  { id: 'user-director', email: 'director@portal.test', displayName: 'Иван Директоров', leadAdminRole: 'director' },
  { id: 'user-rop', email: 'rop@portal.test', displayName: 'Пётр Ропов', leadAdminRole: 'rop' },
]

export const CURRENT_PORTAL_USER_ID = 'user-director'

export const INITIAL_LEAD_MANAGERS: LeadManager[] = [
  { id: 'lm-1', login: 'manager.primary@test.com', name: 'Анна Первичкина', sourceTypes: ['primary'] },
  { id: 'lm-2', login: 'manager.secondary@test.com', name: 'Борис Вторичкин', sourceTypes: ['secondary'] },
  { id: 'lm-3', login: 'manager.rent@test.com', name: 'Виктор Арендов', sourceTypes: ['rent'] },
  { id: 'lm-4', login: 'manager.ads@test.com', name: 'Галина Рекламова', sourceTypes: ['ad_campaigns'] },
  { id: 'lm-5', login: 'manager.multi@test.com', name: 'Дмитрий Универсалов', sourceTypes: ['primary', 'secondary'] },
]

export const INITIAL_LEAD_PARTNERS: LeadPartnerByEmail[] = [
  { id: 'lp-1', email: 'partner1@lk.test', sourceType: 'primary', cityId: 'batumi' },
  { id: 'lp-2', email: 'partner2@lk.test', sourceType: 'secondary', cityId: 'batumi' },
]

export const DEFAULT_DISTRIBUTION_RULE: DistributionRule = { type: 'round_robin', params: {} }
export const DEFAULT_MANUAL_DISTRIBUTOR_ID: string | null = 'lm-5'

const MOCK_NAMES = [
  'Иван Петров', 'Мария Сидорова', 'Алексей Козлов', 'Елена Новикова', 'Дмитрий Морозов',
  'Ольга Волкова', 'Сергей Соколов', 'Анна Лебедева', 'Николай Кузнецов', 'Татьяна Попова',
  'Андрей Васильев', 'Наталья Павлова', 'Михаил Семёнов', 'Екатерина Голубева', 'Владимир Виноградов',
  'Светлана Орлова', 'Артём Жуков', 'Ирина Белова', 'Роман Крылов', 'Юлия Комарова',
]

const AD_CAMPAIGN_IDS = ['ac1', 'ac2', 'ac3', 'ac4', 'ac5', 'ac6']

function createMockLeads(): Lead[] {
  const now = new Date()
  const leads: Lead[] = []
  const sources: Lead['source'][] = ['primary', 'secondary', 'rent', 'ad_campaigns']
  const allStageIds = LEAD_STAGES.map((s) => s.id)
  const managers = ['lm-1', 'lm-2', 'lm-3', 'lm-4', 'lm-5', null]
  const channels: NonNullable<Lead['channel']>[] = ['form', 'ad', 'partner', 'other']
  let adLeadIdx = 0

  for (let i = 0; i < 120; i++) {
    const d = new Date(now)
    d.setDate(d.getDate() - Math.floor(i * 56 / 120))
    d.setHours(i % 24)
    const source = sources[i % 4]
    const stageId = allStageIds[i % allStageIds.length]
    const managerId = managers[i % 6]
    const createdAt = d.toISOString()
    const updatedAt = i % 5 === 0 ? undefined : new Date(d.getTime() + 60 * 60 * 1000).toISOString()
    const rejectionNoTask = LEAD_STAGE_COLUMN[stageId] === 'rejection' && stageId !== 'no_answer_1' && stageId !== 'no_answer_2'
    const hasTask = rejectionNoTask ? false : i % 3 !== 0
    const taskOverdue = hasTask && i % 7 === 0
    const baseCommission = 500 + (i % 15) * 150 + (source === 'rent' ? 300 : source === 'ad_campaigns' ? 200 : 0)
    const stageMultiplier = LEAD_STAGE_COLUMN[stageId] === 'success' ? 1.6 : LEAD_STAGE_COLUMN[stageId] === 'in_progress' ? 1 : 0.4
    const commissionUsd = Math.round(baseCommission * stageMultiplier)

    leads.push({
      id: `lead-${i + 1}`,
      name: `${MOCK_NAMES[i % MOCK_NAMES.length]}`,
      source,
      stageId,
      managerId,
      createdAt,
      updatedAt,
      hasTask,
      taskOverdue,
      commissionUsd,
      channel: channels[i % 4],
      ...(source === 'ad_campaigns' ? { campaignId: AD_CAMPAIGN_IDS[adLeadIdx++ % AD_CAMPAIGN_IDS.length] } : {}),
    })
  }

  const extraDistributionDeckLeads = 14
  for (let j = 0; j < extraDistributionDeckLeads; j++) {
    const d = new Date(now)
    d.setMinutes(d.getMinutes() - j * 9)
    const source = sources[(j + 1) % 4]
    const createdAt = d.toISOString()
    leads.push({
      id: `lead-${leads.length + 1}`,
      name: `${MOCK_NAMES[(j + 5) % MOCK_NAMES.length]}`,
      source,
      stageId: 'new',
      managerId: null,
      createdAt,
      updatedAt: undefined,
      hasTask: false,
      taskOverdue: false,
      commissionUsd: 1800 + j * 650,
      channel: channels[(j + 2) % 4],
      ...(source === 'ad_campaigns' ? { campaignId: AD_CAMPAIGN_IDS[adLeadIdx++ % AD_CAMPAIGN_IDS.length] } : {}),
    })
  }

  return leads
}

export const INITIAL_LEAD_POOL: Lead[] = createMockLeads()

function createMockLeadHistory(leadId: string, status: "active" | "won" | "lost", stage: string, leadDate: string): LeadEvent[] {
  const events: LeadEvent[] = []
  const createdDate = new Date(leadDate)
  let currentStamp = createdDate.getTime()
  
  const addEvent = (evt: Omit<LeadEvent, "id" | "timestamp" | "authorId" | "authorName">, delayHours: number = Math.random() * 4 + 1, authorId = "lm-1", authorName = "Анна Первичкина") => {
    currentStamp += delayHours * 60 * 60 * 1000
    events.push({ id: `evt-${leadId}-${events.length}`, timestamp: new Date(currentStamp).toISOString(), authorId, authorName, ...evt })
  }

  addEvent({ type: "created", payload: { comment: "Лид создан через API ВКонтакте" } }, 0, "system", "Система")
  addEvent({ type: "assign", payload: { managerId: "lm-1", managerName: "Анна Первичкина", comment: "Назначен менеджер" } }, 0.5, "system", "Система")
  addEvent({ type: "task_created", payload: { taskName: "Связаться с клиентом (первичный контакт)", deadline: new Date(currentStamp + 24 * 3600 * 1000).toISOString() } }, 0.2)
  
  if (status === "lost") {
    addEvent({ type: "call", payload: { duration: 15, comment: "Не берет трубку, автоответчик" } }, 2)
    addEvent({ type: "task_completed", payload: { taskName: "Связаться с клиентом (первичный контакт)" } }, 0.1)
    addEvent({ type: "task_created", payload: { taskName: "Повторный прозвон", deadline: new Date(currentStamp + 48 * 3600 * 1000).toISOString() } }, 0.1)
    currentStamp += 50 * 3600 * 1000
    addEvent({ type: "overdue", payload: { comment: "Просрочена задача: Повторный прозвон" } }, 0, "system", "Система")
    addEvent({ type: "call", payload: { duration: 45, comment: "Дозвонился. Сказали, что уже купили через другое агентство." } }, 5)
    addEvent({ type: "task_completed", payload: { taskName: "Повторный прозвон" } }, 0.1)
    addEvent({ type: "comment", payload: { comment: "Отказ. Неактуально. Отправил в архив." } }, 0.5)
    addEvent({ type: "stage_change", payload: { fromStage: "new", toStage: "refused", toStageName: "Отказ" } }, 0.2)
  } else if (stage === "new") {
    // Только создан
  } else {
    addEvent({ type: "call", payload: { duration: 320, comment: "Отлично пообщались. Ищет двушку на Пхукете, бюджет до 150к$." } }, 3)
    addEvent({ type: "task_completed", payload: { taskName: "Связаться с клиентом (первичный контакт)" } }, 0.1)
    addEvent({ type: "stage_change", payload: { fromStage: "new", toStage: "need_identified", toStageName: "Выявлена потребность" } }, 0.5)
    addEvent({ type: "task_created", payload: { taskName: "Подготовить и отправить презентацию", deadline: new Date(currentStamp + 24 * 3600 * 1000).toISOString() } }, 0.5)
    
    if (stage !== "need_identified" && stage !== "presented" && stage !== "callback") {
      addEvent({ type: "task_completed", payload: { taskName: "Подготовить и отправить презентацию" } }, 12)
      addEvent({ type: "comment", payload: { comment: "Отправил подборку из 5 объектов в WhatsApp." } }, 0.2)
      addEvent({ type: "stage_change", payload: { fromStage: "need_identified", toStage: "kp_sent", toStageName: "Отправлено КП" } }, 0.1)
      addEvent({ type: "task_created", payload: { taskName: "Получить обратную связь по объектам", deadline: new Date(currentStamp + 48 * 3600 * 1000).toISOString() } }, 0.2)
      
      const isAdvancedStage = stage === 'deposit' || stage === 'deal' || LEAD_STAGE_COLUMN[stage] === 'success'
      if (stage === 'showing' || isAdvancedStage) {
        addEvent({ type: "call", payload: { duration: 180, comment: "Объекты понравились, особенно вилла в Банг Тао." } }, 24)
        addEvent({ type: "task_completed", payload: { taskName: "Получить обратную связь по объектам" } }, 0.1)
        addEvent({ type: "stage_change", payload: { fromStage: "kp_sent", toStage: "showing", toStageName: "Показ" } }, 0.5)
        if (isAdvancedStage) {
          addEvent({ type: "comment", payload: { comment: "Зум прошел отлично, клиент готов бронировать." } }, 48)
          addEvent({ type: "stage_change", payload: { fromStage: "showing", toStage: "deposit", toStageName: "Задаток получен" } }, 1)
          addEvent({ type: "buyer_registration", payload: { comment: "Клиент переведен в покупатели." } }, 2)
        }
      }
    }
  }

  return events.reverse()
}

export const INITIAL_LEAD_HISTORY: Record<string, LeadEvent[]> = {}
INITIAL_LEAD_POOL.forEach(lead => {
    let status: "active" | "won" | "lost" = "active"
    if (LEAD_STAGE_COLUMN[lead.stageId] === "rejection") status = "lost"
    if (LEAD_STAGE_COLUMN[lead.stageId] === "success" || lead.stageId === 'deal') status = "won"
    INITIAL_LEAD_HISTORY[lead.id] = createMockLeadHistory(lead.id, status, lead.stageId, lead.createdAt)
})
```

### Файл 3: `context/LeadsContext.tsx`

```tsx
import { createContext, useContext, useReducer, type ReactNode } from 'react'
import type {
  BuyerRegistration,
  DistributionRule,
  Lead,
  LeadEvent,
  LeadManager,
  LeadPartnerByEmail,
  LeadSource,
  LeadWithHistory,
} from '@/types/leads'

function getNextManagerIdRoundRobin(leadPool: Lead[], leadManagers: LeadManager[], source: LeadSource): string | null {
  const managers = leadManagers.filter((m) => m.sourceTypes.includes(source)).sort((a, b) => a.id.localeCompare(b.id))
  if (managers.length === 0) return null
  const leadsInSource = leadPool.filter((l) => l.source === source)
  const index = leadsInSource.length % managers.length
  return managers[index].id
}

function getNextManagerIdByLoad(leadPool: Lead[], leadManagers: LeadManager[], source: LeadSource): string | null {
  const managers = leadManagers.filter((m) => m.sourceTypes.includes(source))
  if (managers.length === 0) return null
  const countByManager: Record<string, number> = {}
  managers.forEach((m) => { countByManager[m.id] = 0 })
  leadPool.filter((l) => l.source === source).forEach((l) => {
    if (l.managerId && countByManager[l.managerId] !== undefined) countByManager[l.managerId]++
  })
  let minId = managers[0].id
  let minCount = countByManager[minId] ?? 0
  managers.forEach((m) => {
    const c = countByManager[m.id] ?? 0
    if (c < minCount) { minCount = c; minId = m.id }
  })
  return minId
}

import {
  DEFAULT_DISTRIBUTION_RULE,
  DEFAULT_MANUAL_DISTRIBUTOR_ID,
  INITIAL_LEAD_HISTORY,
  INITIAL_LEAD_MANAGERS,
  INITIAL_LEAD_PARTNERS,
  INITIAL_LEAD_POOL,
} from '@/data/leads-mock'

export interface LeadsState {
  leadPool: Lead[]
  distributionRule: DistributionRule
  manualDistributorId: string | null
  leadManagers: LeadManager[]
  leadPartners: LeadPartnerByEmail[]
  leadHistory: Record<string, LeadEvent[]>
  leadRegistrations: Record<string, BuyerRegistration[]>
}

export type LeadsAction =
  | { type: 'ADD_LEAD'; lead: Lead }
  | { type: 'ASSIGN_LEAD'; leadId: string; managerId: string }
  | { type: 'UNASSIGN_LEAD'; leadId: string }
  | { type: 'UPDATE_LEAD_STAGE'; leadId: string; stageId: string; authorId?: string; authorName?: string; fromStageName?: string; toStageName?: string }
  | { type: 'SET_DISTRIBUTION_RULE'; rule: DistributionRule }
  | { type: 'SET_MANUAL_DISTRIBUTOR'; managerId: string | null }
  | { type: 'ADD_LEAD_MANAGER'; manager: LeadManager }
  | { type: 'REMOVE_LEAD_MANAGER'; managerId: string }
  | { type: 'UPDATE_LEAD_MANAGER'; managerId: string; patch: Partial<LeadManager> }
  | { type: 'ADD_LEAD_PARTNER'; partner: LeadPartnerByEmail }
  | { type: 'REMOVE_LEAD_PARTNER'; partnerId: string }
  | { type: 'UPDATE_LEAD_PARTNER'; partnerId: string; patch: Partial<LeadPartnerByEmail> }
  | { type: 'ADD_LEAD_EVENT'; leadId: string; event: LeadEvent }
  | { type: 'ADD_BUYER_REGISTRATION'; leadId: string; registration: BuyerRegistration }
  | { type: 'BULK_REASSIGN_LEADS'; fromManagerId: string; toManagerId: string }
  | { type: 'UPDATE_LEAD_MANAGER_SUBSTITUTE'; managerId: string; patch: { isUnavailable?: boolean; substituteId?: string | null } }
  | { type: 'DELETE_LEAD_EVENT'; leadId: string; eventId: string }
  | { type: 'EDIT_LEAD_EVENT'; leadId: string; eventId: string; patch: { taskName?: string; deadline?: string; eisenhowerUrgent?: boolean; eisenhowerImportant?: boolean } }

function leadsReducer(state: LeadsState, action: LeadsAction): LeadsState {
  switch (action.type) {
    case 'ADD_LEAD': {
      const lead = action.lead
      let managerId: string | null = lead.managerId ?? null
      const rule = state.distributionRule.type
      const noManualDistributor = state.manualDistributorId == null
      if (noManualDistributor && rule === 'round_robin') managerId = getNextManagerIdRoundRobin(state.leadPool, state.leadManagers, lead.source)
      else if (noManualDistributor && rule === 'by_load') managerId = getNextManagerIdByLoad(state.leadPool, state.leadManagers, lead.source)
      return { ...state, leadPool: [{ ...lead, managerId }, ...state.leadPool] }
    }
    case 'ASSIGN_LEAD':
      return { ...state, leadPool: state.leadPool.map((l) => l.id === action.leadId ? { ...l, managerId: action.managerId } : l) }
    case 'UNASSIGN_LEAD':
      return { ...state, leadPool: state.leadPool.map((l) => l.id === action.leadId ? { ...l, managerId: null } : l) }
    case 'UPDATE_LEAD_STAGE': {
      const now = new Date().toISOString()
      const prevLead = state.leadPool.find((l) => l.id === action.leadId)
      const stageEvent: LeadEvent = {
        id: `evt-${Date.now()}`, type: 'stage_change', timestamp: now,
        authorId: action.authorId ?? 'system', authorName: action.authorName ?? 'Система',
        payload: { fromStage: prevLead?.stageId, fromStageName: action.fromStageName, toStage: action.stageId, toStageName: action.toStageName },
      }
      const prevHistory = state.leadHistory[action.leadId] ?? []
      return {
        ...state,
        leadPool: state.leadPool.map((l) => l.id === action.leadId ? { ...l, stageId: action.stageId, updatedAt: now } : l),
        leadHistory: { ...state.leadHistory, [action.leadId]: [...prevHistory, stageEvent] },
      }
    }
    case 'SET_DISTRIBUTION_RULE': return { ...state, distributionRule: action.rule }
    case 'SET_MANUAL_DISTRIBUTOR': return { ...state, manualDistributorId: action.managerId }
    case 'ADD_LEAD_MANAGER': return { ...state, leadManagers: [...state.leadManagers, action.manager] }
    case 'REMOVE_LEAD_MANAGER':
      return { ...state, leadManagers: state.leadManagers.filter((m) => m.id !== action.managerId), manualDistributorId: state.manualDistributorId === action.managerId ? null : state.manualDistributorId }
    case 'UPDATE_LEAD_MANAGER':
      return { ...state, leadManagers: state.leadManagers.map((m) => m.id === action.managerId ? { ...m, ...action.patch } : m) }
    case 'ADD_LEAD_PARTNER': return { ...state, leadPartners: [...state.leadPartners, action.partner] }
    case 'REMOVE_LEAD_PARTNER': return { ...state, leadPartners: state.leadPartners.filter((p) => p.id !== action.partnerId) }
    case 'UPDATE_LEAD_PARTNER':
      return { ...state, leadPartners: state.leadPartners.map((p) => p.id === action.partnerId ? { ...p, ...action.patch } : p) }
    case 'ADD_LEAD_EVENT': {
      const prev = state.leadHistory[action.leadId] ?? []
      return { ...state, leadHistory: { ...state.leadHistory, [action.leadId]: [...prev, action.event] } }
    }
    case 'DELETE_LEAD_EVENT': {
      const prev = state.leadHistory[action.leadId] ?? []
      return { ...state, leadHistory: { ...state.leadHistory, [action.leadId]: prev.filter((evt) => evt.id !== action.eventId) } }
    }
    case 'EDIT_LEAD_EVENT': {
      const prev = state.leadHistory[action.leadId] ?? []
      return { ...state, leadHistory: { ...state.leadHistory, [action.leadId]: prev.map((evt) => evt.id === action.eventId ? { ...evt, payload: { ...evt.payload, ...action.patch } as LeadEvent['payload'] } : evt) } }
    }
    case 'ADD_BUYER_REGISTRATION': {
      const prev = state.leadRegistrations[action.leadId] ?? []
      return { ...state, leadRegistrations: { ...state.leadRegistrations, [action.leadId]: [...prev, action.registration] } }
    }
    case 'BULK_REASSIGN_LEADS':
      return { ...state, leadPool: state.leadPool.map((l) => l.managerId === action.fromManagerId ? { ...l, managerId: action.toManagerId } : l) }
    case 'UPDATE_LEAD_MANAGER_SUBSTITUTE':
      return { ...state, leadManagers: state.leadManagers.map((m) => m.id === action.managerId ? { ...m, ...action.patch } : m) }
    default: return state
  }
}

const initialState: LeadsState = {
  leadPool: INITIAL_LEAD_POOL,
  distributionRule: DEFAULT_DISTRIBUTION_RULE,
  manualDistributorId: DEFAULT_MANUAL_DISTRIBUTOR_ID,
  leadManagers: INITIAL_LEAD_MANAGERS,
  leadPartners: INITIAL_LEAD_PARTNERS,
  leadHistory: INITIAL_LEAD_HISTORY,
  leadRegistrations: {},
}

type LeadsContextValue = {
  state: LeadsState
  dispatch: React.Dispatch<LeadsAction>
  leadManagers: LeadManager[]
  leadsBySource: (source: LeadSource) => Lead[]
  isAutoDistribution: boolean
  getLeadWithHistory: (leadId: string) => LeadWithHistory | null
}

const LeadsContext = createContext<LeadsContextValue | null>(null)

export function LeadsProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(leadsReducer, initialState)
  const leadsBySource = (source: LeadSource) => state.leadPool.filter((l) => l.source === source)
  const isAutoDistribution = state.distributionRule.type !== 'manual' && state.manualDistributorId == null
  const getLeadWithHistory = (leadId: string): LeadWithHistory | null => {
    const lead = state.leadPool.find((l) => l.id === leadId)
    if (!lead) return null
    return { ...lead, history: state.leadHistory[leadId] ?? [], registrations: state.leadRegistrations[leadId] ?? [] }
  }
  return (
    <LeadsContext.Provider value={{ state, dispatch, leadManagers: state.leadManagers, leadsBySource, isAutoDistribution, getLeadWithHistory }}>
      {children}
    </LeadsContext.Provider>
  )
}

export function useLeads() {
  const ctx = useContext(LeadsContext)
  if (!ctx) throw new Error('useLeads must be used within LeadsProvider')
  return ctx
}
```

### Файл 4: `components/leads/LeadsPokerPage.tsx`

```tsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useRolePermissions } from '@/hooks/useRolePermissions'
import { LeadsCardTableView } from './LeadsCardTableView'
import { ShieldX } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function LeadsPokerPage() {
  const navigate = useNavigate()
  const { isMarketer } = useRolePermissions()
  const [selectedManagerId, setSelectedManagerId] = useState<string>('_all')

  if (isMarketer) {
    return (
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center bg-[var(--app-bg)] px-4 py-8">
        <div className="flex max-w-sm flex-col items-center gap-5 rounded-2xl border border-[color:var(--hub-card-border-hover)] bg-[rgba(18,45,36,0.95)] px-10 py-12 text-center shadow-lg">
          <div className="flex size-14 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--gold)_20%,transparent)] text-[color:var(--gold-light)]">
            <ShieldX className="size-7" />
          </div>
          <div className="space-y-1">
            <h2 className="text-xl font-normal text-[color:var(--app-text)]">Нет доступа</h2>
            <p className="text-sm text-[#e8dcc4]">У вас нет прав для просмотра рабочего стола лидов.</p>
          </div>
          <Button onClick={() => navigate('/dashboard')} className="rounded-full px-6 bg-[var(--gold)]/25 text-[color:var(--app-text)] hover:bg-[var(--gold)]/35">
            На главный экран
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden bg-transparent">
      <LeadsCardTableView
        variant="page"
        selectedManagerId={selectedManagerId}
        onSelectedManagerIdChange={setSelectedManagerId}
        onBack={() => navigate('/dashboard/crm')}
      />
    </div>
  )
}
```

---

> **Примечание:** Файлы `LeadsCardTableView.tsx` (1405 строк), `LeadsSecretDistributionDialog.tsx` (1472 строки), `LeadHistoryTimeline.tsx` (660 строк), `LeadDetailPanel.tsx` (387 строк), `BuyerRegistrationForm.tsx` (163 строки), `CreateLeadModal.tsx` (173 строки) и `leads-secret-table.css` (3339 строк) слишком велики для включения в один документ. Их нужно скопировать напрямую из исходного проекта:
>
> - `src/components/leads/LeadsCardTableView.tsx`
> - `src/components/leads/LeadsSecretDistributionDialog.tsx`
> - `src/components/leads/LeadHistoryTimeline.tsx`
> - `src/components/leads/LeadDetailPanel.tsx`
> - `src/components/leads/BuyerRegistrationForm.tsx`
> - `src/components/leads/CreateLeadModal.tsx`
> - `src/components/leads/leads-secret-table.css`
> - `src/components/leads/LeadsPokerTable.tsx`
> - `src/components/leads/LeadAnalyticsTab.tsx`
> - `src/components/leads/LeadCloudTab.tsx`
> - `src/components/leads/LeadSourcesTab.tsx`
> - `src/components/leads/LeadPartnersTab.tsx`
> - `src/components/leads/LeadSettingsTab.tsx`
> - `src/components/leads/LeadSourcesPage.tsx`
> - `src/components/leads/LeadsGeneralReportPage.tsx`
> - `src/components/leads/LeadsMarketingReportPage.tsx`
> - `src/components/leads/LeadsCardTableDialog.tsx`
> - `src/components/leads/SlaTimer.tsx`
> - `src/components/leads/leadAnalyticsShared.ts`
