/**
 * Экран 2 дашборда — ролевые виджеты.
 * Сетка: 4 колонки × 2 строки (1920 FHD-оптимизированная).
 * Слоты: big (col 1, row 1–2) · med (col 2, row 1 или 2) · small (cols 3–4, 2×2).
 */
import { ROLE_SCREEN2, WIDGET_META, type WidgetId, type WidgetSlot } from '@/config/widgets-config'
import type { UserRole } from '@/types/auth'
import type { Lead } from '@/types/leads'
import type { Deal } from '@/types/deals'
import type { HomeProgressMetrics } from '@/data/home-workspace-mock'
import { cn } from '@/lib/utils'

import { WidgetFunnel }        from './widgets/WidgetFunnel'
import { WidgetOpportunities } from './widgets/WidgetOpportunities'
import { WidgetNextActions }   from './widgets/WidgetNextActions'
import { WidgetClients }       from './widgets/WidgetClients'
import { WidgetProspectLeads } from './widgets/WidgetProspectLeads'
import { WidgetProblemLeads }  from './widgets/WidgetProblemLeads'
import { WidgetDeals }         from './widgets/WidgetDeals'
import { WidgetPlan }          from './widgets/WidgetPlan'
import { WidgetIncome }        from './widgets/WidgetIncome'
import { WidgetTeam }          from './widgets/WidgetTeam'
import { WidgetMarketing }     from './widgets/WidgetMarketing'
import { WidgetObjects }       from './widgets/WidgetObjects'
import { WidgetObjectQuality } from './widgets/WidgetObjectQuality'
import { WidgetDocuments }     from './widgets/WidgetDocuments'
import { DeskShell, DeskHeader } from './desk-shared'
import { Construction } from 'lucide-react'

interface ScreenTwoProps {
  role: UserRole
  leads: Lead[]
  allLeads: Lead[]
  deals: Deal[]
  progress: HomeProgressMetrics
  currentUserId: string | null
}

/**
 * Раскладка для ролей с 7 виджетами (MVP + некоторые non-MVP):
 *   - 4 колонки × 2 строки
 *   - big:   col 1, row 1–2
 *   - med:   col 2, row 1 или 2 (первый medium → верх, второй → низ)
 *   - small: cols 3–4, 2×2 (4 ячейки)
 */
function FullGrid({ items, ...props }: {
  items: { widgetId: WidgetId; slot: WidgetSlot }[]
  leads: Lead[]
  deals: Deal[]
  progress: HomeProgressMetrics
  currentUserId: string | null
}) {
  const big    = items.filter((w) => w.slot === 'big')
  const meds   = items.filter((w) => w.slot === 'med')
  const smalls = items.filter((w) => w.slot === 'small')

  return (
    <div className="grid h-full min-h-0 grid-cols-[1.55fr_1.1fr_1fr_1fr] grid-rows-2 gap-2 lg:gap-2.5">
      {/* BIG — col 1, row 1-2 */}
      {big[0] && (
        <div className="row-span-2 min-h-0">
          <WidgetRenderer widgetId={big[0].widgetId} slot="big" {...props} className="h-full" />
        </div>
      )}
      {/* MED 1 — col 2, row 1 */}
      {meds[0] && (
        <div className="min-h-0">
          <WidgetRenderer widgetId={meds[0].widgetId} slot="med" {...props} className="h-full" />
        </div>
      )}
      {/* SMALL 1 — col 3, row 1 */}
      {smalls[0] && (
        <div className="min-h-0">
          <WidgetRenderer widgetId={smalls[0].widgetId} slot="small" {...props} className="h-full" />
        </div>
      )}
      {/* SMALL 2 — col 4, row 1 */}
      {smalls[1] && (
        <div className="min-h-0">
          <WidgetRenderer widgetId={smalls[1].widgetId} slot="small" {...props} className="h-full" />
        </div>
      )}
      {/* MED 2 — col 2, row 2 */}
      {meds[1] && (
        <div className="min-h-0">
          <WidgetRenderer widgetId={meds[1].widgetId} slot="med" {...props} className="h-full" />
        </div>
      )}
      {/* SMALL 3 — col 3, row 2 */}
      {smalls[2] && (
        <div className="min-h-0">
          <WidgetRenderer widgetId={smalls[2].widgetId} slot="small" {...props} className="h-full" />
        </div>
      )}
      {/* SMALL 4 — col 4, row 2 */}
      {smalls[3] && (
        <div className="min-h-0">
          <WidgetRenderer widgetId={smalls[3].widgetId} slot="small" {...props} className="h-full" />
        </div>
      )}
    </div>
  )
}

/**
 * Упрощённая раскладка для ролей с < 7 виджетов (не-МВП).
 * big × 1, остальные — равные ячейки.
 */
function SimpleGrid({ items, ...props }: {
  items: { widgetId: WidgetId; slot: WidgetSlot }[]
  leads: Lead[]
  deals: Deal[]
  progress: HomeProgressMetrics
  currentUserId: string | null
}) {
  const big  = items.filter((w) => w.slot === 'big')
  const rest = items.filter((w) => w.slot !== 'big')

  return (
    <div className="flex h-full min-h-0 gap-2 lg:gap-2.5">
      {big[0] && (
        <div className="min-h-0 w-[35%] shrink-0">
          <WidgetRenderer widgetId={big[0].widgetId} slot="big" {...props} className="h-full" />
        </div>
      )}
      <div className={cn('grid min-h-0 flex-1 grid-rows-2 gap-2 lg:gap-2.5', rest.length <= 2 ? 'grid-cols-1' : 'grid-cols-2')}>
        {rest.map((w) => (
          <div key={w.widgetId} className="min-h-0">
            <WidgetRenderer widgetId={w.widgetId} slot={w.slot} {...props} className="h-full" />
          </div>
        ))}
      </div>
    </div>
  )
}

// Нам нужен className forwarding для h-full — патчим рендерер
function WidgetRenderer({
  widgetId,
  slot,
  leads,
  deals,
  progress,
  currentUserId,
  className,
}: {
  widgetId: WidgetId
  slot: WidgetSlot
  leads: Lead[]
  deals: Deal[]
  progress: HomeProgressMetrics
  currentUserId: string | null
  className?: string
}) {
  // className "h-full" прокинем через обёртку, так как компоненты принимают className на root
  const inner = (() => {
    switch (widgetId) {
      case 'funnel':         return <WidgetFunnel leads={leads} deals={deals} slot={slot} />
      case 'opportunities':  return <WidgetOpportunities leads={leads} slot={slot} />
      case 'next_actions':   return <WidgetNextActions leads={leads} currentUserId={currentUserId} slot={slot} />
      case 'clients':        return <WidgetClients leads={leads} slot={slot} />
      case 'prospect_leads': return <WidgetProspectLeads leads={leads} slot={slot} />
      case 'problem_leads':  return <WidgetProblemLeads leads={leads} slot={slot} />
      case 'deals':          return <WidgetDeals deals={deals} slot={slot} />
      case 'plan_result':    return <WidgetPlan progress={progress} slot={slot} />
      case 'income':         return <WidgetIncome deals={deals} slot={slot} />
      case 'team':           return <WidgetTeam leads={leads} slot={slot} />
      case 'marketing':      return <WidgetMarketing leads={leads} slot={slot} />
      case 'objects':        return <WidgetObjects slot={slot} />
      case 'object_quality': return <WidgetObjectQuality slot={slot} />
      case 'documents':      return <WidgetDocuments slot={slot} />
      default: {
        const meta = WIDGET_META[widgetId as WidgetId]
        return (
          <DeskShell accent={meta?.accent ?? '#60a5fa'} className={cn('flex flex-col', className)}>
            <DeskHeader
              icon={<Construction className="size-5" strokeWidth={2} />}
              title={meta?.label ?? widgetId}
              accentColor={meta?.accent}
            />
            <div className="flex flex-1 items-center justify-center p-4 text-[13px] text-[color:var(--workspace-text-muted)]">
              Виджет в разработке
            </div>
          </DeskShell>
        )
      }
    }
  })()
  return <div className={cn('min-h-0 min-w-0 [&>*]:h-full', className)}>{inner}</div>
}

export function ScreenTwo({ role, leads, allLeads: _allLeads, deals, progress, currentUserId }: ScreenTwoProps) {
  const config = ROLE_SCREEN2[role]

  if (!config || config.length === 0) {
    return (
      <div className="flex h-full items-center justify-center text-[14px] text-[color:var(--workspace-text-muted)]">
        Экран 2 для роли «{role}» не настроен
      </div>
    )
  }

  const sharedProps = { leads, deals, progress, currentUserId }

  const isFullGrid = config.filter((w) => w.slot === 'big').length === 1 &&
    config.filter((w) => w.slot === 'med').length === 2 &&
    config.filter((w) => w.slot === 'small').length === 4

  if (isFullGrid) {
    return <FullGrid items={config} {...sharedProps} />
  }
  return <SimpleGrid items={config} {...sharedProps} />
}
