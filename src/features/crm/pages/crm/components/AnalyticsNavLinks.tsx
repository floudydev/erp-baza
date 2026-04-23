import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface AnalyticsNavLinksProps {
  className?: string;
}

/** На странице партнёра: «Сеть» активна по умолчанию (зашли из Сети). «Аналитика реферала» активна только после нажатия на эту кнопку (?view=referral). */
const PARTNER_PATH_REGEX = /^\/analytics\/partners\/[^/]+$/;
const REFERRAL_VIEW_SEARCH = '?view=referral';

const navBaseClass =
  'max-w-full rounded-lg border px-3 py-1.5 text-center text-sm leading-tight font-normal sm:px-4 sm:py-2 sm:text-base sm:leading-normal transition-colors';

export function AnalyticsNavLinks({ className }: AnalyticsNavLinksProps) {
  const location = useLocation();
  const isOnPartnerPage = PARTNER_PATH_REGEX.test(location.pathname);
  const isReferralView = isOnPartnerPage && location.search.includes('view=referral');
  const isNetworkActive = location.pathname === '/analytics' || (isOnPartnerPage && !isReferralView);

  const activeClass =
    'border-primary bg-primary/15 text-foreground font-medium shadow-sm hover:bg-primary/20';
  const inactiveClass =
    'border-input bg-background text-muted-foreground hover:bg-accent hover:text-accent-foreground';

  return (
    <span className={cn('inline-flex max-w-full flex-wrap items-center justify-center gap-2', className)}>
      <Link
        to="/analytics"
        className={cn(navBaseClass, isNetworkActive ? activeClass : inactiveClass)}
        aria-current={isNetworkActive ? 'page' : undefined}
      >
        Сеть
      </Link>
      {isOnPartnerPage ? (
        <Link
          to={location.pathname + REFERRAL_VIEW_SEARCH}
          className={cn(navBaseClass, isReferralView ? activeClass : inactiveClass)}
          aria-current={isReferralView ? 'page' : undefined}
        >
          Аналитика реферала
        </Link>
      ) : (
        <span
          className={cn(
            navBaseClass,
            'cursor-not-allowed border-input bg-muted/50 text-muted-foreground opacity-70',
          )}
          aria-disabled
          title="Перейдите в карточку реферала из Сети"
        >
          Аналитика реферала
        </span>
      )}
    </span>
  );
}

