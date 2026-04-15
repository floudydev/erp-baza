import ModuleHub from '@/components/ModuleHub'
import {
  Building2,
  CalendarCheck,
  FileCheck2,
  Landmark,
  BarChart3,
} from 'lucide-react'

/** П. 5.5–5.7, 6.5 ТЗ — Первичный рынок */
export default function NewBuildingsHubPage() {
  return (
    <ModuleHub
      moduleIcon={<Landmark size={32} color="#c9a84c" />}
      moduleName="Новостройки"
      sections={[
        {
          icon: <Building2 size={20} color="#c9a84c" />,
          title: 'Объекты, комиссии и партнёры первичного рынка',
          description: 'Проекты, лоты, комиссии, партнёры первички',
          route: '/dashboard/new-buildings/objects',
        },
        {
          icon: <CalendarCheck size={20} color="#c9a84c" />,
          title: 'Брони',
          description: 'Сроки, статусы, объект, клиент, ответственный',
          route: '/dashboard/bookings',
        },
        {
          icon: <FileCheck2 size={20} color="#c9a84c" />,
          title: 'Регистрация клиента у застройщика',
          description: 'Форма заявки, реестр и этапы; дальше бронь и отчёт по первичке',
          route: '/dashboard/new-buildings/registration',
        },
        {
          icon: <BarChart3 size={20} color="#c9a84c" />,
          title: 'Отчёт по первичному рынку',
          description: 'Эффективность проектов, комиссии, партнёры',
          route: '/dashboard/new-buildings/report-partners',
        },
      ]}
    />
  )
}
