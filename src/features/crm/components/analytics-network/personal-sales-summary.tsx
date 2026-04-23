/**
 * Карточка «Итоги партнёра» / «Личные итоги» — как в dashboard-front.
 */
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface PersonalSalesSummaryProps {
  title: string;
  totalLeads: number;
  totalDeals: number;
  partnersCount: number;
  level2Referrals: number;
  totalListings: number;
  onlineDays: number;
}

export function PersonalSalesSummary({
  title,
  totalLeads,
  totalDeals,
  partnersCount,
  level2Referrals,
  totalListings,
  onlineDays,
}: PersonalSalesSummaryProps) {
  const cards = [
    { label: 'Лиды всего', value: totalLeads },
    { label: 'Сделки всего', value: totalDeals },
    { label: 'Партнёры всего', value: partnersCount },
    { label: 'Рефералы L2', value: level2Referrals },
    { label: 'Объекты всего', value: totalListings },
    { label: 'Онлайн за неделю', value: onlineDays, suffix: '/7' },
  ];

  return (
    <Card>
      <CardHeader className="pb-2 text-center">
        <CardTitle className="text-center text-base font-medium sm:text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-3 sm:grid-cols-3 auto-rows-[1fr]">
        {cards.map((card) => (
          <div key={card.label} className="flex h-full flex-col justify-between rounded-lg border p-3 text-center">
            <p className="text-xs text-foreground leading-snug" title={card.label}>
              {card.label}
            </p>
            <p className="w-full text-right text-lg font-medium tabular-nums leading-none">
              {card.value.toLocaleString('ru-RU')}
              {'suffix' in card ? card.suffix : ''}
            </p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
