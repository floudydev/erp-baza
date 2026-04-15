import ModuleHub from '@/components/ModuleHub'
import { Users, BarChart3, ShieldCheck, Target } from 'lucide-react'

/** П. 5.11, 6.3 ТЗ — Команда */
export default function TeamPage() {
  return (
    <ModuleHub
      moduleIcon={<Users size={32} color="#c9a84c" />}
      moduleName="Команда"
      sections={[
        {
          icon: <Users size={20} color="#c9a84c" />,
          title: 'Команда',
          description: 'Сотрудники, роли, структура, нагрузка, доступы',
          route: '/dashboard/team/org',
        },
        {
          icon: <Target size={20} color="#c9a84c" />,
          title: 'Планы менеджеров',
          description: 'Установка целевых показателей: выручка, лиды, сделки, активности',
          route: '/dashboard/team/plans',
        },
        {
          icon: <BarChart3 size={20} color="#c9a84c" />,
          title: 'Отчёт по менеджеру / команде / KPI',
          description: 'KPI, план/факт, рейтинг, дисциплина',
          route: '/dashboard/reports/team',
        },
        {
          icon: <ShieldCheck size={20} color="#c9a84c" />,
          title: 'Условные мастер-роли',
          description: 'Мастер MLS, мастер первички, мастер сообщества',
          route: '/dashboard/team/master-roles',
        },
      ]}
    />
  )
}
