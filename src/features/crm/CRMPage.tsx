import { lazy, Suspense, useEffect, useState } from 'react'
import { useAuth as useCrmAuth } from '@/features/crm/hooks/useAuth'
import LoginPage from '@/features/crm/components/LoginPage'
import '@/features/crm/styles/App.css'

const PageCrmFullDesign = lazy(() => import('@/features/crm/pages/crm/PageCrmFullDesign'))

/**
 * CRMPage — полноценная CRM из crm-code, встроенная в layout дашборда.
 * Рендерится ВНУТРИ текущего layout (через Outlet), без собственного BrowserRouter.
 * При отсутствии CRM-авторизации показывает CRM LoginPage.
 */
export default function CRMPage() {
  const { isAuthenticated, isLoading } = useCrmAuth()
  const [showCrm, setShowCrm] = useState(false)

  // Предзагрузка CRM-компонентов после авторизации
  useEffect(() => {
    if (isAuthenticated) {
      import('@/features/crm/pages/crm/PageCrmFullDesign')
      setShowCrm(true)
    }
  }, [isAuthenticated])

  if (isLoading) {
    return (
      <div className="flex min-h-0 flex-1 items-center justify-center bg-[var(--app-bg)]">
        <div className="text-center">
          <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-[var(--gold)] border-t-transparent" />
          <p className="text-sm text-[color:var(--app-text-muted)]">Загрузка CRM...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div id="crm-root">
        <LoginPage />
      </div>
    )
  }

  if (!showCrm) {
    return (
      <div id="crm-root">
        <div className="flex min-h-0 flex-1 items-center justify-center bg-[var(--app-bg)]">
          <div className="text-center">
            <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-[var(--gold)] border-t-transparent" />
            <p className="text-sm text-[color:var(--app-text-muted)]">Подготовка CRM...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div id="crm-root">
      <div className="crm-app min-h-0 flex-1 overflow-y-auto">
        <Suspense
          fallback={
            <div className="flex min-h-0 flex-1 items-center justify-center">
              <div className="text-center">
                <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-[var(--gold)] border-t-transparent" />
                <p className="text-sm text-[color:var(--app-text-muted)]">Загрузка CRM...</p>
              </div>
            </div>
          }
        >
          <PageCrmFullDesign />
        </Suspense>
      </div>
    </div>
  )
}
