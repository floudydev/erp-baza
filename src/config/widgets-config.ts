import type { UserRole } from '@/types/auth'

export type WidgetId =
  | 'opportunities'
  | 'next_actions'
  | 'funnel'
  | 'clients'
  | 'prospect_leads'
  | 'problem_leads'
  | 'deals'
  | 'plan_result'
  | 'income'
  | 'team'
  | 'marketing'
  | 'objects'
  | 'object_quality'
  | 'partners'
  | 'newbuilds'
  | 'community'
  | 'documents'

export type WidgetSlot = 'big' | 'med' | 'small'

export interface WidgetSlotConfig {
  widgetId: WidgetId
  slot: WidgetSlot
}

export const WIDGET_META: Record<WidgetId, { label: string; accent: string }> = {
  opportunities:  { label: 'Возможности',               accent: '#f59e0b' },
  next_actions:   { label: 'Следующие действия',         accent: '#f87171' },
  funnel:         { label: 'Воронка продаж',             accent: '#a78bfa' },
  clients:        { label: 'Клиенты',                   accent: '#8b5cf6' },
  prospect_leads: { label: 'Перспективные лиды',        accent: '#34d399' },
  problem_leads:  { label: 'Проблемные лиды',           accent: '#fb7185' },
  deals:          { label: 'Сделки',                    accent: '#fbbf24' },
  plan_result:    { label: 'План и результат',           accent: '#fb923c' },
  income:         { label: 'Доход и финрезультат',      accent: '#4ade80' },
  team:           { label: 'Команда',                   accent: '#60a5fa' },
  marketing:      { label: 'Маркетинг',                 accent: '#c084fc' },
  objects:        { label: 'Объекты, спрос и активность', accent: '#38bdf8' },
  object_quality: { label: 'Качество объектов',         accent: '#fb7185' },
  partners:       { label: 'Партнёры и сеть',           accent: '#a3e635' },
  newbuilds:      { label: 'Первичный рынок',           accent: '#fdba74' },
  community:      { label: 'Сообщество',                accent: '#67e8f9' },
  documents:      { label: 'Документы',                 accent: '#94a3b8' },
}

/**
 * Для каждой роли — набор из 7 виджетов с назначенным слотом (big/med/small).
 * Слот определяет позицию в сетке экрана 2:
 *   big   → левая колонка, полная высота
 *   med   → центральная колонка, половина высоты (2 штуки, верх + низ)
 *   small → правые 2 колонки, четверть высоты (4 штуки в сетке 2×2)
 * Для ролей с < 7 виджетов (не-MVP) — меньше слотов, верстаются упрощённо.
 */
export const ROLE_SCREEN2: Partial<Record<UserRole, WidgetSlotConfig[]>> = {
  owner: [
    { widgetId: 'income',         slot: 'big'   },
    { widgetId: 'funnel',         slot: 'med'   },
    { widgetId: 'team',           slot: 'med'   },
    { widgetId: 'plan_result',    slot: 'small' },
    { widgetId: 'deals',          slot: 'small' },
    { widgetId: 'marketing',      slot: 'small' },
    { widgetId: 'problem_leads',  slot: 'small' },
  ],
  director: [
    { widgetId: 'funnel',         slot: 'big'   },
    { widgetId: 'team',           slot: 'med'   },
    { widgetId: 'objects',        slot: 'med'   },
    { widgetId: 'opportunities',  slot: 'small' },
    { widgetId: 'next_actions',   slot: 'small' },
    { widgetId: 'deals',          slot: 'small' },
    { widgetId: 'plan_result',    slot: 'small' },
  ],
  rop: [
    { widgetId: 'team',           slot: 'big'   },
    { widgetId: 'funnel',         slot: 'med'   },
    { widgetId: 'problem_leads',  slot: 'med'   },
    { widgetId: 'opportunities',  slot: 'small' },
    { widgetId: 'next_actions',   slot: 'small' },
    { widgetId: 'prospect_leads', slot: 'small' },
    { widgetId: 'deals',          slot: 'small' },
  ],
  manager: [
    { widgetId: 'clients',        slot: 'big'   },
    { widgetId: 'opportunities',  slot: 'med'   },
    { widgetId: 'next_actions',   slot: 'med'   },
    { widgetId: 'funnel',         slot: 'small' },
    { widgetId: 'prospect_leads', slot: 'small' },
    { widgetId: 'deals',          slot: 'small' },
    { widgetId: 'income',         slot: 'small' },
  ],
  marketer: [
    { widgetId: 'marketing',      slot: 'big'   },
    { widgetId: 'objects',        slot: 'med'   },
    { widgetId: 'prospect_leads', slot: 'med'   },
    { widgetId: 'problem_leads',  slot: 'small' },
    { widgetId: 'deals',          slot: 'small' },
    { widgetId: 'plan_result',    slot: 'small' },
    { widgetId: 'clients',        slot: 'small' },
  ],
  // Не-МВП роли — реализованы по ТЗ, меньше виджетов
  lawyer: [
    { widgetId: 'deals',          slot: 'big'   },
    { widgetId: 'clients',        slot: 'med'   },
    { widgetId: 'problem_leads',  slot: 'small' },
    { widgetId: 'documents',      slot: 'small' },
  ],
  finance: [
    { widgetId: 'income',         slot: 'big'   },
    { widgetId: 'plan_result',    slot: 'med'   },
    { widgetId: 'deals',          slot: 'small' },
    { widgetId: 'marketing',      slot: 'small' },
    { widgetId: 'team',           slot: 'small' },
  ],
  procurement_head: [
    { widgetId: 'objects',         slot: 'big'   },
    { widgetId: 'next_actions',    slot: 'med'   },
    { widgetId: 'problem_leads',   slot: 'med'   },
    { widgetId: 'opportunities',   slot: 'small' },
    { widgetId: 'deals',           slot: 'small' },
    { widgetId: 'object_quality',  slot: 'small' },
    { widgetId: 'documents',       slot: 'small' },
  ],
  hr: [
    { widgetId: 'team',            slot: 'big'   },
    { widgetId: 'plan_result',     slot: 'med'   },
    { widgetId: 'next_actions',    slot: 'small' },
    { widgetId: 'documents',       slot: 'small' },
  ],
  partner: [
    { widgetId: 'opportunities',   slot: 'big'   },
    { widgetId: 'deals',           slot: 'med'   },
    { widgetId: 'clients',         slot: 'small' },
    { widgetId: 'prospect_leads',  slot: 'small' },
  ],
}
