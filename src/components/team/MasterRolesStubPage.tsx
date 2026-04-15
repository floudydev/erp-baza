import { DashboardShell } from '@/components/layout/DashboardShell'

export default function MasterRolesStubPage() {
  return (
    <DashboardShell>
      <section className="px-6 py-6">
        <h1 className="text-lg font-normal text-[color:var(--workspace-text)]">
          Условные мастер-роли
        </h1>
        <p className="mt-1 text-sm text-[color:var(--workspace-text-muted)]">
          Заглушка ролевого контура
        </p>
      </section>
      <div className="mx-6 rounded-xl border border-[var(--green-border)] bg-[var(--green-card)] p-5 text-sm text-[color:var(--workspace-text-muted)]">
        <p>
          Здесь будет конфигурация условных мастер-ролей и связанной статусной логики.
        </p>
        <p className="mt-2">
          Сейчас экран работает как UI-заглушка по согласованному scope.
        </p>
      </div>
    </DashboardShell>
  )
}
