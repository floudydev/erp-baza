import { useCallback, useMemo, useState } from 'react'
import { Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface FortunePrize {
  id: string
  label: string
  /** Коротко: как это связано с личным планом */
  planHint: string
  color: string
}

const SEGMENTS: FortunePrize[] = [
  { id: 'p1', label: 'Буст XP', planHint: '+10 к цели опыта на сегодня', color: '#f59e0b' },
  { id: 'p2', label: 'Щит серии', planHint: 'Серия не сгорит при одном пропуске', color: '#8b5cf6' },
  { id: 'p3', label: '+1 касание', planHint: 'Считается в личном плане касаний', color: '#3b82f6' },
  { id: 'p4', label: 'Двойная задача', planHint: 'Следующая закрытая задача ×2 к плану дня', color: '#10b981' },
  { id: 'p5', label: 'Лёгкий день', planHint: '−10% к количественной норме на сегодня', color: '#ec4899' },
  { id: 'p6', label: 'Фокус-час', planHint: '+1 час «тихого» в календаре', color: '#06b6d4' },
  { id: 'p7', label: 'Удача звонков', planHint: '+1 звонок засчитан сверх плана', color: '#eab308' },
  { id: 'p8', label: 'Золотой жетон', planHint: 'В коллекцию достижений', color: '#f97316' },
]

const STORAGE_KEY = 'agency-desk-fortune-v1'

function todayIso() {
  return new Date().toISOString().split('T')[0]
}

function readStored(): { date: string; index: number } | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const p = JSON.parse(raw) as { date?: string; index?: number }
    if (typeof p.date === 'string' && typeof p.index === 'number') return { date: p.date, index: p.index }
  } catch {
    /* ignore */
  }
  return null
}

function writeStored(date: string, index: number) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ date, index }))
}

export function DeskFortuneWheel({ className }: { className?: string }) {
  const [spinning, setSpinning] = useState(false)
  const [rotation, setRotation] = useState(0)
  const [justWon, setJustWon] = useState<FortunePrize | null>(null)

  const stored = readStored()
  const today = todayIso()
  const already = stored?.date === today
  const lockedPrize = already && stored ? SEGMENTS[stored.index % SEGMENTS.length] : null

  const conic = useMemo(() => {
    const n = SEGMENTS.length
    const parts = SEGMENTS.map((s, i) => {
      const a0 = (i / n) * 360
      const a1 = ((i + 1) / n) * 360
      return `${s.color} ${a0}deg ${a1}deg`
    })
    return `conic-gradient(from -90deg, ${parts.join(', ')})`
  }, [])

  const spin = useCallback(() => {
    if (spinning || already) return
    setSpinning(true)
    setJustWon(null)
    const index = Math.floor(Math.random() * SEGMENTS.length)
    const slice = 360 / SEGMENTS.length
    const fullSpins = 5 * 360
    const targetAngle = fullSpins + (360 - index * slice - slice / 2)
    setRotation((r) => r + targetAngle)
    window.setTimeout(() => {
      writeStored(today, index)
      setJustWon(SEGMENTS[index])
      setSpinning(false)
    }, 3200)
  }, [spinning, already, today])

  const display = justWon ?? lockedPrize

  return (
    <div className={cn('flex min-w-0 flex-col items-center gap-2', className)}>
      <div className="relative mx-auto size-[min(11rem,72vw)] shrink-0 sm:size-44">
        <div
          className="pointer-events-none absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-0.5"
          aria-hidden
        >
          <div className="size-0 border-x-[7px] border-b-[12px] border-x-transparent border-b-[var(--gold)] drop-shadow-md sm:border-x-8 sm:border-b-[14px]" />
        </div>
        <div
          className="relative size-full overflow-hidden rounded-full border-2 border-[color:var(--workspace-row-border)] shadow-[0_0_0_3px_rgba(0,0,0,0.2),inset_0_0_0_1px_rgba(255,255,255,0.08)]"
          style={{
            background: conic,
            transform: `rotate(${rotation}deg)`,
            transition: spinning ? 'transform 3s cubic-bezier(0.2, 0.8, 0.2, 1)' : 'none',
          }}
        >
          <div className="absolute inset-[18%] flex items-center justify-center rounded-full bg-[var(--workspace-card-bg)]/95 shadow-inner ring-1 ring-[color:var(--workspace-row-border)]">
            <Sparkles className="size-7 text-[color:var(--gold)] opacity-90 sm:size-8" strokeWidth={1.75} />
          </div>
        </div>
      </div>

      <button
        type="button"
        disabled={spinning || already}
        onClick={spin}
        className={cn(
          'rounded-lg px-4 py-2 text-[12px] font-normal uppercase tracking-wide transition-colors sm:text-[13px]',
          already || spinning
            ? 'cursor-not-allowed border border-[color:var(--workspace-row-border)] bg-[var(--workspace-row-bg)] text-[color:var(--workspace-text-muted)]'
            : 'border border-[color:color-mix(in_srgb,var(--gold)_55%,transparent)] bg-[color-mix(in_srgb,var(--gold)_22%,transparent)] text-[color:var(--workspace-text)] hover:bg-[color-mix(in_srgb,var(--gold)_32%,transparent)]',
        )}
      >
        {already ? 'Уже крутили сегодня' : spinning ? 'Крутим…' : 'Крутить раз в день'}
      </button>

      {display ? (
        <div className="w-full rounded-md border border-orange-400/30 bg-gradient-to-br from-[#f97316]/[0.14] to-transparent px-2.5 py-2 text-center">
          <p className="text-[11px] font-normal uppercase tracking-wide text-orange-200/85">Ваш приз</p>
          <p className="text-[14px] font-normal text-[#fde8c8]">{display.label}</p>
          <p className="mt-0.5 text-[11px] leading-snug text-orange-100/70">{display.planHint}</p>
          <p className="mt-1 text-[10px] text-orange-100/45">Личный план: бонус учтётся, когда появится связка с отчётами.</p>
        </div>
      ) : (
        <p className="max-w-[16rem] text-center text-[11px] leading-snug text-[color:var(--workspace-text-muted)]">
          Один раз в день — шанс усилить личные цели: опыт, серия, касания, задачи.
        </p>
      )}
    </div>
  )
}
