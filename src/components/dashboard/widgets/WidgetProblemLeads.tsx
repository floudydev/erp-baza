import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle } from 'lucide-react'
import { DeskShell, DeskHeader, DESK_HEADER_LINK_CLASS } from '../desk-shared'
import type { Lead } from '@/types/leads'
import type { WidgetSlot } from '@/config/widgets-config'
import { cn } from '@/lib/utils'

type ProblemReason = 'sla' | 'no_task' | 'no_manager' | 'no_answer' | 'stale'

function getProblem(l: Lead): ProblemReason | null {
  if (l.taskOverdue) return 'sla'
  if (!l.managerId) return 'no_manager'
  if (!l.hasTask) return 'no_task'
  if (l.status === 'no_answer') return 'no_answer'
  const lastActivity = l.updatedAt ? new Date(l.updatedAt) : new Date(l.createdAt)
  const daysSince = (Date.now() - lastActivity.getTime()) / 86400000
  if (daysSince > 7) return 'stale'
  return null
}

const REASON_LABELS: Record<ProblemReason, { label: string; color: string }> = {
  sla:        { label: 'SLA нарушен',      color: '#f87171' },
  no_manager: { label: 'Нет менеджера',    color: '#fb923c' },
  no_task:    { label: 'Нет задачи',       color: '#fbbf24' },
  no_answer:  { label: 'Недозвон',         color: '#a78bfa' },
  stale:      { label: 'Нет активности 7д', color: '#94a3b8' },
}

export function WidgetProblemLeads({ leads, slot }: { leads: Lead[]; slot: WidgetSlot }) {
  const problems = useMemo(() => {
    const list: { lead: Lead; reason: ProblemReason }[] = []
    for (const l of leads) {
      const r = getProblem(l)
      if (r) list.push({ lead: l, reason: r })
    }
    // Sort: sla first, then no_manager, etc.
    const ORDER: ProblemReason[] = ['sla', 'no_manager', 'no_task', 'no_answer', 'stale']
    list.sort((a, b) => ORDER.indexOf(a.reason) - ORDER.indexOf(b.reason))
    return list.slice(0, slot === 'big' ? 14 : slot === 'med' ? 8 : 5)
  }, [leads, slot])

  return (
    <DeskShell accent="#fb7185" className="flex flex-col">
      <DeskHeader
        icon={<AlertTriangle className="size-5" strokeWidth={2} />}
        title="Проблемные лиды"
        accentColor="#fb7185"
        right={
          <Link to="/dashboard/leads/poker?violations=1" className={DESK_HEADER_LINK_CLASS}>
            Все →
          </Link>
        }
      />
      <div className="min-h-0 flex-1 overflow-y-auto px-2.5 py-2">
        {problems.length === 0 ? (
          <p className="py-4 text-center text-[13px] text-emerald-400">Проблем не обнаружено</p>
        ) : (
          <ul className="space-y-1">
            {problems.map(({ lead, reason }) => {
              const { label, color } = REASON_LABELS[reason]
              return (
                <li
                  key={lead.id}
                  className={cn(
                    'flex items-center gap-2 rounded-lg border px-2.5 py-1.5',
                    reason === 'sla'
                      ? 'border-red-500/25 bg-red-500/[0.06]'
                      : 'border-[color:var(--workspace-row-border)] bg-[var(--workspace-row-bg)]',
                  )}
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12px] text-[color:var(--workspace-text)]">{lead.name ?? lead.id}</p>
                    <p className="text-[10px] text-[color:var(--workspace-text-muted)]">{lead.stageId}</p>
                  </div>
                  <span className="shrink-0 rounded px-1.5 py-px text-[10px] uppercase" style={{ color, border: `1px solid ${color}55` }}>
                    {label}
                  </span>
                </li>
              )
            })}
          </ul>
        )}
        <p className="mt-2 text-[10px] text-[color:var(--workspace-text-dim)]">
          Критерии: SLA, нет менеджера, нет задачи, недозвон, нет активности 7+ дней
        </p>
      </div>
    </DeskShell>
  )
}
