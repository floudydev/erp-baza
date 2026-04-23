# Навигационные панели CRM — Код для вставки в crm-code

> Этот файл содержит полный код двух навигационных панелей из основного проекта (`agencynew/src`) для переноса в CRM-проект (`crm-code/src`).

---

## Панель 1: Левый Rail (Sidebar) — `DashboardAppRail`

**Источник:** `agencynew/src/components/layout/DashboardAppRail.tsx`
**Назначение:** Левая боковая панель с логотипом, навигацией по разделам (Рабочий стол, CRM, Лиды, Новостройки, Объекты, MLS, Команда, Обучение, Финансы, Сообщество), кнопками Настройки и Выйти. Сворачивается/разворачивается.

### Зависимости (нужны в crm-code):

| Зависимость | Путь в agencynew | Что делает |
|---|---|---|
| `useAgencyBranding` | `@/hooks/useAgencyBranding` | Возвращает `{ name: string }` — название продукта |
| `useAuth` | `@/context/AuthContext` | `{ currentUser, logout }` — авторизация |
| `useSidebarRail` | `@/context/SidebarRailContext` | `{ railCollapsed, toggleRail }` — состояние сворачивания |
| `useTheme` | `@/hooks/useTheme` | `{ theme }` — 'light' или 'dark' |
| `getVisibleDashboardRailItems` | `@/config/dashboard-rail` | Фильтрует пункты rail по роли |
| `isDashboardRailItemActive` | `@/config/dashboard-rail` | Проверяет активный пункт |
| `roleCanAccessSettingsHub` | `@/config/dashboard-rail` | Проверка доступа к настройкам |
| `cn` | `@/lib/utils` | Утилита clsx/tailwind-merge |
| `lucide-react` | npm | Иконки: Settings, LogOut, PanelLeftClose, PanelLeft |
| `react-router-dom` | npm | Link, useLocation, useNavigate |

### Код DashboardAppRail.tsx:

```tsx
import { useMemo } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Settings, LogOut, PanelLeftClose, PanelLeft } from 'lucide-react'
import { useAgencyBranding } from '@/hooks/useAgencyBranding'
import { useAuth } from '@/context/AuthContext'
import { cn } from '@/lib/utils'
import { useSidebarRail } from '@/context/SidebarRailContext'
import { useTheme } from '@/hooks/useTheme'
import {
  getVisibleDashboardRailItems,
  isDashboardRailItemActive,
  roleCanAccessSettingsHub,
} from '@/config/dashboard-rail'

const RAIL_EXPANDED_W = 'w-[min(100%,288px)]'
const RAIL_COLLAPSED_W = 'w-[72px]'
const RAIL_ICON = 'size-[22px] shrink-0'

export function DashboardAppRail() {
  const navigate = useNavigate()
  const location = useLocation()
  const { currentUser, logout } = useAuth()
  const branding = useAgencyBranding()
  const { railCollapsed, toggleRail } = useSidebarRail()
  const { theme } = useTheme()
  const isLight = theme === 'light'

  const railItems = useMemo(
    () => getVisibleDashboardRailItems(currentUser?.role ?? 'manager'),
    [currentUser?.role],
  )
  const canSettingsHub = roleCanAccessSettingsHub(currentUser?.role ?? 'manager')

  const productTitle = branding.name || 'Sovereign Analyst'

  const linkBase = cn(
    'group flex min-w-0 font-sans text-[13px] font-normal leading-snug tracking-tight transition-colors duration-150',
    railCollapsed ? 'items-center justify-center px-0 py-2.5' : 'items-start gap-3 px-4 py-2.5',
  )

  return (
    <aside
      className={cn(
        'z-50 flex h-screen min-h-0 shrink-0 flex-col border-r bg-[var(--rail-bg)] py-3 transition-[width] duration-200 ease-out',
        isLight
          ? 'border-[var(--green-border)] shadow-sm'
          : 'border-emerald-900/20 shadow-[inset_-1px_0_0_rgba(201,168,76,0.1),30px_0_30px_rgba(0,17,13,0.4)]',
        railCollapsed ? RAIL_COLLAPSED_W : RAIL_EXPANDED_W,
      )}
    >
      <div className={cn('shrink-0', railCollapsed ? 'mb-2 px-2' : 'mb-3 px-4')}>
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={toggleRail}
            title={railCollapsed ? 'Развернуть меню' : 'Свернуть'}
            aria-expanded={!railCollapsed}
            className={cn(
              'flex items-center rounded-lg border px-2.5 py-2 transition-colors',
              isLight
                ? 'border-slate-200 bg-slate-100 text-slate-600 hover:border-[var(--gold)]/50 hover:text-slate-900'
                : 'border-emerald-900/30 bg-[var(--rail-surface)] text-emerald-100/75 hover:border-[color:var(--rail-active-border)] hover:text-[color:var(--rail-active-fg)]',
              railCollapsed ? 'justify-center' : 'gap-2.5',
            )}
          >
            {railCollapsed ? (
              <PanelLeft className={RAIL_ICON} strokeWidth={2} />
            ) : (
              <>
                <PanelLeftClose className="size-5 shrink-0" strokeWidth={2} />
                <span className="text-xs font-normal">Свернуть</span>
              </>
            )}
          </button>

          {!railCollapsed ? (
            <div className="flex items-center gap-2.5 pt-0.5">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-[var(--gold)]">
                <span className="text-sm font-normal text-[color:var(--hub-tile-icon-hover-fg)]">{productTitle.slice(0, 2).toUpperCase()}</span>
              </div>
              <div className="min-w-0">
                <h1 className="line-clamp-2 min-w-0 break-words text-base font-normal tracking-tight text-[color:var(--rail-product-title)] [overflow-wrap:anywhere]">
                  {productTitle}
                </h1>
                <p className="flex items-baseline gap-0.5 truncate">
                  <span className="text-[15px] font-normal tracking-wide text-[color:var(--app-text-muted)]">BAZA</span>
                  <span className="text-[11px] font-normal text-[color:var(--app-text-muted)]">.sale</span>
                </p>
              </div>
            </div>
          ) : (
            <div className="flex justify-center pt-0.5">
              <div
                className="flex size-9 items-center justify-center rounded-md bg-[var(--gold)]"
                title={productTitle}
              >
                <span className="text-xs font-normal text-[color:var(--hub-tile-icon-hover-fg)]">{productTitle.slice(0, 2).toUpperCase()}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <nav
        className="flex min-h-0 flex-1 flex-col gap-0 overflow-y-auto overflow-x-hidden px-0 overscroll-contain [-webkit-overflow-scrolling:touch]"
        aria-label="Разделы"
      >
        {railItems.map((item) => {
          const Icon = item.icon
          const active = isDashboardRailItemActive(location.pathname, item)
          return (
            <Link
              key={item.id}
              to={item.to}
              title={railCollapsed ? item.label : undefined}
              className={cn(
                linkBase,
                'relative',
                railCollapsed && 'overflow-hidden',
                active
                  ? cn(
                      'text-[color:var(--rail-active-fg)]',
                      isLight ? 'bg-[var(--nav-item-bg-active)]' : 'bg-emerald-900/35',
                    )
                  : cn(
                      isLight
                        ? 'text-[color:var(--nav-item-text)] hover:bg-slate-100 hover:text-slate-900'
                        : 'text-emerald-100/70 hover:bg-emerald-900/25 hover:text-emerald-50',
                    ),
              )}
            >
              {active ? (
                <span
                  className="pointer-events-none absolute top-0 bottom-0 left-0 z-[1] w-[3px] bg-[color:var(--rail-active-border)]"
                  aria-hidden
                />
              ) : null}
              <Icon
                className={cn(RAIL_ICON, 'relative z-[2] shrink-0', !railCollapsed && 'mt-0.5')}
                strokeWidth={active ? 2.25 : 2}
              />
              {!railCollapsed && (
                <span className="relative z-[2] min-w-0 flex-1 break-words hyphens-auto leading-tight [overflow-wrap:anywhere] line-clamp-4">
                  {item.label}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      <div className={cn('mt-auto shrink-0 border-t pt-2', isLight ? 'border-[var(--green-border)]' : 'border-emerald-900/25', railCollapsed ? 'px-2' : 'px-4')}>
        {canSettingsHub && (
          <button
            type="button"
            onClick={() => navigate('/dashboard/settings-hub')}
            title="Настройки"
            className={cn(
              'flex w-full items-center rounded-lg py-2.5 font-sans text-[13px] font-normal transition-colors',
              isLight
                ? 'text-[color:var(--nav-item-text)] hover:bg-slate-100 hover:text-slate-900'
                : 'text-emerald-100/70 hover:bg-emerald-900/25 hover:text-emerald-50',
              railCollapsed ? 'justify-center' : 'gap-3 px-1',
            )}
          >
            <Settings className={RAIL_ICON} strokeWidth={2} />
            {!railCollapsed && 'Настройки'}
          </button>
        )}

        <div className={cn('mt-2', railCollapsed ? 'flex justify-center' : '')}>
          <button
            type="button"
            title="Выйти"
            onClick={() => {
              logout()
              navigate('/')
            }}
            className={cn(
              'flex items-center rounded-md transition-colors hover:text-[color:var(--theme-accent-link)]',
              isLight ? 'text-slate-500 hover:bg-slate-100' : 'text-emerald-100/45 hover:bg-emerald-900/25',
              railCollapsed ? 'justify-center p-1.5' : 'w-full gap-2 px-2 py-2 text-[13px] font-normal',
            )}
          >
            <LogOut className="size-5" />
            {!railCollapsed && 'Выйти'}
          </button>
        </div>
      </div>
    </aside>
  )
}
```

---

## Панель 2: Верхний Header — `DashboardTopHeader`

**Источник:** `agencynew/src/components/layout/DashboardTopHeader.tsx`
**Назначение:** Верхняя панель с кнопкой «Назад», переключателем экранов 1/2 (на рабочем столе), кнопкой AI, ссылкой Marketplace, уведомлениями, кнопкой добавления рабочего пространства и аватаром профиля.

### Зависимости (нужны в crm-code):

| Зависимость | Путь в agencynew | Что делает |
|---|---|---|
| `useAuth` | `@/context/AuthContext` | `{ currentUser }` — имя, роль, аватар |
| `useTheme` | `@/hooks/useTheme` | `{ theme }` — 'light' или 'dark' |
| `useWorkspaceDeskScreen` | `@/context/WorkspaceDeskScreenContext` | `{ activeScreen, setActiveScreen }` — экран 1/2 |
| `WorkspaceAddButton` | `@/components/dashboard/WorkspaceAddButton` | Кнопка «+» рабочего пространства |
| `DashboardBackButton` | `@/components/layout/DashboardBackButton` | Кнопка «Назад» |
| `isDashboardPathAllowedForRole` | `@/config/dashboard-rail` | Проверка доступа по роли |
| `roleCanAccessSettingsHub` | `@/config/dashboard-rail` | Проверка доступа к настройкам |
| `DASHBOARD_NOTIFICATIONS_PREVIEW` | `@/data/home-workspace-mock` | Моковые уведомления |
| `cn` | `@/lib/utils` | Утилита clsx/tailwind-merge |
| `lucide-react` | npm | Bell, Sparkles |
| `react-router-dom` | npm | Link, useLocation |
| `@/components/ui/dialog` | shadcn/ui | Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription |
| `@/components/ui/dropdown-menu` | shadcn/ui | DropdownMenu и компоненты |

### Код DashboardTopHeader.tsx:

```tsx
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Bell, Sparkles } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { WorkspaceAddButton } from '@/components/dashboard/WorkspaceAddButton'
import { DashboardBackButton } from '@/components/layout/DashboardBackButton'
import { isDashboardPathAllowedForRole, roleCanAccessSettingsHub } from '@/config/dashboard-rail'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { DASHBOARD_NOTIFICATIONS_PREVIEW } from '@/data/home-workspace-mock'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/utils'
import { useWorkspaceDeskScreen } from '@/context/WorkspaceDeskScreenContext'

/** Прямая ссылка на витрину (п. 5 ТЗ). */
const MARKETPLACE_HREF = 'https://baza.sale'

/** Сквозной верхний бар: AI, Marketplace, уведомления, быстрые действия, профиль. */
export function DashboardTopHeader() {
  const [aiOpen, setAiOpen] = useState(false)
  const location = useLocation()
  const { activeScreen, setActiveScreen } = useWorkspaceDeskScreen()
  const { currentUser } = useAuth()
  const { theme } = useTheme()
  const isLight = theme === 'light'
  const userName = currentUser?.name ?? 'Пользователь'
  const role = currentUser?.role ?? 'manager'
  const profileTo = roleCanAccessSettingsHub(role) ? '/dashboard/settings-hub' : '/dashboard/settings/info'
  const profileTitle = roleCanAccessSettingsHub(role)
    ? `${userName} — настройки`
    : `${userName} — профиль и новости`
  const canInfo = isDashboardPathAllowedForRole('/dashboard/settings/info', role)
  const initials =
    userName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) || 'П'

  const isDeskHome =
    location.pathname === '/dashboard' || location.pathname === '/dashboard/'

  const btn = cn(
    'inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-3 py-2 text-[13px] font-normal transition-colors',
    isLight
      ? 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
      : 'text-emerald-100/85 hover:bg-emerald-900/35 hover:text-emerald-50',
  )

  const iconBtn = cn(btn, 'min-w-10 px-0 sm:px-3')

  /** Та же поверхность, что у выпадающих панелей хедера — единый приподнятый слой. */
  const headerPopoverSurface = cn(
    isLight
      ? 'border-slate-200/90 bg-white text-slate-800 shadow-lg'
      : 'border-[color:var(--dropdown-border)] bg-[var(--dropdown-bg)] text-[color:var(--dropdown-text)] shadow-[var(--dropdown-shadow)]',
  )

  const notifPanelClass = cn(
    'w-[min(100vw-2rem,22rem)] max-h-[min(72vh,26rem)] overflow-hidden rounded-lg border p-0',
    headerPopoverSurface,
  )

  const notifMuted = isLight ? 'text-slate-500' : 'text-[color:var(--dropdown-text-muted)]'

  return (
    <header
      className={cn(
        'sticky top-0 z-40 flex min-h-[52px] shrink-0 items-center gap-2 px-3 py-2 sm:gap-3 sm:px-4',
        isLight
          ? 'bg-white/92 backdrop-blur-md'
          : 'bg-[color-mix(in_srgb,var(--app-bg)_92%,transparent)] backdrop-blur-md',
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <DashboardBackButton />
      </div>

      {isDeskHome ? (
        <div
          className="flex shrink-0 items-center gap-1 sm:gap-1.5"
          role="tablist"
          aria-label="Экран рабочего стола"
        >
          <span
            className={cn(
              'hidden text-[11px] font-normal uppercase tracking-wide lg:inline',
              isLight ? 'text-slate-500' : 'text-emerald-100/55',
            )}
          >
            Экран
          </span>
          {([1, 2] as const).map((n) => (
            <button
              key={n}
              type="button"
              role="tab"
              aria-selected={activeScreen === n}
              onClick={() => setActiveScreen(n)}
              className={cn(
                'flex size-9 min-h-9 min-w-9 items-center justify-center rounded-lg border text-[14px] font-normal transition-colors sm:size-10 sm:min-h-10 sm:min-w-10',
                activeScreen === n
                  ? isLight
                    ? 'border-amber-400/55 bg-amber-100/70 text-slate-900'
                    : 'border-[color:color-mix(in_srgb,var(--gold)_60%,transparent)] bg-[color-mix(in_srgb,var(--gold)_18%,transparent)] text-emerald-50'
                  : isLight
                    ? 'border-slate-200/90 text-slate-500 hover:bg-slate-100 hover:text-slate-800'
                    : 'border-emerald-800/45 text-emerald-100/65 hover:bg-emerald-900/35 hover:text-emerald-50',
              )}
            >
              {n}
            </button>
          ))}
        </div>
      ) : null}

      <nav
        className="flex shrink-0 flex-wrap items-center justify-end gap-1 sm:gap-2"
        aria-label="Панель управления"
      >
        <button
          type="button"
          className={cn(
            btn,
            'min-h-10 gap-2 px-3.5 py-2 text-[13px] font-normal',
            'ring-1 ring-transparent hover:ring-[color-mix(in_srgb,var(--gold)_42%,transparent)]',
          )}
          title="AI — быстрые сценарии"
          aria-label="AI — быстрые сценарии"
          aria-haspopup="dialog"
          aria-expanded={aiOpen}
          onClick={() => setAiOpen(true)}
        >
          <Sparkles className="size-[22px] shrink-0 text-[color:var(--gold)]" strokeWidth={2} />
          <span>AI</span>
        </button>

        <a
          href={MARKETPLACE_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-[var(--section-cta-radius)] px-3.5 py-2 text-[13px] font-light uppercase text-[#d4f5c4] transition-[filter,transform] hover:brightness-110 active:scale-[0.98]',
            'bg-[var(--corporate-green)] shadow-sm shadow-black/20',
            'tracking-[0.26em]',
          )}
          title="Перейти на baza.sale"
          aria-label="Marketplace — baza.sale"
        >
          Marketplace
        </a>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className={iconBtn}
              title="Уведомления"
              aria-label="Уведомления"
            >
              <Bell className="size-[18px]" strokeWidth={2} />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" sideOffset={8} className={notifPanelClass}>
            <DropdownMenuLabel className="px-3 py-2 text-[13px] font-normal">
              Уведомления
            </DropdownMenuLabel>
            <div className="max-h-[min(52vh,18rem)] overflow-y-auto px-1 pb-1">
              {DASHBOARD_NOTIFICATIONS_PREVIEW.slice(0, 5).map((n) => (
                <DropdownMenuItem
                  key={n.id}
                  className={cn(
                    'mb-0.5 cursor-default flex flex-col items-start gap-0.5 rounded-md py-2.5 whitespace-normal',
                    isLight ? 'focus:bg-slate-100' : 'focus:bg-emerald-950/50',
                  )}
                  onSelect={(e) => e.preventDefault()}
                >
                  <span className="text-[13px] font-normal leading-snug">{n.title}</span>
                  <span className={cn('text-[11px] leading-snug', notifMuted)}>{n.body}</span>
                  <span className={cn('text-[10px]', notifMuted)}>{n.time}</span>
                </DropdownMenuItem>
              ))}
            </div>
            <DropdownMenuSeparator className={isLight ? 'bg-slate-200' : 'bg-emerald-800/40'} />
            {canInfo ? (
              <DropdownMenuItem asChild className="cursor-pointer font-normal">
                <Link to="/dashboard/settings/info">Все в разделе «Инфо»…</Link>
              </DropdownMenuItem>
            ) : (
              <p className={cn('px-2 py-2 text-center text-[11px]', notifMuted)}>
                Полный список — в разделе «Инфо» (нет доступа по роли).
              </p>
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        <WorkspaceAddButton variant="header" className="shrink-0" />

        <Link
          to={profileTo}
          className={cn(
            'flex size-10 shrink-0 items-center justify-center rounded-full border text-xs font-normal transition-colors',
            isLight
              ? 'border-slate-200 bg-slate-100 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
              : 'border-emerald-800/50 bg-emerald-950/40 text-emerald-100 hover:border-[color:var(--gold)]/40 hover:bg-emerald-900/30',
          )}
          title={profileTitle}
          aria-label={roleCanAccessSettingsHub(role) ? 'Профиль и настройки' : 'Профиль, раздел Инфо'}
        >
          {currentUser?.avatarUrl ? (
            <img
              src={currentUser.avatarUrl}
              alt=""
              className="size-full rounded-full object-cover"
            />
          ) : (
            initials
          )}
        </Link>
      </nav>

      <Dialog open={aiOpen} onOpenChange={setAiOpen}>
        <DialogContent
          showCloseButton
          className={cn(
            'gap-0 overflow-hidden border p-0 sm:max-w-md',
            headerPopoverSurface,
          )}
        >
          <div className="flex gap-3 px-4 pb-4 pt-4 pr-14 sm:pr-16">
            <div
              className={cn(
                'flex size-11 shrink-0 items-center justify-center rounded-xl border',
                'border-[color:var(--hub-tile-icon-border)] bg-[var(--hub-tile-icon-bg)] text-[color:var(--hub-tile-icon-fg)]',
              )}
            >
              <Sparkles className="size-5" strokeWidth={2} />
            </div>
            <DialogHeader className="min-w-0 flex-1 space-y-2 text-left">
              <DialogTitle className="text-[1.05rem] font-normal uppercase leading-tight tracking-[0.05em] text-[color:var(--theme-accent-heading)]">
                AI-ассистент
              </DialogTitle>
              <DialogDescription className="text-[13px] leading-relaxed text-[color:var(--hub-body)]">
                Сейчас доступны быстрые переходы в ключевые разделы. Диалог с моделью по сделкам, лидам и документам
                подключается при готовности API.
              </DialogDescription>
            </DialogHeader>
          </div>
          <div className="flex flex-col gap-2 border-t border-[color:var(--workspace-row-border)] px-4 py-4">
            <p className="text-[11px] font-normal uppercase tracking-wide text-[color:var(--app-text-subtle)]">
              Быстрый переход
            </p>
            <div className="flex flex-col gap-2">
              <Link
                to="/dashboard/leads/poker"
                onClick={() => setAiOpen(false)}
                className="rounded-lg border border-[color:var(--workspace-row-border)] bg-[var(--workspace-row-bg)] px-3 py-2.5 text-[13px] font-normal text-[color:var(--workspace-text)] transition-colors hover:border-[color:color-mix(in_srgb,var(--gold)_40%,transparent)]"
              >
                Лиды и воронка
              </Link>
              <Link
                to="/dashboard/deals"
                onClick={() => setAiOpen(false)}
                className="rounded-lg border border-[color:var(--workspace-row-border)] bg-[var(--workspace-row-bg)] px-3 py-2.5 text-[13px] font-normal text-[color:var(--workspace-text)] transition-colors hover:border-[color:color-mix(in_srgb,var(--gold)_40%,transparent)]"
              >
                Сделки
              </Link>
              <Link
                to="/dashboard/objects/list"
                onClick={() => setAiOpen(false)}
                className="rounded-lg border border-[color:var(--workspace-row-border)] bg-[var(--workspace-row-bg)] px-3 py-2.5 text-[13px] font-normal text-[color:var(--workspace-text)] transition-colors hover:border-[color:color-mix(in_srgb,var(--gold)_40%,transparent)]"
              >
                Объекты
              </Link>
            </div>
            <label className="mt-1 text-[11px] text-[color:var(--app-text-subtle)]">
              <span className="mb-1 block">Запрос ассистенту (скоро)</span>
              <textarea
                readOnly
                rows={2}
                placeholder="Например: кратко по сделке deal-12…"
                className="w-full resize-none rounded-md border border-[color:var(--workspace-row-border)] bg-[color-mix(in_srgb,var(--app-bg)_88%,transparent)] px-2 py-1.5 text-[12px] text-[color:var(--workspace-text-muted)] outline-none"
              />
            </label>
          </div>
        </DialogContent>
      </Dialog>
    </header>
  )
}
```

---

## Вспомогательные файлы (обязательные зависимости)

### 1. `config/dashboard-rail.tsx` — Конфигурация пунктов левого rail

```tsx
import type { LucideIcon } from 'lucide-react'
import {
  LayoutDashboard,
  UserCog,
  CreditCard,
  Landmark,
  Building2,
  Building,
  Handshake,
  GraduationCap,
  Wallet,
  MessagesSquare,
} from 'lucide-react'
import type { UserRole } from '@/types/auth'

export type DashboardRailItem = {
  id: string
  label: string
  to: string
  icon: LucideIcon
  end?: true
  match?: (p: string) => boolean
}

export const DASHBOARD_RAIL_ITEMS: DashboardRailItem[] = [
  { id: 'desk', label: 'Рабочий стол', to: '/dashboard', icon: LayoutDashboard, end: true },
  {
    id: 'crm',
    label: 'CRM',
    to: '/dashboard/crm',
    icon: CreditCard,
    match: (p) =>
      p.startsWith('/dashboard/crm') ||
      p.startsWith('/dashboard/leads/poker') ||
      p.startsWith('/dashboard/clients') ||
      p.startsWith('/dashboard/deals') ||
      p.startsWith('/dashboard/tasks'),
  },
  {
    id: 'leads',
    label: 'Лиды',
    to: '/dashboard/leads-hub',
    icon: UserCog,
    match: (p) =>
      p.startsWith('/dashboard/leads-hub') ||
      (p.startsWith('/dashboard/leads') && !p.startsWith('/dashboard/leads/poker')),
  },
  {
    id: 'newbuild',
    label: 'Новостройки',
    to: '/dashboard/new-buildings',
    icon: Landmark,
    match: (p) => p.startsWith('/dashboard/new-buildings') || p.startsWith('/dashboard/bookings'),
  },
  {
    id: 'secondary',
    label: 'Объекты вторичного рынка',
    to: '/dashboard/objects',
    icon: Building2,
    match: (p) => p.startsWith('/dashboard/objects'),
  },
  {
    id: 'mls',
    label: 'MLS',
    to: '/dashboard/mls',
    icon: Handshake,
    match: (p) => p.startsWith('/dashboard/mls'),
  },
  {
    id: 'team',
    label: 'Команда',
    to: '/dashboard/team',
    icon: Building,
    match: (p) => p.startsWith('/dashboard/team'),
  },
  {
    id: 'learning',
    label: 'Обучение и база знаний',
    to: '/dashboard/learning',
    icon: GraduationCap,
    match: (p) => p.startsWith('/dashboard/learning') || p.startsWith('/dashboard/lms'),
  },
  { id: 'finance', label: 'Финансы', to: '/dashboard/finance', icon: Wallet, match: (p) => p.startsWith('/dashboard/finance') },
  {
    id: 'community',
    label: 'Сообщество',
    to: '/dashboard/community',
    icon: MessagesSquare,
    match: (p) =>
      p.startsWith('/dashboard/community') || p.startsWith('/dashboard/partners'),
  },
]

/** Роли, которым доступен Settings Hub. */
const SETTINGS_HUB_ROLES: readonly UserRole[] = ['admin', 'owner', 'head_of_sales'] as const

export function roleCanAccessSettingsHub(role: UserRole): boolean {
  return (SETTINGS_HUB_ROLES as readonly string[]).includes(role)
}

/** Фильтрация пунктов rail по роли. */
export function getVisibleDashboardRailItems(role: UserRole): DashboardRailItem[] {
  // Все пункты видны всем ролям (настроить при необходимости)
  return DASHBOARD_RAIL_ITEMS
}

/** Проверка активного пункта rail по pathname. */
export function isDashboardRailItemActive(pathname: string, item: DashboardRailItem): boolean {
  if (item.end) return pathname === item.to || pathname === item.to + '/'
  if (item.match) return item.match(pathname)
  return pathname === item.to || pathname.startsWith(item.to + '/')
}

/** Проверка доступа к пути по роли. */
export function isDashboardPathAllowedForRole(_path: string, _role: UserRole): boolean {
  return true
}
```

### 2. `context/SidebarRailContext.tsx` — Контекст сворачивания rail

```tsx
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

const STORAGE_KEY = 'agency-new.sidebar-rail-collapsed'

function readStoredCollapsed(): boolean {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY)
    if (v === '1' || v === 'true') return true
    if (v === '0' || v === 'false') return false
  } catch { /* ignore */ }
  return false
}

function writeStoredCollapsed(collapsed: boolean) {
  try {
    window.localStorage.setItem(STORAGE_KEY, collapsed ? '1' : '0')
  } catch { /* ignore */ }
}

type SidebarRailContextValue = {
  railCollapsed: boolean
  toggleRail: () => void
  expandRail: () => void
  collapseRail: () => void
}

const SidebarRailContext = createContext<SidebarRailContextValue | null>(null)

export function SidebarRailProvider({ children }: { children: ReactNode }) {
  const [railCollapsed, setRailCollapsed] = useState(readStoredCollapsed)

  const toggleRail = useCallback(() => {
    setRailCollapsed((prev) => {
      const next = !prev
      writeStoredCollapsed(next)
      return next
    })
  }, [])

  const expandRail = useCallback(() => {
    setRailCollapsed(false)
    writeStoredCollapsed(false)
  }, [])

  const collapseRail = useCallback(() => {
    setRailCollapsed(true)
    writeStoredCollapsed(true)
  }, [])

  const value = useMemo(
    () => ({ railCollapsed, toggleRail, expandRail, collapseRail }),
    [railCollapsed, toggleRail, expandRail, collapseRail],
  )

  return <SidebarRailContext.Provider value={value}>{children}</SidebarRailContext.Provider>
}

export function useSidebarRail(): SidebarRailContextValue {
  const ctx = useContext(SidebarRailContext)
  if (!ctx) throw new Error('useSidebarRail must be used within SidebarRailProvider')
  return ctx
}
```

### 3. `context/WorkspaceDeskScreenContext.tsx` — Контекст экранов 1/2

```tsx
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

export type WorkspaceDeskScreen = 1 | 2

type Value = {
  activeScreen: WorkspaceDeskScreen
  setActiveScreen: (screen: WorkspaceDeskScreen) => void
}

const WorkspaceDeskScreenContext = createContext<Value | null>(null)

export function WorkspaceDeskScreenProvider({ children }: { children: ReactNode }) {
  const [activeScreen, setActiveScreenState] = useState<WorkspaceDeskScreen>(1)
  const setActiveScreen = useCallback((screen: WorkspaceDeskScreen) => {
    setActiveScreenState(screen)
  }, [])
  const value = useMemo(() => ({ activeScreen, setActiveScreen }), [activeScreen, setActiveScreen])
  return <WorkspaceDeskScreenContext.Provider value={value}>{children}</WorkspaceDeskScreenContext.Provider>
}

export function useWorkspaceDeskScreen(): Value {
  const ctx = useContext(WorkspaceDeskScreenContext)
  if (ctx) return ctx
  return {
    activeScreen: 1,
    setActiveScreen: () => {},
  }
}
```

### 4. `lib/utils.ts` — Утилита cn

```ts
import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

---

## CSS-переменные (добавить в App.css или index.css crm-code)

```css
:root {
  /* Rail */
  --rail-bg: #f8faf9;
  --rail-surface: #0a2b1f;
  --rail-product-title: #e8f5e9;
  --rail-active-fg: #1b5e20;
  --rail-active-border: #4caf50;
  --nav-item-text: #374151;
  --nav-item-bg-active: #e8f5e9;

  /* Gold accent */
  --gold: #c9a84c;
  --gold-dark: #a8893d;

  /* Hub tiles */
  --hub-tile-icon-hover-fg: #ffffff;
  --hub-tile-icon-border: rgba(0,0,0,0.1);
  --hub-tile-icon-bg: rgba(0,0,0,0.05);
  --hub-tile-icon-fg: #374151;
  --hub-body: #374151;

  /* Dropdown */
  --dropdown-border: rgba(255,255,255,0.1);
  --dropdown-bg: #1a2e25;
  --dropdown-text: #e8f5e9;
  --dropdown-text-muted: rgba(232,245,233,0.6);
  --dropdown-shadow: 0 8px 32px rgba(0,0,0,0.3);

  /* Workspace */
  --workspace-row-border: rgba(0,0,0,0.08);
  --workspace-row-bg: #f9fafb;
  --workspace-text: #1f2937;
  --workspace-text-muted: #6b7280;

  /* Theme */
  --theme-accent-heading: #1b5e20;
  --theme-accent-link: #2e7d32;
  --app-text: #1f2937;
  --app-text-muted: #6b7280;
  --app-text-subtle: #9ca3af;
  --app-bg: #f0f7f2;
  --green-border: #d1e7d5;
  --corporate-green: #2e7d32;
  --section-cta-radius: 8px;
}
```

---

## ИНСТРУКЦИЯ ДЛЯ ИИ — Вставка навигационных панелей в crm-code

### Шаг 1: Создать/обновить файлы в `crm-code/src/`

1. **`src/components/layout/DashboardAppRail.tsx`** — скопировать код «Панель 1: Левый Rail» выше
2. **`src/components/layout/DashboardTopHeader.tsx`** — скопировать код «Панель 2: Верхний Header» выше
3. **`src/config/dashboard-rail.tsx`** — скопировать код из раздела «Вспомогательные файлы → 1»
4. **`src/context/SidebarRailContext.tsx`** — скопировать код из раздела «Вспомогательные файлы → 2»
5. **`src/context/WorkspaceDeskScreenContext.tsx`** — скопировать код из раздела «Вспомогательные файлы → 3»
6. **`src/lib/utils.ts`** — скопировать код из раздела «Вспомогательные файлы → 4» (если ещё нет)

### Шаг 2: Добавить CSS-переменные

Добавить блок CSS-переменных (из раздела «CSS-переменные» выше) в `crm-code/src/App.css` или `crm-code/src/index.css` внутри `:root { ... }`.

### Шаг 3: Установить зависимости

```bash
cd crm-code
npm install clsx tailwind-merge lucide-react
```

### Шаг 4: Обернуть приложение в провайдеры

В `crm-code/src/main.tsx` или `crm-code/src/App.tsx` обернуть приложение:

```tsx
import { SidebarRailProvider } from '@/context/SidebarRailContext'
import { WorkspaceDeskScreenProvider } from '@/context/WorkspaceDeskScreenContext'

// ...
<SidebarRailProvider>
  <WorkspaceDeskScreenProvider>
    <App />
  </WorkspaceDeskScreenProvider>
</SidebarRailProvider>
```

### Шаг 5: Использовать компоненты в layout

В основном layout-компоненте crm-code:

```tsx
import { DashboardAppRail } from '@/components/layout/DashboardAppRail'
import { DashboardTopHeader } from '@/components/layout/DashboardTopHeader'

function DashboardLayout() {
  return (
    <div className="flex h-screen">
      <DashboardAppRail />
      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardTopHeader />
        <main className="flex-1 overflow-auto">
          {/* Контент страниц */}
          <Outlet />
        </main>
      </div>
    </div>
  )
}
```

### Шаг 6: Адаптация путей импортов

Если в crm-code используется другой alias вместо `@/`, заменить все `@/` на соответствующий путь (например, `src/` или относительные пути `../`).

### Шаг 7: Проверка типов

Убедиться что `UserRole` тип определён в `@/types/auth` или заменить на строковый тип:

```ts
export type UserRole = 'admin' | 'owner' | 'head_of_sales' | 'manager' | 'agent'
```

---

## Структура файлов после вставки

```
crm-code/src/
├── components/
│   └── layout/
│       ├── DashboardAppRail.tsx      ← Левый rail (имя, разделы, настройки, выйти)
│       └── DashboardTopHeader.tsx    ← Верхний header (экран 1/2, AI, уведомления, профиль)
├── config/
│   └── dashboard-rail.tsx            ← Конфигурация пунктов навигации
├── context/
│   ├── SidebarRailContext.tsx        ← Состояние сворачивания rail
│   └── WorkspaceDeskScreenContext.tsx ← Состояние экранов 1/2
├── lib/
│   └── utils.ts                      ← Утилита cn()
└── types/
    └── auth.ts                       ← Тип UserRole
```
