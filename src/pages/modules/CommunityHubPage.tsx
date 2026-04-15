import ModuleHub from '@/components/ModuleHub'
import { Handshake, MessagesSquare, BarChart3 } from 'lucide-react'

/** П. 5.14, 6.8 ТЗ — Сообщество */
export default function CommunityHubPage() {
  return (
    <ModuleHub
      moduleIcon={<MessagesSquare size={32} color="#c9a84c" />}
      moduleName="Сообщество"
      sections={[
        {
          icon: <MessagesSquare size={20} color="#c9a84c" />,
          title: 'Сообщество',
          description: 'Участники, мероприятия, активность, лиды и сделки',
          route: '/dashboard/community/panel',
        },
        {
          icon: <Handshake size={20} color="#c9a84c" />,
          title: 'Партнёры сообщества',
          description: 'Каталог и управление партнёрской сетью',
          route: '/dashboard/partners/list',
        },
        {
          icon: <BarChart3 size={20} color="#c9a84c" />,
          title: 'Отчёт по сообществу',
          description: 'Рост, вовлечённость, динамика, результативность',
          route: '/dashboard/community/report',
        },
      ]}
    />
  )
}
