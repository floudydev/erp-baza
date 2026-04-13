import { Link } from 'react-router-dom'
import { FileText } from 'lucide-react'
import { DeskShell, DeskHeader, DESK_HEADER_LINK_CLASS } from '../desk-shared'
import type { WidgetSlot } from '@/config/widgets-config'

const MOCK_DOCS = [
  { id: 'd1', label: 'Договор задатка · Фролов Д.А.', status: 'На согласовании', color: '#fbbf24' },
  { id: 'd2', label: 'ДКП · Иванов А.В.', status: 'Готов к подписанию', color: '#4ade80' },
  { id: 'd3', label: 'Доп. соглашение · Петров И.С.', status: 'На проверке', color: '#fb923c' },
  { id: 'd4', label: 'Шаблон: Аренда стандарт', status: 'Активный', color: '#60a5fa' },
  { id: 'd5', label: 'Отчёт по сделке · Смирнова', status: 'Черновик', color: '#94a3b8' },
]

export function WidgetDocuments({ slot }: { slot: WidgetSlot }) {
  const items = MOCK_DOCS.slice(0, slot === 'big' ? 10 : slot === 'med' ? 6 : 4)
  return (
    <DeskShell accent="#94a3b8" className="flex flex-col">
      <DeskHeader
        icon={<FileText className="size-5" strokeWidth={2} />}
        title="Документы"
        accentColor="#94a3b8"
        right={<Link to="/dashboard/deals" className={DESK_HEADER_LINK_CLASS}>Сделки →</Link>}
      />
      <div className="min-h-0 flex-1 overflow-y-auto px-2.5 py-2">
        <ul className="space-y-1">
          {items.map((d) => (
            <li key={d.id} className="flex items-center justify-between gap-2 rounded-lg border border-[color:var(--workspace-row-border)] bg-[var(--workspace-row-bg)] px-2.5 py-1.5">
              <p className="min-w-0 flex-1 truncate text-[12px] text-[color:var(--workspace-text)]">{d.label}</p>
              <span className="shrink-0 rounded px-1.5 py-px text-[10px] uppercase" style={{ color: d.color, border: `1px solid ${d.color}55` }}>
                {d.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </DeskShell>
  )
}
