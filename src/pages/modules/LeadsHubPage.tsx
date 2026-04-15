import ModuleHub from '@/components/ModuleHub'
import { Users, Radio, FileBarChart, LayoutGrid } from 'lucide-react'

/** П. 5.4 ТЗ — Лиды: источники и распределение */
export default function LeadsHubPage() {
  return (
    <ModuleHub
      moduleIcon={<Users size={32} color="#c9a84c" />}
      moduleName="Лиды: источники и распределение"
      sections={[
        {
          icon: <LayoutGrid size={20} color="#c9a84c" />,
          title: 'Распределение лидов',
          description: 'Назначение, перегрузка, контроль скорости обработки',
          route: '/dashboard/leads/poker?distribution=1',
        },
        {
          icon: <Radio size={20} color="#c9a84c" />,
          title: 'Источники лидов',
          description: 'Маркетинговый контур, каналы, стоимость лида',
          route: '/dashboard/leads/sources',
        },
        {
          icon: <FileBarChart size={20} color="#c9a84c" />,
          title: 'Отчёт по лидам',
          description: 'Объём, конверсия, источники, динамика',
          route: '/dashboard/leads/report/general',
        },
      ]}
    />
  )
}
