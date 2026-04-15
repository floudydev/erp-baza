import { useMemo, useState } from 'react'
import { Save, Check, ChevronLeft, ChevronRight, Target } from 'lucide-react'
import { DashboardShell } from '@/components/layout/DashboardShell'
import { MOCK_EMPLOYEES, ROLE_LABELS, type Employee } from '@/data/personnel-mock'
import { usePlans, currentPeriod, type ManagerPlan } from '@/context/PlansContext'
import { useAuth } from '@/context/AuthContext'

function fmtMoney(v: number): string {
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}M`
  if (v >= 1_000) return `${Math.round(v / 1_000)}k`
  return String(v)
}

function periodLabel(p: string): string {
  const [y, m] = p.split('-')
  const months = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь']
  return `${months[Number(m) - 1]} ${y}`
}

function shiftPeriod(p: string, delta: number): string {
  const [y, m] = p.split('-').map(Number)
  const d = new Date(y, m - 1 + delta, 1)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

type Field = 'revenueTarget' | 'leadsTarget' | 'dealsTarget' | 'callsTarget' | 'meetingsTarget' | 'showingsTarget'

const COLUMNS: { field: Field; label: string; prefix?: string; fmt?: (v: number) => string }[] = [
  { field: 'revenueTarget',  label: 'Выручка',  prefix: '$', fmt: fmtMoney },
  { field: 'leadsTarget',    label: 'Лиды'     },
  { field: 'dealsTarget',    label: 'Сделки'   },
  { field: 'callsTarget',    label: 'Звонки'   },
  { field: 'meetingsTarget', label: 'Встречи'  },
  { field: 'showingsTarget', label: 'Показы'   },
]

const EMPTY_PLAN: Omit<ManagerPlan, 'employeeId' | 'period'> = {
  revenueTarget: 0, leadsTarget: 0, dealsTarget: 0, callsTarget: 0, meetingsTarget: 0, showingsTarget: 0,
}

function PlanRow({
  emp,
  plan,
  canEdit,
  onSave,
}: {
  emp: Employee
  plan: ManagerPlan
  canEdit: boolean
  onSave: (p: ManagerPlan) => void
}) {
  const [draft, setDraft] = useState<ManagerPlan>(plan)
  const [editing, setEditing] = useState(false)
  const dirty = COLUMNS.some((c) => draft[c.field] !== plan[c.field])

  const handleSave = () => {
    onSave(draft)
    setEditing(false)
  }

  const accent =
    emp.role === 'rop' ? '#fb923c' :
    emp.role === 'director' ? '#7ec8e3' :
    '#4ade80'

  return (
    <tr className="border-b border-[var(--hub-card-border)] transition-colors hover:bg-[rgba(255,255,255,0.02)]">
      <td className="sticky left-0 z-10 bg-[var(--app-bg)] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div
            className="flex size-8 shrink-0 items-center justify-center rounded-full text-[11px] font-normal"
            style={{ background: `${accent}1a`, border: `1.5px solid ${accent}44`, color: accent }}
          >
            {emp.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}
          </div>
          <div className="min-w-0">
            <p className="truncate text-[12px] font-normal text-[color:var(--workspace-text)]">{emp.name}</p>
            <p className="text-[10px] text-[color:var(--app-text-subtle)]">
              {ROLE_LABELS[emp.role] ?? emp.role} · {emp.position}
            </p>
          </div>
        </div>
      </td>
      {COLUMNS.map((col) => (
        <td key={col.field} className="px-3 py-3 text-center">
          {canEdit && editing ? (
            <input
              type="number"
              min={0}
              value={draft[col.field]}
              onChange={(e) => setDraft({ ...draft, [col.field]: Math.max(0, Number(e.target.value) || 0) })}
              className="w-20 rounded-md border border-[var(--hub-card-border)] bg-[var(--hub-card-bg)] px-2 py-1 text-center text-[12px] text-[color:var(--workspace-text)] outline-none focus:border-[var(--gold)] [color-scheme:dark]"
            />
          ) : (
            <span className="text-[13px] font-normal text-[color:var(--workspace-text)]">
              {col.prefix ?? ''}{col.fmt ? col.fmt(plan[col.field]) : plan[col.field]}
            </span>
          )}
        </td>
      ))}
      <td className="px-3 py-3 text-center">
        {canEdit && (
          editing ? (
            <div className="flex items-center justify-center gap-1">
              <button
                onClick={handleSave}
                disabled={!dirty}
                className="flex size-7 items-center justify-center rounded-md border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 transition-colors hover:bg-emerald-500/20 disabled:opacity-30"
                title="Сохранить"
              >
                <Check className="size-3.5" />
              </button>
              <button
                onClick={() => { setDraft(plan); setEditing(false) }}
                className="flex size-7 items-center justify-center rounded-md border border-[var(--hub-card-border)] text-[color:var(--app-text-subtle)] transition-colors hover:text-[color:var(--workspace-text)]"
                title="Отменить"
              >
                ✕
              </button>
            </div>
          ) : (
            <button
              onClick={() => { setDraft(plan); setEditing(true) }}
              className="flex size-7 items-center justify-center rounded-md border border-[var(--hub-card-border)] text-[color:var(--app-text-subtle)] transition-colors hover:border-[var(--gold)] hover:text-[var(--gold)]"
              title="Редактировать план"
            >
              <Save className="size-3.5" />
            </button>
          )
        )}
      </td>
    </tr>
  )
}

export function TeamPlansPage() {
  const { currentUser } = useAuth()
  const { dispatch, getPlan } = usePlans()
  const [period, setPeriod] = useState(currentPeriod)

  const role = currentUser?.role
  const canEdit = role === 'owner' || role === 'director' || role === 'rop'

  const myEmployeeId = useMemo(() => {
    if (!currentUser) return null
    const emp = MOCK_EMPLOYEES.find(
      (e) => e.role === currentUser.role && e.name === currentUser.name,
    )
    return emp?.id ?? null
  }, [currentUser])

  const visibleEmployees = useMemo(() => {
    if (role === 'owner' || role === 'director') {
      return MOCK_EMPLOYEES.filter((e) => e.role !== 'owner')
    }
    if (role === 'rop' && myEmployeeId) {
      return MOCK_EMPLOYEES.filter(
        (e) => e.managerId === myEmployeeId || e.id === myEmployeeId,
      )
    }
    return []
  }, [role, myEmployeeId])

  const handleSave = (plan: ManagerPlan) => {
    dispatch({ type: 'SET_PLAN', plan })
  }

  const totalRevenue = visibleEmployees.reduce((s, e) => {
    const p = getPlan(e.id, period)
    return s + (p?.revenueTarget ?? 0)
  }, 0)
  const totalDeals = visibleEmployees.reduce((s, e) => {
    const p = getPlan(e.id, period)
    return s + (p?.dealsTarget ?? 0)
  }, 0)

  return (
    <DashboardShell>
      <div className="px-6 py-6" style={{ maxWidth: 'none' }}>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <Target className="size-6 text-[var(--gold)]" />
              <h1 className="text-xl font-normal text-[color:var(--workspace-text)]">Планы менеджеров</h1>
            </div>
            <p className="mt-1 text-[12px] text-[color:var(--app-text-subtle)]">
              {canEdit
                ? 'Установите целевые показатели для каждого сотрудника на месяц'
                : 'Просмотр целевых показателей (редактирование недоступно для вашей роли)'}
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-[var(--hub-card-border)] bg-[var(--hub-card-bg)] px-3 py-1.5">
            <button onClick={() => setPeriod((p) => shiftPeriod(p, -1))} className="text-[color:var(--app-text-subtle)] hover:text-[color:var(--workspace-text)]">
              <ChevronLeft className="size-4" />
            </button>
            <span className="min-w-[140px] text-center text-[13px] font-normal text-[color:var(--workspace-text)]">
              {periodLabel(period)}
            </span>
            <button onClick={() => setPeriod((p) => shiftPeriod(p, 1))} className="text-[color:var(--app-text-subtle)] hover:text-[color:var(--workspace-text)]">
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>

        <div className="mb-5 grid grid-cols-2 gap-2 md:grid-cols-4">
          <div className="rounded-lg border border-[var(--hub-card-border)] bg-[var(--hub-card-bg)] p-3">
            <p className="text-[10px] uppercase text-[color:var(--app-text-subtle)]">Сотрудников</p>
            <p className="text-xl font-normal text-[color:var(--gold)]">{visibleEmployees.length}</p>
          </div>
          <div className="rounded-lg border border-[var(--hub-card-border)] bg-[var(--hub-card-bg)] p-3">
            <p className="text-[10px] uppercase text-[color:var(--app-text-subtle)]">Общий план выручки</p>
            <p className="text-xl font-normal text-emerald-300">${fmtMoney(totalRevenue)}</p>
          </div>
          <div className="rounded-lg border border-[var(--hub-card-border)] bg-[var(--hub-card-bg)] p-3">
            <p className="text-[10px] uppercase text-[color:var(--app-text-subtle)]">Общий план сделок</p>
            <p className="text-xl font-normal text-[color:var(--gold)]">{totalDeals}</p>
          </div>
          <div className="rounded-lg border border-[var(--hub-card-border)] bg-[var(--hub-card-bg)] p-3">
            <p className="text-[10px] uppercase text-[color:var(--app-text-subtle)]">Период</p>
            <p className="text-xl font-normal text-violet-300">{periodLabel(period)}</p>
          </div>
        </div>

        {visibleEmployees.length === 0 ? (
          <div className="py-16 text-center text-sm text-[color:var(--app-text-subtle)]">
            Нет сотрудников для планирования
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-[var(--hub-card-border)]">
            <table className="w-full min-w-[900px] border-collapse">
              <thead>
                <tr className="border-b border-[var(--hub-card-border)] bg-[rgba(0,0,0,0.2)]">
                  <th className="sticky left-0 z-10 bg-[rgba(0,0,0,0.2)] px-4 py-2.5 text-left text-[10px] font-normal uppercase tracking-wider text-[color:var(--app-text-subtle)]">
                    Сотрудник
                  </th>
                  {COLUMNS.map((col) => (
                    <th key={col.field} className="px-3 py-2.5 text-center text-[10px] font-normal uppercase tracking-wider text-[color:var(--app-text-subtle)]">
                      {col.label}
                    </th>
                  ))}
                  <th className="px-3 py-2.5 text-center text-[10px] font-normal uppercase tracking-wider text-[color:var(--app-text-subtle)]" style={{ width: 64 }}>
                    {canEdit ? 'Ред.' : ''}
                  </th>
                </tr>
              </thead>
              <tbody>
                {visibleEmployees.map((emp) => {
                  const plan = getPlan(emp.id, period) ?? { ...EMPTY_PLAN, employeeId: emp.id, period }
                  return (
                    <PlanRow
                      key={emp.id}
                      emp={emp}
                      plan={plan}
                      canEdit={canEdit}
                      onSave={handleSave}
                    />
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DashboardShell>
  )
}
