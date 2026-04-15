import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { GitBranch } from 'lucide-react'
import { DeskShell, DeskHeader, DeskTab, DeskHero, DeskMiniStats, MiniBar, DESK_HEADER_LINK_CLASS } from '../desk-shared'
import { LEAD_STAGES, LEAD_STAGE_COLUMN } from '@/data/leads-mock'
import type { Lead } from '@/types/leads'
import type { Deal } from '@/types/deals'
import type { WidgetSlot } from '@/config/widgets-config'

const FUNNEL_STAGES = LEAD_STAGES.filter((s) => LEAD_STAGE_COLUMN[s.id] === 'in_progress').slice(0, 8)
const DEAL_STAGE_LABELS: Record<string, string> = {
  showing: 'Показ',
  deposit: 'Задаток',
  deal:    'Договор',
}

export function WidgetFunnel({
  leads,
  deals,
  slot,
}: {
  leads: Lead[]
  deals: Deal[]
  slot: WidgetSlot
}) {
  const [tab, setTab] = useState<'leads' | 'deals'>('leads')

  const leadsByStage = useMemo(() => {
    const map: Record<string, number> = {}
    for (const l of leads) map[l.stageId] = (map[l.stageId] ?? 0) + 1
    return map
  }, [leads])

  const maxCount = Math.max(1, ...FUNNEL_STAGES.map((s) => leadsByStage[s.id] ?? 0))

  const dealsByStage = useMemo(() => {
    const map: Record<string, Deal[]> = { showing: [], deposit: [], deal: [] }
    for (const d of deals) map[d.stage] = [...(map[d.stage] ?? []), d]
    return map
  }, [deals])

  const isSmall = slot === 'small'
  const isMed = slot === 'med'

  if (isMed) {
    const inProg = leads.filter((l) => LEAD_STAGE_COLUMN[l.stageId] === 'in_progress').length
    const success = leads.filter((l) => LEAD_STAGE_COLUMN[l.stageId] === 'success').length
    return (
      <DeskShell accent="#a78bfa" className="flex flex-col">
        <DeskHeader
          icon={<GitBranch className="size-4" strokeWidth={2} />}
          title="Воронка продаж"
          accentColor="#a78bfa"
          layout="compact"
          right={<Link to="/dashboard/leads/poker" className={DESK_HEADER_LINK_CLASS}>CRM →</Link>}
        />
        <div className="grid shrink-0 grid-cols-2 gap-1.5 p-2.5 pb-1.5">
          <div className="rounded-md border border-[color:var(--workspace-row-border)] bg-[var(--workspace-row-bg)] px-2 py-1.5">
            <p className="text-[10px] uppercase tracking-wide text-[color:var(--workspace-text-dim)]">В работе</p>
            <p className="text-[18px] leading-none" style={{ color: '#60a5fa' }}>{inProg}</p>
          </div>
          <div className="rounded-md border border-[color:var(--workspace-row-border)] bg-[var(--workspace-row-bg)] px-2 py-1.5">
            <p className="text-[10px] uppercase tracking-wide text-[color:var(--workspace-text-dim)]">Успешных</p>
            <p className="text-[18px] leading-none" style={{ color: '#4ade80' }}>{success}</p>
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-2.5 py-1.5">
          <ul className="space-y-1">
            {FUNNEL_STAGES.slice(0, 5).map((stage) => {
              const count = leadsByStage[stage.id] ?? 0
              const pct = Math.round((count / maxCount) * 100)
              return (
                <li key={stage.id} className="grid grid-cols-[1fr_auto] items-center gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-[12px] text-[color:var(--workspace-text)]">{stage.name}</p>
                    <MiniBar pct={pct} color="#a78bfa" />
                  </div>
                  <span className="shrink-0 text-[12px] tabular-nums text-[color:var(--workspace-text-muted)]">{count}</span>
                </li>
              )
            })}
          </ul>
          <p className="mt-2 text-[10px] text-[color:var(--workspace-text-dim)]">
            Всего: {leads.length} · конверсия: {leads.length > 0 ? Math.round((success / leads.length) * 100) : 0}%
          </p>
        </div>
      </DeskShell>
    )
  }

  if (isSmall) {
    const inProg = leads.filter((l) => LEAD_STAGE_COLUMN[l.stageId] === 'in_progress').length
    const success = leads.filter((l) => LEAD_STAGE_COLUMN[l.stageId] === 'success').length
    const rejected = leads.filter((l) => LEAD_STAGE_COLUMN[l.stageId] === 'rejection').length
    return (
      <DeskShell accent="#a78bfa" className="flex flex-col">
        <DeskHeader
          icon={<GitBranch className="size-4" strokeWidth={2} />}
          title="Воронка"
          accentColor="#a78bfa"
          layout="compact"
          right={<Link to="/dashboard/leads/poker" className={DESK_HEADER_LINK_CLASS}>CRM →</Link>}
        />
        <DeskHero
          label="Лидов в работе"
          value={String(inProg)}
          color="#a78bfa"
          pct={leads.length > 0 ? (inProg / leads.length) * 100 : 0}
        />
        <DeskMiniStats
          items={[
            { label: 'Новые', value: String(leadsByStage['new'] ?? 0), color: '#22d3ee' },
            { label: 'Успешных', value: String(success), color: '#4ade80' },
            { label: 'Отказов', value: String(rejected), color: '#f87171' },
          ]}
        />
      </DeskShell>
    )
  }

  return (
    <DeskShell accent="#a78bfa" className="flex flex-col">
      <DeskHeader
        icon={<GitBranch className="size-5" strokeWidth={2} />}
        title="Воронка продаж"
        accentColor="#a78bfa"
        right={<Link to="/dashboard/leads/poker" className={DESK_HEADER_LINK_CLASS}>CRM →</Link>}
      />
      {!isSmall && (
        <div className="flex shrink-0 gap-1 border-b border-[color:var(--workspace-row-border)] px-2.5 py-1.5">
          <DeskTab variant="main" active={tab === 'leads'} onClick={() => setTab('leads')}>Лиды</DeskTab>
          <DeskTab variant="main" active={tab === 'deals'} onClick={() => setTab('deals')}>Сделки</DeskTab>
        </div>
      )}
      <div className="min-h-0 flex-1 overflow-y-auto px-2.5 py-2">
        {tab === 'leads' ? (
          <ul className="space-y-1">
            {FUNNEL_STAGES.map((stage) => {
              const count = leadsByStage[stage.id] ?? 0
              const pct = Math.round((count / maxCount) * 100)
              return (
                <li key={stage.id} className="grid grid-cols-[1fr_auto] items-center gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-[12px] text-[color:var(--workspace-text)]">{stage.name}</p>
                    <MiniBar pct={pct} color="#a78bfa" />
                  </div>
                  <span className="shrink-0 text-[12px] tabular-nums text-[color:var(--workspace-text-muted)]">{count}</span>
                </li>
              )
            })}
            {isMed || slot === 'big' ? (
              <li className="pt-1 text-[10px] text-[color:var(--workspace-text-dim)]">
                Всего лидов: {leads.length} · конверсия в успех: {leads.length > 0 ? Math.round((leads.filter((l) => LEAD_STAGE_COLUMN[l.stageId] === 'success').length / leads.length) * 100) : 0}%
              </li>
            ) : null}
          </ul>
        ) : (
          <ul className="space-y-1.5">
            {Object.entries(DEAL_STAGE_LABELS).map(([stageKey, stageLabel]) => {
              const items = dealsByStage[stageKey] ?? []
              return (
                <li key={stageKey}>
                  <p className="mb-1 text-[11px] uppercase tracking-wide text-[color:var(--workspace-text-dim)]">
                    {stageLabel} · {items.length}
                  </p>
                  {items.slice(0, 3).map((d) => (
                    <Link
                      key={d.id}
                      to="/dashboard/deals"
                      className="mb-0.5 flex items-center justify-between gap-2 rounded-md border border-[color:var(--workspace-row-border)] bg-[var(--workspace-row-bg)] px-2 py-1.5 hover:border-[color:color-mix(in_srgb,var(--gold)_40%,transparent)]"
                    >
                      <p className="truncate text-[12px] text-[color:var(--workspace-text)]">{d.clientName}</p>
                      <span className="shrink-0 text-[11px] text-[color:var(--workspace-text-muted)]">
                        {(d.commission / 1000).toFixed(0)}k
                      </span>
                    </Link>
                  ))}
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </DeskShell>
  )
}
