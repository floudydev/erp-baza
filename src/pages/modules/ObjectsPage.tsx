import ModuleHub from '@/components/ModuleHub'
import { Building2, BarChart3 } from 'lucide-react'

/** П. 5.8, 6.4 ТЗ — Объекты вторичного рынка */
export default function ObjectsPage() {
  return (
    <ModuleHub
      moduleIcon={<Building2 size={32} color="#c9a84c" />}
      moduleName="Объекты вторичного рынка"
      sections={[
        {
          icon: <Building2 size={20} color="#c9a84c" />,
          title: 'Объекты вторичного рынка',
          description: 'Список объектов, карточки, фильтры, спрос, статусы',
          route: '/dashboard/objects/list',
        },
        {
          icon: <BarChart3 size={20} color="#c9a84c" />,
          title: 'Отчёт по объектам',
          description: 'Качество карточек, активность, экспозиция',
          route: '/dashboard/objects/report',
        },
      ]}
    />
  )
}
