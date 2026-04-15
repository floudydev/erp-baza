import { Link } from 'react-router-dom'
import { Target } from 'lucide-react'
import { DeskShell, DeskHeader, DeskHero, DeskMiniStats, MiniBar, DESK_HEADER_LINK_CLASS } from '../desk-shared'
import type { HomeProgressMetrics } from '@/data/home-workspace-mock'
import type { WidgetSlot } from '@/config/widgets-config'

export function WidgetPlan({ progress, slot }: { progress: HomeProgressMetrics; slot: WidgetSlot }) {
  if (slot === 'small') {
    return (
      <DeskShell accent="#fb923c" className="flex flex-col">
        <DeskHeader
          icon={<Target className="size-4" strokeWidth={2} />}
          title="План"
          accentColor="#fb923c"
          layout="compact"
          right={<Link to="/dashboard/my-report" className={DESK_HEADER_LINK_CLASS}>Отчёт →</Link>}
        />
        <DeskHero
          label="Выполнение плана дня"
          value={`${progress.dayPlanPercent}%`}
          color="#fb923c"
          pct={progress.dayPlanPercent}
        />
        <DeskMiniStats
          items={[
            { label: 'Неделя', value: `${progress.weekPlanPercent}%`, color: '#60a5fa' },
            { label: 'Выручка', value: progress.revenue.currentLabel, color: '#4ade80' },
            { label: 'Воронка', value: `${progress.funnelProgress.percent}%`, color: '#a78bfa' },
          ]}
        />
      </DeskShell>
    )
  }

  if (slot === 'med') {
    return (
      <DeskShell accent="#fb923c" className="flex flex-col">
        <DeskHeader
          icon={<Target className="size-4" strokeWidth={2} />}
          title="План и результат"
          accentColor="#fb923c"
          layout="compact"
          right={<Link to="/dashboard/my-report" className={DESK_HEADER_LINK_CLASS}>Отчёт →</Link>}
        />
        <div className="min-h-0 flex-1 overflow-y-auto px-2.5 py-2 space-y-2">
          <div className="grid grid-cols-2 gap-1.5">
            <div className="rounded-md border border-[color:var(--workspace-row-border)] bg-[var(--workspace-row-bg)] px-2.5 py-2">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-wide text-[color:var(--workspace-text-dim)]">
                <span>День</span>
                <span className="text-[14px] text-[color:var(--workspace-text)]">{progress.dayPlanPercent}%</span>
              </div>
              <div className="mt-1"><MiniBar pct={progress.dayPlanPercent} color="var(--gold)" /></div>
            </div>
            <div className="rounded-md border border-[color:var(--workspace-row-border)] bg-[var(--workspace-row-bg)] px-2.5 py-2">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-wide text-[color:var(--workspace-text-dim)]">
                <span>Неделя</span>
                <span className="text-[14px] text-[color:var(--workspace-text)]">{progress.weekPlanPercent}%</span>
              </div>
              <div className="mt-1"><MiniBar pct={progress.weekPlanPercent} color="#60a5fa" /></div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { label: 'Выручка', value: progress.revenue.currentLabel, sub: `/ ${progress.revenue.planLabel}`, pct: progress.revenue.percent, color: 'var(--gold)' },
              { label: 'Воронка', value: `${progress.funnelProgress.percent}%`, pct: progress.funnelProgress.percent, color: '#34d399' },
              { label: 'Лиды', value: `${progress.leadsToday.count}`, sub: `/ ${progress.leadsToday.plan}`, pct: progress.leadsToday.plan > 0 ? (progress.leadsToday.count / progress.leadsToday.plan) * 100 : 0, color: '#60a5fa' },
            ].map((m) => (
              <div key={m.label} className="rounded-md border border-[color:var(--workspace-row-border)] bg-[var(--workspace-row-bg)] px-2 py-2">
                <p className="text-[10px] uppercase tracking-wide text-[color:var(--workspace-text-dim)]">{m.label}</p>
                <p className="text-[14px] leading-none text-[color:var(--workspace-text)]">
                  {m.value}
                  {m.sub && <span className="ml-1 text-[9px] text-[color:var(--workspace-text-muted)]">{m.sub}</span>}
                </p>
                <div className="mt-1"><MiniBar pct={m.pct} color={m.color} /></div>
              </div>
            ))}
          </div>
        </div>
      </DeskShell>
    )
  }

  return (
    <DeskShell accent="#fb923c" className="flex flex-col">
      <DeskHeader
        icon={<Target className="size-5" strokeWidth={2} />}
        title="План и результат"
        accentColor="#fb923c"
        right={<Link to="/dashboard/my-report" className={DESK_HEADER_LINK_CLASS}>Полный отчёт →</Link>}
      />
      <div className="min-h-0 flex-1 overflow-y-auto px-2.5 py-2 space-y-2">
        <div className="grid grid-cols-2 gap-1.5">
          <div className="rounded-md border border-[color:var(--workspace-row-border)] bg-[var(--workspace-row-bg)] px-2.5 py-2">
            <div className="flex items-center justify-between text-[10px] uppercase tracking-wide text-[color:var(--workspace-text-dim)]">
              <span>День</span>
              <span className="text-[14px] text-[color:var(--workspace-text)]">{progress.dayPlanPercent}%</span>
            </div>
            <div className="mt-1"><MiniBar pct={progress.dayPlanPercent} color="var(--gold)" /></div>
          </div>
          <div className="rounded-md border border-[color:var(--workspace-row-border)] bg-[var(--workspace-row-bg)] px-2.5 py-2">
            <div className="flex items-center justify-between text-[10px] uppercase tracking-wide text-[color:var(--workspace-text-dim)]">
              <span>Неделя</span>
              <span className="text-[14px] text-[color:var(--workspace-text)]">{progress.weekPlanPercent}%</span>
            </div>
            <div className="mt-1"><MiniBar pct={progress.weekPlanPercent} color="#60a5fa" /></div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { label: 'Выручка', value: progress.revenue.currentLabel, sub: `/ ${progress.revenue.planLabel}`, pct: progress.revenue.percent, color: 'var(--gold)' },
            { label: 'Воронка', value: `${progress.funnelProgress.percent}%`, pct: progress.funnelProgress.percent, color: '#34d399' },
            { label: 'Лиды',    value: `${progress.leadsToday.count}`, sub: `/ ${progress.leadsToday.plan}`, pct: progress.leadsToday.plan > 0 ? (progress.leadsToday.count / progress.leadsToday.plan) * 100 : 0, color: '#60a5fa' },
          ].map((m) => (
            <div key={m.label} className="rounded-md border border-[color:var(--workspace-row-border)] bg-[var(--workspace-row-bg)] px-2.5 py-2">
              <p className="text-[10px] uppercase tracking-wide text-[color:var(--workspace-text-dim)]">{m.label}</p>
              <p className="text-[16px] leading-none text-[color:var(--workspace-text)]">
                {m.value}
                {m.sub && <span className="ml-1 text-[9px] text-[color:var(--workspace-text-muted)]">{m.sub}</span>}
              </p>
              <div className="mt-1"><MiniBar pct={m.pct} color={m.color} /></div>
            </div>
          ))}
        </div>
        {slot === 'big' && (
          <>
            <p className="text-[11px] uppercase tracking-wide text-[color:var(--workspace-text-dim)]">Активности</p>
            <ul className="space-y-1">
              {progress.activityKpis.map((kpi) => {
                const pct = kpi.plan > 0 ? (kpi.current / kpi.plan) * 100 : 0
                return (
                  <li key={kpi.label} className="grid grid-cols-[1fr_auto] items-center gap-2">
                    <div>
                      <p className="text-[12px] text-[color:var(--workspace-text)]">{kpi.label}</p>
                      <MiniBar pct={pct} color={pct >= 100 ? '#4ade80' : pct >= 70 ? '#fbbf24' : '#f87171'} />
                    </div>
                    <span className="text-[11px] tabular-nums text-[color:var(--workspace-text-muted)]">{kpi.current}/{kpi.plan}</span>
                  </li>
                )
              })}
            </ul>
          </>
        )}
      </div>
    </DeskShell>
  )
}
