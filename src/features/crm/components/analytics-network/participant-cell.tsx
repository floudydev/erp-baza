// [DOC-RU]
// Если ты меняешь этот файл, сначала держи прежний смысл метрик и полей, чтобы UI не разъехался.
// Смысл файла: ячейка участника с онлайн-статусом; если ты меняешь статусную логику, держи ее одинаковой с сервером.
// После правок ты проверяешь экран руками и сверяешь ключевые цифры/периоды.

import { cn } from "@/lib/utils";
import type { ActivityMarker, PartnerRow } from "@/types/analytics";

interface ParticipantCellProps {
    partner: PartnerRow;
}

export function ParticipantCell({ partner }: ParticipantCellProps) {
    const totalMinutesToday = partner.platformMinutesToday + partner.crmMinutesToday;
    const markerMeta = getMarkerMeta(partner.activityMarker);
    const onlineDotClassName = partner.isOnline ? "bg-emerald-500" : "bg-slate-400";
    const displayName = partner.isCurrentUser ? "Я" : partner.name;

    return (
        <div className="flex items-center gap-3">
            <div>
                <img
                    src={partner.avatarUrl}
                    alt={displayName}
                    className="h-10 w-10 rounded-full object-cover"
                    width={40}
                    height={40}
                />
            </div>
            <div className="min-w-0 flex-1">
                <div className="flex items-center">
                    <p className="font-medium text-sm truncate">{displayName}</p>
                </div>
                <div className="flex items-center gap-1.5 text-xs">
                    {partner.isOnline ? (
                        <span className="font-medium uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
                            Онлайн
                        </span>
                    ) : (
                        <span className="text-muted-foreground">
                            {partner.lastSeenKnown
                                ? `был онлайн ${formatLastSeen(partner.lastSeenMinutesAgo!)}`
                                : "—"}
                        </span>
                    )}
                    <span className={cn("h-2 w-2 rounded-full", onlineDotClassName)} aria-hidden />
                </div>
                <p className="text-xs text-muted-foreground">
                    {!partner.todayMinutesKnown ? (
                        <span className="text-muted-foreground">—</span>
                    ) : totalMinutesToday === 0 ? (
                        <span className={markerMeta.textClassName}>Не был сегодня</span>
                    ) : (
                        <span className={markerMeta.textClassName}>
                            Сегодня {formatMinutesToTime(totalMinutesToday)}
                        </span>
                    )}
                </p>
                {typeof partner.totalMinutesLast7 === "number" && partner.totalMinutesLast7 >= 0 && (
                    <p className="text-xs text-muted-foreground">
                        За 7 дней: {formatMinutesToTime(partner.totalMinutesLast7)}
                    </p>
                )}
            </div>
        </div>
    );
}

function formatMinutesToTime(minutes: number): string {
    if (minutes <= 0) return "0 мин";
    if (minutes < 60) return `${minutes} мин`;
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    if (m === 0) return `${h} ч`;
    return `${h} ч ${m} мин`;
}

/** Форматирует «минут с последней активности»; вызывать только когда данные известны (lastSeenKnown). «Только что» — только при реально малом значении. */
function formatLastSeen(minutes: number): string {
    if (minutes < 2) return "только что";
    if (minutes < 60) return `${minutes} мин назад`;
    const hours = Math.floor(minutes / 60);
    return `${hours} ч назад`;
}

function getMarkerMeta(marker: ActivityMarker): { textClassName: string } {
    if (marker === "green") {
        return {
            textClassName: "text-emerald-600 dark:text-emerald-400",
        };
    }

    if (marker === "yellow") {
        return {
            textClassName: "text-amber-600 dark:text-amber-400",
        };
    }

    return {
        textClassName: "text-red-600 dark:text-red-400",
    };
}

