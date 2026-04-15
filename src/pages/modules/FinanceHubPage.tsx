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
          title: 'Финансы',
          description: 'Доходы, расходы, комиссии, выплаты, задолженности',
          route: '/dashboard/finance/panel',
        },
        {
          icon: <BarChart3 size={20} color="#c9a84c" />,
          title: 'Отчёт по финансам',
          description: 'Прибыль, рентабельность, доход по направлениям',
          route: '/dashboard/finance/report',
        },
      ]}
    />
  )
}
