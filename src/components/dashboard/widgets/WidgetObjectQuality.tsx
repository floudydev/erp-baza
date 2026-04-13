import { Link } from 'react-router-dom'
import { ClipboardCheck } from 'lucide-react'
import { DeskShell, DeskHeader, DeskKpi, DESK_HEADER_LINK_CLASS } from '../desk-shared'
import { mockProperties } from '@/components/management/my-properties/mock-data'
import type { WidgetSlot } from '@/config/widgets-config'

export function WidgetObjectQuality({ slot: _slot }: { slot: WidgetSlot }) {
  const all = mockProperties
  const noPhoto  = all.filter((p) => !p.photo).length
  const noPrice  = all.filter((p) => !p.price).length
  const incomplete = Math.max(0, Math.round(all.length * 0.18))
  const ok = all.length - noPhoto - noPrice - incomplete

  return (
    <DeskShell accent="#fb7185" className="flex flex-col">
      <DeskHeader
        icon={<ClipboardCheck className="size-5" strokeWidth={2} />}
        title="Качество объектов"
        accentColor="#fb7185"
        right={<Link to="/dashboard/objects/list" className={DESK_HEADER_LINK_CLASS}>База →</Link>}
      />
      <div className="min-h-0 flex-1 overflow-y-auto px-2.5 py-2">
        <div className="grid grid-cols-2 gap-1.5">
          <DeskKpi label="Без фото" value={String(noPhoto)} color="#f87171" />
          <DeskKpi label="Без цены" value={String(noPrice)} color="#fb923c" />
          <DeskKpi label="Неполные" value={String(incomplete)} color="#fbbf24" />
          <DeskKpi label="Качественных" value={String(Math.max(0, ok))} color="#4ade80" />
        </div>
      </div>
    </DeskShell>
  )
}
