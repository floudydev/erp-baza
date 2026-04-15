import ModuleHub from '@/components/ModuleHub'
import { Network, Building2, BarChart3 } from 'lucide-react'

/** П. 5.9, 5.10, 6.6 ТЗ — три панели MLS */
export default function MlsHubPage() {
  return (
    <ModuleHub
      moduleIcon={<Network size={32} color="#c9a84c" />}
      moduleName="MLS"
      sections={[
        {
          icon: <Building2 size={20} color="#c9a84c" />,
          title: 'MLS вторичного рынка',
          description: 'Объекты, партнёры, верификация, лиды, сделки',
          route: '/dashboard/mls/secondary',
        },
        {
          icon: <Network size={20} color="#c9a84c" />,
          title: 'MLS аренда',
          description: 'Объекты аренды, партнёры, верификация, скорость реакции',
          route: '/dashboard/mls/rent',
        },
        {
          icon: <BarChart3 size={20} color="#c9a84c" />,
          title: 'Отчёт по MLS',
          description: 'Сводная аналитика по MLS-направлениям, сети и партнёрам',
          route: '/dashboard/mls/reports/summary',
        },
      ]}
    />
  )
}
