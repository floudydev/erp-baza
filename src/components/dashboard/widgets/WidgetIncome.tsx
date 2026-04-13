import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { BadgeDollarSign } from 'lucide-react'
import { DeskShell, DeskHeader, DeskKpi, DESK_HEADER_LINK_CLASS } from '../desk-shared'
import type { Deal } from '@/types/deals'
import type { WidgetSlot } from '@/config/widgets-config'

const INCOME_MOCK = {
  earnedCommission: 816000,
  expectedCommission: 1460000,
  bonuses: 45000,
  forecastMonthEnd: 2100000,
  target: 3000000,
}

export function WidgetIncome({ deals, slot }: { deals: Deal[]; slot: WidgetSlot }) {
  const closedDeals = useMemo(() => deals.filter((d) => d.stage === 'deal'), [deals])
  const activeDeals = useMemo(() => deals.filter((d) => d.stage !== 'deal'), [deals])
  const earned   = closedDeals.reduce((s, d) => s + d.commission, 0) || INCOME_MOCK.earnedCommission
  const expected = activeDeals.reduce((s, d) => s + d.commission, 0) || INCOME_MOCK.expectedCommission
  const target   = INCOME_MOCK.target
  const pctEarned = Math.round((earned / target) * 100)
  const pctExpected = Math.round(((earned + expected) / target) * 100)

  if (slot === 'small') {
    return (
      <DeskShell accent="#4ade80" className="flex flex-col">
        <DeskHeader
          icon={<BadgeDollarSign className="size-4" strokeWidth={2} />}
          title="Доход"
          accentColor="#4ade80"
          right={<Link to="/dashboard/finance" className={DESK_HEADER_LINK_CLASS}>Финансы →</Link>}
        />
        <div className="grid flex-1 grid-cols-2 gap-1.5 p-2.5">
          <DeskKpi label="Заработано" value={`$${(earned / 1000).toFixed(0)}k`} pct={pctEarned} color="#4ade80" />
          <DeskKpi label="Ожидается" value={`$${(expected / 1000).toFixed(0)}k`} color="#fbbf24" />
          <DeskKpi label="Бонусы" value={`$${(INCOME_MOCK.bonuses / 1000).toFixed(1)}k`} color="#a78bfa" />
          <DeskKpi label="Прогноз" value={`$${(INCOME_MOCK.forecastMonthEnd / 1000).toFixed(0)}k`} color="#60a5fa" />
        </div>
      </DeskShell>
    )
  }

  return (
    <DeskShell accent="#4ade80" className="flex flex-col">
      <DeskHeader
        icon={<BadgeDollarSign className="size-5" strokeWidth={2} />}
        title="Доход и финрезультат"
        accentColor="#4ade80"
        right={<Link to="/dashboard/finance" className={DESK_HEADER_LINK_CLASS}>Финансы →</Link>}
      />
      <div className="min-h-0 flex-1 overflow-y-auto px-2.5 py-2 space-y-2">
        <div className="rounded-md border border-[color:var(--workspace-row-border)] bg-[var(--workspace-row-bg)] px-3 py-2.5">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-wide text-[color:var(--workspace-text-dim)]">Заработано (закрытые)</p>
              <p className="text-[22px] font-normal leading-none text-[#4ade80]">${(earned / 1000).toFixed(0)}k</p>
              <p className="mt-0.5 text-[10px] text-[color:var(--workspace-text-muted)]">от цели ${(target / 1000).toFixed(0)}k</p>
            </div>
            <span className="text-[14px] font-normal text-[color:var(--workspace-text)]">{pctEarned}%</span>
          </div>
          <div className="mt-2">
            <div className="h-2 w-full overflow-hidden rounded-full bg-[rgba(255,255,255,0.06)]">
              <div className="h-full rounded-full bg-[#4ade80] transition-all" style={{ width: `${Math.min(100, pctEarned)}%` }} />
            </div>
            <div className="mt-0.5 h-1 w-full overflow-hidden rounded-full bg-[rgba(255,255,255,0.04)]">
              <div className="h-full rounded-full bg-[#fbbf24]/60 transition-all" style={{ width: `${Math.min(100, pctExpected)}%` }} />
            </div>
            <p className="mt-0.5 text-[9px] text-[color:var(--workspace-text-dim)]">Жёлтое — ожидаемая комиссия по активным сделкам</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          <DeskKpi label="Ожидается" value={`$${(expected / 1000).toFixed(0)}k`} color="#fbbf24" />
          <DeskKpi label="Бонусы" value={`$${(INCOME_MOCK.bonuses / 1000).toFixed(1)}k`} color="#a78bfa" />
          <DeskKpi label="Прогноз к концу месяца" value={`$${(INCOME_MOCK.forecastMonthEnd / 1000).toFixed(0)}k`} color="#60a5fa" />
        </div>
        {slot === 'big' && (
          <>
            <p className="text-[11px] uppercase tracking-wide text-[color:var(--workspace-text-dim)]">По закрытым сделкам</p>
            <ul className="space-y-1">
              {closedDeals.slice(0, 6).map((d) => (
                <li key={d.id} className="flex items-center justify-between gap-2 rounded-lg border border-[color:var(--workspace-row-border)] bg-[var(--workspace-row-bg)] px-2.5 py-1.5">
                  <div className="min-w-0">
                    <p className="truncate text-[12px] text-[color:var(--workspace-text)]">{d.clientName}</p>
                    <p className="truncate text-[10px] text-[color:var(--workspace-text-muted)]">{d.propertyAddress}</p>
                  </div>
                  <span className="shrink-0 text-[12px] tabular-nums text-[#4ade80]">${(d.commission / 1000).toFixed(0)}k</span>
                </li>
              ))}
              {closedDeals.length === 0 && (
                <li className="py-2 text-center text-[12px] text-[color:var(--workspace-text-muted)]">Закрытых сделок пока нет</li>
              )}
            </ul>
          </>
        )}
      </div>
    </DeskShell>
  )
}
