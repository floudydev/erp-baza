import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Handshake } from 'lucide-react'
import { DeskShell, DeskHeader, DeskTab, DeskKpi, DeskHero, DeskMiniStats, DESK_HEADER_LINK_CLASS } from '../desk-shared'
import type { Deal } from '@/types/deals'
import type { WidgetSlot } from '@/config/widgets-config'
import { cn } from '@/lib/utils'

const STAGE_LABELS: Record<string, string> = {
  showing: 'Показ',
  deposit: 'Задаток',
  deal:    'Договор',
}

const STAGE_COLORS: Record<string, string> = {
  showing: '#60a5fa',
  deposit: '#fbbf24',
  deal:    '#4ade80',
}

type DealTab = 'active' | 'risk' | 'all'

export function WidgetDeals({ deals, slot }: { deals: Deal[]; slot: WidgetSlot }) {
  const [tab, setTab] = useState<DealTab>('active')

  const active = useMemo(() => deals.filter((d) => d.stage === 'showing' || d.stage === 'deposit'), [deals])
  const risky  = useMemo(() => deals.filter((d) => d.checklist.some((c) => c.required && !c.done)), [deals])

  const totalCommission = useMemo(() => deals.reduce((s, d) => s + d.commission, 0), [deals])
  const activeCommission = useMemo(() => active.reduce((s, d) => s + d.commission, 0), [active])

  const displayed = tab === 'active' ? active : tab === 'risk' ? risky : deals

  if (slot === 'small') {
    return (
      <DeskShell accent="#fbbf24" className="flex flex-col">
        <DeskHeader
          icon={<Handshake className="size-4" strokeWidth={2} />}
          title="Сделки"
          accentColor="#fbbf24"
          layout="compact"
          right={<Link to="/dashboard/deals" className={DESK_HEADER_LINK_CLASS}>Канбан →</Link>}
        />
        <DeskHero
          label="Активных сделок"
          value={String(active.length)}
          color="#fbbf24"
          pct={deals.length > 0 ? (active.length / deals.length) * 100 : 0}
        />
        <DeskMiniStats
          items={[
            { label: 'В риске', value: String(risky.length), color: '#f87171' },
            { label: 'Всего', value: String(deals.length), color: '#94a3b8' },
            { label: 'Комиссия', value: `$${(totalCommission / 1000).toFixed(0)}k`, color: '#4ade80' },
          ]}
        />
      </DeskShell>
    )
  }

  if (slot === 'med') {
    return (
      <DeskShell accent="#fbbf24" className="flex flex-col">
        <DeskHeader
          icon={<Handshake className="size-4" strokeWidth={2} />}
          title="Сделки"
          accentColor="#fbbf24"
          layout="compact"
          right={<Link to="/dashboard/deals" className={DESK_HEADER_LINK_CLASS}>Канбан →</Link>}
        />
        <div className="grid shrink-0 grid-cols-2 gap-1.5 p-2.5 pb-1.5">
          <DeskKpi label="Активных" value={String(active.length)} color="#fbbf24" pct={deals.length > 0 ? (active.length / deals.length) * 100 : 0} />
          <DeskKpi label="Комиссия (ожид.)" value={`$${(activeCommission / 1000).toFixed(0)}k`} color="#4ade80" />
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-2.5 py-1.5">
          {active.length === 0 ? (
            <p className="py-3 text-center text-[13px] text-[color:var(--workspace-text-muted)]">Нет активных сделок</p>
          ) : (
            <ul className="space-y-1">
              {active.slice(0, 5).map((d) => {
                const color = STAGE_COLORS[d.stage] ?? '#94a3b8'
                const hasRisk = d.checklist.some((c) => c.required && !c.done)
                return (
                  <li key={d.id} className={cn(
                    'flex items-center gap-2 rounded-lg border px-2.5 py-1.5',
                    hasRisk ? 'border-red-500/25 bg-red-500/[0.05]' : 'border-[color:var(--workspace-row-border)] bg-[var(--workspace-row-bg)]',
                  )}>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12px] text-[color:var(--workspace-text)]">{d.clientName}</p>
                      <p className="truncate text-[10px] text-[color:var(--workspace-text-muted)]">{d.propertyAddress}</p>
                    </div>
                    <span className="shrink-0 rounded px-1.5 py-px text-[10px] uppercase" style={{ color, border: `1px solid ${color}55` }}>
                      {STAGE_LABELS[d.stage] ?? d.stage}
                    </span>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </DeskShell>
    )
  }

  return (
    <DeskShell accent="#fbbf24" className="flex flex-col">
      <DeskHeader
        icon={<Handshake className="size-5" strokeWidth={2} />}
        title="Сделки"
        accentColor="#fbbf24"
        right={<Link to="/dashboard/deals" className={DESK_HEADER_LINK_CLASS}>Канбан →</Link>}
      />
      <div className="flex shrink-0 gap-1 border-b border-[color:var(--workspace-row-border)] px-2.5 py-1.5">
        <DeskTab variant="main" active={tab === 'active'} onClick={() => setTab('active')}>Активные</DeskTab>
        <DeskTab variant="main" active={tab === 'risk'} onClick={() => setTab('risk')}>В риске</DeskTab>
        <DeskTab variant="main" active={tab === 'all'} onClick={() => setTab('all')}>Все</DeskTab>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-2.5 py-2">
        <div className="mb-2 grid grid-cols-2 gap-1.5">
          <DeskKpi label="Активных" value={String(active.length)} color="#fbbf24" pct={deals.length > 0 ? (active.length / deals.length) * 100 : 0} />
          <DeskKpi label="Комиссия (ожид.)" value={`$${(activeCommission / 1000).toFixed(0)}k`} color="#4ade80" />
        </div>
        {displayed.length === 0 ? (
          <p className="py-4 text-center text-[13px] text-[color:var(--workspace-text-muted)]">Нет сделок в этой категории</p>
        ) : (
          <ul className="space-y-1">
            {displayed.map((d) => {
              const color = STAGE_COLORS[d.stage] ?? '#94a3b8'
              const hasRisk = d.checklist.some((c) => c.required && !c.done)
              return (
                <li key={d.id} className={cn(
                  'flex items-center gap-2 rounded-lg border px-2.5 py-1.5',
                  hasRisk ? 'border-red-500/25 bg-red-500/[0.05]' : 'border-[color:var(--workspace-row-border)] bg-[var(--workspace-row-bg)]',
                )}>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12px] text-[color:var(--workspace-text)]">{d.clientName}</p>
                    <p className="truncate text-[10px] text-[color:var(--workspace-text-muted)]">{d.propertyAddress}</p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-0.5">
                    <span className="rounded px-1.5 py-px text-[10px] uppercase" style={{ color, border: `1px solid ${color}55` }}>
                      {STAGE_LABELS[d.stage] ?? d.stage}
                    </span>
                    <span className="text-[10px] tabular-nums text-[color:var(--workspace-text-muted)]">
                      ${(d.commission / 1000).toFixed(0)}k
                    </span>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </DeskShell>
  )
}
