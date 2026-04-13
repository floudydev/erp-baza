import { useCallback, useMemo, useState } from 'react'
import { cn } from '@/lib/utils'

const ITEMS = [
  { id: 'arrived', label: 'Пришёл на работу в духе «сегодня получится»' },
  { id: 'energy', label: 'Сделал что-то для своего ресурса (завтрак, прогулка, пауза)' },
  { id: 'thanks', label: 'Поблагодарил коллегу или клиента по делу' },
  { id: 'focus', label: 'Выбрал один главный фокус на день' },
  { id: 'honest', label: 'Честно отметил, что уже хорошо получается' },
] as const

const STORAGE_KEY = 'agency-desk-quality-v1'

function todayIso() {
  return new Date().toISOString().split('T')[0]
}

function load(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const p = JSON.parse(raw) as { date?: string; checks?: Record<string, boolean> }
    if (p.date === todayIso() && p.checks && typeof p.checks === 'object') return p.checks
  } catch {
    /* ignore */
  }
  return {}
}

function save(checks: Record<string, boolean>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ date: todayIso(), checks }))
}

export function DeskQualityDay() {
  const [checks, setChecks] = useState<Record<string, boolean>>(load)

  const count = useMemo(() => ITEMS.filter((i) => checks[i.id]).length, [checks])

  const toggle = useCallback((id: string) => {
    setChecks((prev) => {
      const next = { ...prev, [id]: !prev[id] }
      save(next)
      return next
    })
  }, [])

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-0.5">
      <p className="text-[11px] leading-snug text-[color:var(--workspace-text-muted)] sm:text-[12px]">
        Только про вас и только позитив: это <span className="text-[color:var(--workspace-text)]">не отчёт руководителю</span>
        — отдельный контур от цифровых KPI.
      </p>
      <ul className="space-y-1.5">
        {ITEMS.map((item) => {
          const on = !!checks[item.id]
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => toggle(item.id)}
                className={cn(
                  'flex w-full items-start gap-2 rounded-lg border px-2.5 py-2 text-left text-[12px] leading-snug transition-colors sm:text-[13px]',
                  on
                    ? 'border-emerald-500/35 bg-emerald-500/[0.08] text-[color:var(--workspace-text)]'
                    : 'border-[color:var(--workspace-row-border)] bg-[var(--workspace-row-bg)] text-[color:var(--workspace-text-muted)] hover:border-[color:color-mix(in_srgb,var(--gold)_35%,transparent)]',
                )}
              >
                <span
                  className={cn(
                    'mt-0.5 flex size-4 shrink-0 items-center justify-center rounded border text-[10px]',
                    on ? 'border-emerald-400/60 bg-emerald-500/25 text-emerald-200' : 'border-[color:var(--workspace-row-border)]',
                  )}
                  aria-hidden
                >
                  {on ? '✓' : ''}
                </span>
                <span>{item.label}</span>
              </button>
            </li>
          )
        })}
      </ul>
      <p className="text-[10px] text-[color:var(--workspace-text-dim)]">
        Отмечено: {count}/{ITEMS.length} · сбрасывается каждый календарный день при новой дате в браузере
      </p>
    </div>
  )
}
