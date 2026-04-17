import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Building2 } from 'lucide-react'
import { DeskShell, DeskHeader, DeskTab, DeskKpi, DeskHero, DeskMiniStats, DESK_HEADER_LINK_CLASS, REPORT_LINKS } from '../desk-shared'
import { mockProperties } from '@/components/management/my-properties/mock-data'
import { getConditionState } from '@/components/management/my-properties/utils'
import type { WidgetSlot } from '@/config/widgets-config'

type ObjTab = 'active' | 'demand' | 'stale'

export function WidgetObjects({ slot }: { slot: WidgetSlot }) {
  const [tab, setTab] = useState<ObjTab>('active')

  const all      = mockProperties
  const active   = useMemo(() => all.filter((p) => p.status !== 'archive' && p.status !== 'sold'), [])
  const stale    = useMemo(() => active.filter((p) => getConditionState(p.updatedAt) === 'needs_update'), [active])
  const fresh    = useMemo(() => active.filter((p) => getConditionState(p.updatedAt) === 'up_to_date'), [active])

  if (slot === 'small') {
    return (
      <DeskShell accent="#38bdf8" className="flex flex-col">
        <DeskHeader
          icon={<Building2 className="size-4" strokeWidth={2} />}
          title="Объекты"
          accentColor="#38bdf8"
          layout="compact"
          right={<Link to={REPORT_LINKS.objects} className={DESK_HEADER_LINK_CLASS}>Отчёт →</Link>}
        />
        <DeskHero
          label="Активных объектов"
          value={String(active.length)}
          color="#38bdf8"
          pct={all.length > 0 ? (active.length / all.length) * 100 : 0}
        />
        <DeskMiniStats
          items={[
            { label: 'Актуальных', value: String(fresh.length), color: '#4ade80' },
            { label: 'Устаревших', value: String(stale.length), color: '#f87171' },
            { label: 'Всего', value: String(all.length), color: '#94a3b8' },
          ]}
        />
      </DeskShell>
    )
  }

  if (slot === 'med') {
    const recent = active.slice(0, 5)
    return (
      <DeskShell accent="#38bdf8" className="flex flex-col">
        <DeskHeader
          icon={<Building2 className="size-4" strokeWidth={2} />}
          title="Объекты"
          accentColor="#38bdf8"
          layout="compact"
          right={<Link to={REPORT_LINKS.objects} className={DESK_HEADER_LINK_CLASS}>Отчёт →</Link>}
        />
        <div className="grid shrink-0 grid-cols-2 gap-1.5 p-2.5 pb-1.5">
          <DeskKpi label="Активных" value={String(active.length)} color="#38bdf8" />
          <DeskKpi label="Без активности" value={String(stale.length)} color="#f87171" />
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-2.5 py-1.5">
          {recent.length === 0 ? (
            <p className="py-3 text-center text-[13px] text-[color:var(--workspace-text-muted)]">Нет объектов</p>
          ) : (
            <ul className="space-y-1">
              {recent.map((p) => {
                const isStale = getConditionState(p.updatedAt) === 'needs_update'
                return (
                  <li key={p.id} className="flex items-center justify-between gap-2 rounded-lg border border-[color:var(--workspace-row-border)] bg-[var(--workspace-row-bg)] px-2.5 py-1.5">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12px] text-[color:var(--workspace-text)]">{p.title}</p>
                      <p className="text-[10px] text-[color:var(--workspace-text-muted)]">{p.city} · {p.type}</p>
                    </div>
                    <span className="shrink-0 rounded px-1.5 py-px text-[10px] uppercase" style={{
                      color: isStale ? '#f87171' : '#4ade80',
                      border: `1px solid ${isStale ? '#f8717155' : '#4ade8055'}`,
                    }}>
                      {isStale ? 'Устарел' : 'Актуален'}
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

  const displayed = tab === 'active' ? active.slice(0, 12) : tab === 'stale' ? stale.slice(0, 12) : fresh.slice(0, 12)

  return (
    <DeskShell accent="#38bdf8" className="flex flex-col">
      <DeskHeader
        icon={<Building2 className="size-5" strokeWidth={2} />}
        title="Объекты, спрос и активность"
        accentColor="#38bdf8"
        right={<Link to={REPORT_LINKS.objects} className={DESK_HEADER_LINK_CLASS}>Отчёт →</Link>}
      />
      <div className="flex shrink-0 gap-1 border-b border-[color:var(--workspace-row-border)] px-2.5 py-1.5">
        <DeskTab variant="main" active={tab === 'active'} onClick={() => setTab('active')}>Активные</DeskTab>
        <DeskTab variant="main" active={tab === 'demand'} onClick={() => setTab('demand')}>С активностью</DeskTab>
        <DeskTab variant="main" active={tab === 'stale'} onClick={() => setTab('stale')}>Без движения</DeskTab>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-2.5 py-2">
        <div className="mb-2 grid grid-cols-3 gap-1.5">
          <DeskKpi label="Активных" value={String(active.length)} color="#38bdf8" />
          <DeskKpi label="Актуальных" value={String(fresh.length)} color="#4ade80" />
          <DeskKpi label="Без активности" value={String(stale.length)} color="#f87171" />
        </div>
        {displayed.length === 0 ? (
          <p className="py-4 text-center text-[13px] text-[color:var(--workspace-text-muted)]">Нет объектов</p>
        ) : (
          <ul className="space-y-1">
            {displayed.map((p) => {
              const isStale = getConditionState(p.updatedAt) === 'needs_update'
              return (
                <li key={p.id} className="flex items-center justify-between gap-2 rounded-lg border border-[color:var(--workspace-row-border)] bg-[var(--workspace-row-bg)] px-2.5 py-1.5">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12px] text-[color:var(--workspace-text)]">{p.title}</p>
                    <p className="text-[10px] text-[color:var(--workspace-text-muted)]">{p.city} · {p.type}</p>
                  </div>
                  <span className="shrink-0 rounded px-1.5 py-px text-[10px] uppercase" style={{
                    color: isStale ? '#f87171' : '#4ade80',
                    border: `1px solid ${isStale ? '#f8717155' : '#4ade8055'}`,
                  }}>
                    {isStale ? 'Устарел' : 'Актуален'}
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
