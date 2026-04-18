import ModuleHub from '@/components/ModuleHub'
import { Wallet, BarChart3 } from 'lucide-react'

/** П. 5.13, 6.7 ТЗ — Финансы */
export default function FinanceHubPage() {
  return (
    <ModuleHub
      moduleIcon={<Wallet size={32} color="#c9a84c" />}
      moduleName="Финансы"
      sections={[
        {
          icon: <Wallet size={20} color="#c9a84c" />,
          title: 'Сделки и комиссии',
          description: 'Текущие сделки, этапы, суммы и комиссия агентства',
          route: '/dashboard/finance/panel',
        },
        {
          icon: <BarChart3 size={20} color="#c9a84c" />,
          title: 'Отчёт по сделкам',
          description: 'Сводка по закрытым сделкам, менеджерам и комиссии',
          route: '/dashboard/finance/report',
        },
      ]}
    />
  )
}
