import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Users } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Lead } from '@/types/leads'
import { LEAD_STATUS_LABELS, LEAD_STATUS_COLORS } from '@/types/leads'

type ClientTab =
  | 'all'
  | 'active'
  | 'in_progress'
  | 'no_contact'
  | 'with_deals'
  | 'lost'
  | 'best'

const TABS: { id: ClientTab; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'active', label: 'Активные' },
  { id: 'in_progress', label: 'В работе' },
  { id: 'no_contact', label: 'Без контакта' },
  { id: 'with_deals', label: 'Со сделками' },
  { id: 'lost', label: 'Потерянные' },
  { id: 'best', label: 'Лучшие' },
]

function filterLeads(tab: ClientTab, list: Lead[]): Lead[] {
  switch (tab) {
    case 'all':
      return list
    case 'active':
      return list.filter((l) => l.status !== 'lost' && l.status !== 'postponed')
    case 'in_progress':
      return list.filter((l) => l.status === 'in_progress' || (l.stageId != null && l.stageId !== 'new'))
    case 'no_contact':
      return list.filter((l) => l.status === 'no_answer')
    case 'with_deals':
      return list.filter((l) => (l.commissionUsd != null && l.commissionUsd > 0) || l.hasTask)
    case 'lost':
      return list.filter((l) => l.status === 'lost')
    case 'best':
      return [...list]
        .sort((a, b) => (b.commissionUsd ?? 0) - (a.commissionUsd ?? 0))
        .slice(0, 12)
    default:
      return list
  }
}

function TabMini({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'relative shrink-0 rounded-lg px-2.5 py-1.5 text-[12px] font-normal tracking-tight transition-colors sm:text-[13px]',
        active
          ? 'bg-[color-mix(in_srgb,var(--gold)_24%,transparent)] text-[color:var(--workspace-text)]'
          : 'text-[color:var(--workspace-text-muted)] hover:bg-[rgba(255,255,255,0.05)] hover:text-[color:var(--workspace-text)]',
      )}
    >
      {children}
    </button>
  )
}

export function ManagerDeskClientsStrip({ leads, className }: { leads: Lead[]; className?: string }) {
  const [tab, setTab] = useState<ClientTab>('all')
  const rows = useMemo(() => filterLeads(tab, leads).slice(0, 14), [tab, leads])

  return (
    <div
      className={cn(
        'flex max-h-[min(40vh,22rem)] min-h-0 min-w-0 flex-col overflow-hidden rounded-xl',
        'bg-[var(--workspace-card-bg)] backdrop-blur-xl',
        'shadow-[inset_0_0_0_1px_var(--workspace-card-ring)]',
        'transition-[background,box-shadow] duration-200',
        'hover:bg-[var(--workspace-card-hover)] hover:shadow-[inset_0_0_0_1px_var(--workspace-card-ring-hover)]',
        className,
      )}
      style={{ borderTop: '2px solid rgba(129,140,248,0.55)' }}
    >
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[color:var(--workspace-row-border)] px-3 py-2.5 sm:px-4 sm:py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <div
            className="flex size-8 shrink-0 items-center justify-center rounded-lg sm:size-9"
            style={{ background: 'color-mix(in srgb, #a78bfa 12%, transparent)', color: '#a78bfa' }}
          >
            <Users className="size-5" strokeWidth={2} />
          </div>
          <h3 className="min-w-0 flex-1 text-[14px] font-normal leading-snug tracking-tight text-[color:var(--workspace-widget-title)] sm:text-[15px]">
            Клиенты
          </h3>
        </div>
        <Link
          to="/dashboard/leads/poker"
          className="shrink-0 text-[12px] font-normal uppercase tracking-wide text-[color:var(--theme-accent-link-dim)] hover:text-[color:var(--theme-accent-link)]"
        >
          Вся база →
        </Link>
      </div>
      <div className="flex shrink-0 gap-0.5 overflow-x-auto border-b border-[color:var(--workspace-row-border)] px-2 py-1.5 sm:px-3">
        {TABS.map((t) => (
          <TabMini key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </TabMini>
        ))}
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-2 py-2 sm:px-3">
        {rows.length === 0 ? (
          <p className="py-4 text-center text-[13px] text-[color:var(--workspace-text-muted)]">В этой выборке пока пусто</p>
        ) : (
          <ul className="space-y-1">
            {rows.map((l) => {
              const st = l.status
              const color = st ? LEAD_STATUS_COLORS[st] : 'var(--workspace-text-muted)'
              const label = st ? LEAD_STATUS_LABELS[st] : (l.stageId ?? '—')
              return (
                <li
                  key={l.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-[color:var(--workspace-row-border)] bg-[var(--workspace-row-bg)] px-2.5 py-1.5"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] text-[color:var(--workspace-text)]">{l.name ?? l.id}</p>
                    <p className="text-[11px] text-[color:var(--workspace-text-muted)]">
                      {l.commissionUsd != null ? `≈ $${(l.commissionUsd / 1000).toFixed(0)}k · ` : ''}
                      обновл. {l.updatedAt?.slice(0, 10) ?? '—'}
                    </p>
                  </div>
                  <span
                    className="shrink-0 rounded px-1.5 py-px text-[10px] font-normal uppercase"
                    style={{ color, border: `1px solid ${color}55` }}
                  >
                    {label}
                  </span>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}
