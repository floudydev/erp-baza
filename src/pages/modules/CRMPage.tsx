import ModuleHub from '@/components/ModuleHub'
import { LayoutGrid, Sparkles, FolderOpen, Briefcase, UserRound } from 'lucide-react'

/** П. 13.2 — подписи на плитках без слов «Панель управления» / «Отчёт». */
export default function CRMPage() {
  const sections = [
    {
      icon: <LayoutGrid size={20} color="#c9a84c" />,
      title: 'CRM',
      description: '',
      route: '/dashboard/leads/poker',
    },
    {
      icon: <Sparkles size={20} color="#c9a84c" />,
      title: 'Классическая CRM',
      description: '',
      externalUrl: 'https://crm.baza.sale/',
    },
    {
      icon: <FolderOpen size={20} color="#c9a84c" />,
      title: 'Документы',
      description: '',
      route: '/dashboard/crm/documents',
    },
    {
      icon: <Briefcase size={20} color="#c9a84c" />,
      title: 'Отчёт по сделкам',
      description: '',
      route: '/dashboard/deals/report',
    },
    {
      icon: <UserRound size={20} color="#c9a84c" />,
      title: 'Отчёт по менеджеру / команде / KPI',
      description: '',
      route: '/dashboard/reports/manager',
    },
  ]

  return (
    <ModuleHub
      moduleIcon={<LayoutGrid size={32} color="#c9a84c" />}
      moduleName="CRM"
      sections={sections}
    />
  )
}
