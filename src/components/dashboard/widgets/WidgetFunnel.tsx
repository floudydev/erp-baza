import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { GitBranch } from 'lucide-react'
import {
  DeskShell,
  DeskHeader,
  DeskTab,
  DeskHero,
  DeskMiniStats,
  MiniBar,
  DeskKpi,
  DESK_HEADER_LINK_CLASS,
} from '../desk-shared'
import { LEAD_STAGES, LEAD_STAGE_COLUMN } from '@/data/leads-mock'
import type { Lead } from '@/types/leads'
import type { Deal } from '@/types/deals'
import type { WidgetSlot } from '@/config/widgets-config'

/* ── данные стадий ── */
const ALL_IN_PROGRESS = LEAD_STAGES.filter((s) => LEAD_STAGE_COLUMN[s.id] === 'in_progress')
const FUNNEL_STAGES_BIG = ALL_IN_PROGRESS
const FUNNEL_STAGES_MED = ALL_IN_PROGRESS.slice(0, 6)

const DEAL_STAGE_LABELS: Record<string, string> = {
  showing: 'Показ',
  deposit: 'Задаток',
  deal: 'Договор',
}

/* ── мок активности сегодня (действия / движения по этапу) ── */
const STAGE_ACTIVITY_TODAY: Record<string, number> = {
  new: 4,
  callback: 2,
  presented: 3,
  country_discussed: 1,
  need_identified: 5,
  need_adjusted: 2,
  kp_sent: 3,
  objections: 1,
  deferred: 0,
  warmup: 2,
  showing: 3,
  deposit: 1,
  deal: 2,
}

/* ── мок Собственники ── */
const OWNER_FUNNEL = [
  { id: 'o1', name: 'Первый контакт',   count: 14, activity: 4 },
  { id: 'o2', name: 'Оценка объекта',   count: 9,  activity: 2 },
  { id: 'o3', name: 'Выставили объект', count: 7,  activity: 1 },
  { id: 'o4', name: 'Активные показы',  count: 5,  activity: 3 },
  { id: 'o5', name: 'Переговоры',       count: 3,  activity: 1 },
  { id: 'o6', name: 'Сделка',           count: 2,  activity: 1 },
]

/* ── мок Партнёры ── */
const PARTNER_FUNNEL = [
  { id: 'p1', name: 'Знакомство',                count: 10, activity: 3 },
  { id: 'p2', name: 'Брифинг',                   count: 6,  activity: 1 },
  { id: 'p3', name: 'Рекомендация отправлена',   count: 5,  activity: 2 },
  { id: 'p4', name: 'Совместный показ',          count: 3,  activity: 1 },
  { id: 'p5', name: 'Разделение комиссии',       count: 2,  activity: 1 },
  { id: 'p6', name: 'Закрытая сделка',           count: 1,  activity: 1 },
]

/* ── хелперы цветов ── */
function activityColor(n: number): string {
  if (n >= 3) return '#4ade80'  // green — высокая активность
  if (n >= 1) return '#fbbf24'  // amber — есть движение
  return '#60a5fa'              // blue  — наблюдается
}

function stageBarColor(index: number, total: number): string {
  const ratio = index / Math.max(1, total - 1)
  // violet → purple → blue
  if (ratio < 0.35) return '#a78bfa'
  if (ratio < 0.65) return '#7c3aed'
  return '#3b82f6'
}

/* ── воронка-строка (центрированный трапециевидный бар) ── */
function FunnelRow({
  name,
  count,
  maxCount,
  activity,
  color,
  showActivity = true,
}: {
  name: string
  count: number
  maxCount: number
  activity: number
  color: string
  showActivity?: boolean
}) {
  const pct = maxCount > 0 ? Math.max(10, Math.round((count / maxCount) * 92)) : 10
  const aColor = activityColor(activity)

  return (
    <div className="flex items-center gap-2">
      {/* название — фиксированная ширина, выравнивание справа */}
      <p className="w-[148px] shrink-0 truncate text-right text-[10.5px] leading-snug text-[color:var(--workspace-text-muted)]">
        {name}
      </p>

      {/* центрированный бар */}
      <div className="relative flex flex-1 items-center justify-center">
        <div
          className="h-[18px] rounded-[3px] transition-all duration-500"
          style={{
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${color}bb 0%, ${color} 55%, ${color}cc 100%)`,
            boxShadow: `0 0 6px ${color}55`,
          }}
        />
      </div>

      {/* счётчик + бейдж активности */}
      <div className="flex w-[52px] shrink-0 items-center justify-end gap-1.5">
        <span className="text-[12px] tabular-nums text-[color:var(--workspace-text)]">{count}</span>
        {showActivity && activity > 0 && (
          <span
            className="shrink-0 rounded-full px-1.5 py-[2px] text-[9px] font-bold leading-none"
            style={{
              color: aColor,
              background: `${aColor}1a`,
              border: `1px solid ${aColor}50`,
            }}
          >
            +{activity}
          </span>
        )}
        {showActivity && activity === 0 && (
          <span
            className="size-[6px] shrink-0 rounded-full opacity-30"
            style={{ background: '#60a5fa' }}
          />
        )}
      </div>
    </div>
  )
}

/* ── список воронки (переиспользуется для Собственников и Партнёров) ── */
function StaticFunnelList({
  items,
}: {
  items: { id: string; name: string; count: number; activity: number }[]
}) {
  const maxCount = Math.max(1, ...items.map((s) => s.count))
  return (
    <div className="space-y-1">
      {items.map((s, i) => (
        <FunnelRow
          key={s.id}
          name={s.name}
          count={s.count}
          maxCount={maxCount}
          activity={s.activity}
          color={stageBarColor(i, items.length)}
        />
      ))}
    </div>
  )
}

/* ── легенда активности ── */
function ActivityLegend() {
  return (
    <div className="flex items-center gap-3 pb-1.5 pl-[156px] text-[9px] uppercase tracking-wider text-[color:var(--workspace-text-dim)]">
      <span className="flex items-center gap-1">
        <span className="inline-block size-1.5 rounded-full bg-[#4ade80]" />
        Высокая
      </span>
      <span className="flex items-center gap-1">
        <span className="inline-block size-1.5 rounded-full bg-[#fbbf24]" />
        Есть движение
      </span>
      <span className="flex items-center gap-1">
        <span className="inline-block size-1.5 rounded-full bg-[#60a5fa] opacity-40" />
        Тихо
      </span>
    </div>
  )
}

/* ════════════════ ГЛАВНЫЙ КОМПОНЕНТ ════════════════ */
export function WidgetFunnel({
  leads,
  deals,
  slot,
}: {
  leads: Lead[]
  deals: Deal[]
  slot: WidgetSlot
}) {
  const [tab, setTab] = useState<'funnel' | 'deals' | 'owners' | 'partners'>('funnel')

  const leadsByStage = useMemo(() => {
    const map: Record<string, number> = {}
    for (const l of leads) map[l.stageId] = (map[l.stageId] ?? 0) + 1
    return map
  }, [leads])

  const inProg = leads.filter((l) => LEAD_STAGE_COLUMN[l.stageId] === 'in_progress').length
  const success = leads.filter((l) => LEAD_STAGE_COLUMN[l.stageId] === 'success').length
  const convRate = leads.length > 0 ? Math.round((success / leads.length) * 100) : 0
  const totalActivity = Object.values(STAGE_ACTIVITY_TODAY).reduce((a, b) => a + b, 0)

  const dealsByStage = useMemo(() => {
    const map: Record<string, Deal[]> = { showing: [], deposit: [], deal: [] }
    for (const d of deals) map[d.stage] = [...(map[d.stage] ?? []), d]
    return map
  }, [deals])

  /* ── SMALL ── */
  if (slot === 'small') {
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
            { label: 'Новые',     value: String(leadsByStage['new'] ?? 0), color: '#22d3ee' },
            { label: 'Успешных',  value: String(success),                  color: '#4ade80' },
            { label: 'Отказов',   value: String(rejected),                 color: '#f87171' },
          ]}
        />
      </DeskShell>
    )
  }

  /* ── MED ── */
  if (slot === 'med') {
    const maxCount = Math.max(1, ...FUNNEL_STAGES_MED.map((s) => leadsByStage[s.id] ?? 0))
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
          <div className="space-y-1">
            {FUNNEL_STAGES_MED.map((stage, i) => {
              const count = leadsByStage[stage.id] ?? 0
              const pct = Math.round((count / maxCount) * 100)
              return (
                <li key={stage.id} className="grid list-none grid-cols-[1fr_auto] items-center gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-[12px] text-[color:var(--workspace-text)]">{stage.name}</p>
                    <MiniBar pct={pct} color={stageBarColor(i, FUNNEL_STAGES_MED.length)} />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="shrink-0 text-[12px] tabular-nums text-[color:var(--workspace-text-muted)]">{count}</span>
                    {(STAGE_ACTIVITY_TODAY[stage.id] ?? 0) > 0 && (
                      <span
                        className="shrink-0 rounded-full px-1 text-[8px] font-bold leading-none"
                        style={{
                          color: activityColor(STAGE_ACTIVITY_TODAY[stage.id] ?? 0),
                          background: `${activityColor(STAGE_ACTIVITY_TODAY[stage.id] ?? 0)}1a`,
                        }}
                      >
                        +{STAGE_ACTIVITY_TODAY[stage.id]}
                      </span>
                    )}
                  </div>
                </li>
              )
            })}
          </div>
          <p className="mt-2 text-[10px] text-[color:var(--workspace-text-dim)]">
            Всего: {leads.length} · конверсия: {convRate}%
          </p>
        </div>
      </DeskShell>
    )
  }

  /* ── BIG ── */
  const maxLeadCount = Math.max(1, ...FUNNEL_STAGES_BIG.map((s) => leadsByStage[s.id] ?? 0))

  return (
    <DeskShell accent="#a78bfa" className="flex flex-col">
      <DeskHeader
        icon={<GitBranch className="size-5" strokeWidth={2} />}
        title="Воронка продаж"
        accentColor="#a78bfa"
        right={<Link to="/dashboard/leads/poker" className={DESK_HEADER_LINK_CLASS}>CRM →</Link>}
      />

      {/* Вкладки */}
      <div className="flex shrink-0 flex-wrap gap-1 border-b border-[color:var(--workspace-row-border)] px-2.5 py-1.5">
        <DeskTab variant="main" active={tab === 'funnel'}   onClick={() => setTab('funnel')}>Воронка продаж</DeskTab>
        <DeskTab variant="main" active={tab === 'deals'}    onClick={() => setTab('deals')}>Продажи</DeskTab>
        <DeskTab variant="main" active={tab === 'owners'}   onClick={() => setTab('owners')}>Собственники</DeskTab>
        <DeskTab variant="main" active={tab === 'partners'} onClick={() => setTab('partners')}>Партнёры</DeskTab>
      </div>

      {/* Сводка */}
      {tab === 'funnel' && (
        <div className="grid shrink-0 grid-cols-4 gap-1.5 px-2.5 py-2">
          <DeskKpi label="В работе"   value={String(inProg)}           color="#60a5fa" />
          <DeskKpi label="Успешных"   value={String(success)}          color="#4ade80" />
          <DeskKpi label="Конверсия"  value={`${convRate}%`}           color="#a78bfa" />
          <DeskKpi label="Активность" value={`+${totalActivity}`}      color="#fbbf24" />
        </div>
      )}

      {tab === 'owners' && (
        <div className="grid shrink-0 grid-cols-3 gap-1.5 px-2.5 py-2">
          <DeskKpi label="Всего"      value={String(OWNER_FUNNEL.reduce((s, r) => s + r.count, 0))}    color="#38bdf8" />
          <DeskKpi label="На показах" value={String(OWNER_FUNNEL[3]?.count ?? 0)}                      color="#fbbf24" />
          <DeskKpi label="Сделок"     value={String(OWNER_FUNNEL[5]?.count ?? 0)}                      color="#4ade80" />
        </div>
      )}

      {tab === 'partners' && (
        <div className="grid shrink-0 grid-cols-3 gap-1.5 px-2.5 py-2">
          <DeskKpi label="Знакомства"  value={String(PARTNER_FUNNEL[0]?.count ?? 0)} color="#a3e635" />
          <DeskKpi label="Совм. показ" value={String(PARTNER_FUNNEL[3]?.count ?? 0)} color="#fbbf24" />
          <DeskKpi label="Сделок"      value={String(PARTNER_FUNNEL[5]?.count ?? 0)} color="#4ade80" />
        </div>
      )}

      {/* Основной контент */}
      <div className="min-h-0 flex-1 overflow-y-auto px-2 py-1.5">
        {/* ── Воронка продаж ── */}
        {tab === 'funnel' && (
          <div className="space-y-[3px]">
            <ActivityLegend />
            {FUNNEL_STAGES_BIG.map((stage, i) => (
              <FunnelRow
                key={stage.id}
                name={stage.name}
                count={leadsByStage[stage.id] ?? 0}
                maxCount={maxLeadCount}
                activity={STAGE_ACTIVITY_TODAY[stage.id] ?? 0}
                color={stageBarColor(i, FUNNEL_STAGES_BIG.length)}
              />
            ))}
            <p className="mt-2 pl-[156px] text-[10px] text-[color:var(--workspace-text-dim)]">
              Всего лидов: {leads.length} · конверсия в успех: {convRate}%
            </p>
          </div>
        )}

        {/* ── Продажи (сделки) ── */}
        {tab === 'deals' && (
          <ul className="space-y-1.5">
            {Object.entries(DEAL_STAGE_LABELS).map(([stageKey, stageLabel]) => {
              const items = dealsByStage[stageKey] ?? []
              return (
                <li key={stageKey}>
                  <div className="mb-1 flex items-center gap-2">
                    <p className="text-[11px] uppercase tracking-wide text-[color:var(--workspace-text-dim)]">
                      {stageLabel}
                    </p>
                    <span
                      className="rounded-full px-1.5 py-px text-[9px] font-bold leading-none"
                      style={{ color: '#a78bfa', background: '#a78bfa1a' }}
                    >
                      {items.length}
                    </span>
                  </div>
                  {items.length === 0 ? (
                    <p className="pl-1 text-[11px] text-[color:var(--workspace-text-dim)] opacity-50">
                      Нет сделок
                    </p>
                  ) : (
                    items.slice(0, 4).map((d) => (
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
                    ))
                  )}
                </li>
              )
            })}
          </ul>
        )}

        {/* ── Собственники ── */}
        {tab === 'owners' && (
          <div className="space-y-[3px]">
            <ActivityLegend />
            <StaticFunnelList items={OWNER_FUNNEL} />
            <p className="mt-2 pl-[156px] text-[10px] text-[color:var(--workspace-text-dim)]">
              Всего объектов: {OWNER_FUNNEL.reduce((s, r) => s + r.count, 0)}
            </p>
          </div>
        )}

        {/* ── Партнёры ── */}
        {tab === 'partners' && (
          <div className="space-y-[3px]">
            <ActivityLegend />
            <StaticFunnelList items={PARTNER_FUNNEL} />
            <p className="mt-2 pl-[156px] text-[10px] text-[color:var(--workspace-text-dim)]">
              Партнёрских контактов: {PARTNER_FUNNEL.reduce((s, r) => s + r.count, 0)}
            </p>
          </div>
        )}
      </div>
    </DeskShell>
  )
}
