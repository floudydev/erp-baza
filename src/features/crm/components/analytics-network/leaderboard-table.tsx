"use client";
// [DOC-RU]
// Если ты меняешь этот файл, сначала держи прежний смысл метрик и полей, чтобы UI не разъехался.
// Смысл файла: таблица лидеров/партнёров; тут ты управляешь колонками, сортировкой и переходами в карточку партнёра.
// После правок ты проверяешь экран руками и сверяешь ключевые цифры/периоды.


import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
    EllipsisVertical,
    ArrowUpDown,
    ArrowUp,
    ArrowDown,
    Phone,
    MessageCircle,
    LayoutList,
    XCircle,
    UserPlus,
    Handshake,
    CircleDollarSign,
    Eye,
    Ban
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { ActivityMarker, PartnerRow, SalesStageCounts, SortColumn, SortDirection } from "@/types/analytics";
import { ParticipantCell } from "./participant-cell";
import { MiniBar } from "./mini-bar";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

interface LeaderboardTableProps {
    partners: PartnerRow[];
    maxLeadsAdded: number;
    maxStageChangesCount: number;
    sortColumn: SortColumn;
    sortDirection: SortDirection;
    onSortChange: (column: SortColumn) => void;
    onResetFilters?: () => void;
    className?: string;
    /** Показывать в колонке «Лиды» 4 иконки по этапам продаж (Отказ, В работе, Переговоры, Купили). Только для «Лидерборд: Мои рефералы L1». */
    showLeadsBySalesStage?: boolean;
}

interface ColumnConfig {
    key: SortColumn | "participant" | "activity" | "actions";
    label: string;
    sortable: boolean;
    sortKey?: SortColumn;
    className?: string;
}

const getColumns = (showLeadsBySalesStage: boolean): ColumnConfig[] => [
    { key: "participant", label: "Участник", sortable: false, className: "min-w-[200px]" },
    { key: "leadsAdded", label: "Лиды", sortable: true, sortKey: "leadsAdded", className: showLeadsBySalesStage ? "min-w-[200px]" : "min-w-[100px]" },
    { key: "activity", label: "Активность", sortable: true, sortKey: "activityTotal", className: "min-w-[180px]" },
    { key: "stageChangesCount", label: "Прогресс", sortable: true, sortKey: "stageChangesCount", className: "min-w-[140px]" },
    { key: "onlineDaysLast7", label: "Онлайн 7 дней", sortable: true, sortKey: "onlineDaysLast7", className: "min-w-[100px]" },
    { key: "commissionUsd", label: "Комиссия, USD", sortable: true, sortKey: "commissionUsd", className: "min-w-[128px] text-center" },
    { key: "actions", label: "", sortable: false, className: "w-[48px]" },
];

const columnsDefault = getColumns(false);

const weekDayLabels = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

const DEFAULT_SALES_STAGES: SalesStageCounts = { rejection: 0, inProgress: 0, negotiation: 0, success: 0 };

const SALES_STAGE_ITEMS: { key: keyof SalesStageCounts; Icon: typeof XCircle; label: string; tooltip: string; iconClass: string }[] = [
    { key: "rejection", Icon: XCircle, label: "Отказ", tooltip: "Лиды на этапе «Отказ» (брак, не дозвонился)", iconClass: "text-slate-500" },
    { key: "inProgress", Icon: UserPlus, label: "В работе", tooltip: "Лиды на этапе «В работе» (новые, контакт, презентация)", iconClass: "text-blue-500" },
    { key: "negotiation", Icon: Handshake, label: "Переговоры", tooltip: "Лиды на этапе «Переговоры» (КП, возражения, задаток, договор)", iconClass: "text-amber-500" },
    { key: "success", Icon: CircleDollarSign, label: "Купили", tooltip: "Лиды на этапе «Купили» (золотой фонд, постпродаж)", iconClass: "text-emerald-500" },
];

function getMarkerClass(marker: ActivityMarker) {
    if (marker === "green") return "bg-emerald-500";
    if (marker === "yellow") return "bg-amber-500";
    return "bg-red-500";
}

function getMarkerLabel(marker: ActivityMarker) {
    if (marker === "green") return "активный";
    if (marker === "yellow") return "средний";
    return "пассивный";
}

function SortIcon({ column, currentColumn, direction }: {
    column: SortColumn;
    currentColumn: SortColumn;
    direction: SortDirection;
}) {
    if (column !== currentColumn) {
        return <ArrowUpDown className="h-4 w-4 text-muted-foreground" />;
    }
    return direction === "asc"
        ? <ArrowUp className="h-4 w-4" />
        : <ArrowDown className="h-4 w-4" />;
}

export function LeaderboardTable({
    partners,
    maxLeadsAdded,
    maxStageChangesCount,
    sortColumn,
    sortDirection,
    onSortChange,
    onResetFilters,
    className,
    showLeadsBySalesStage = false,
}: LeaderboardTableProps) {
    const navigate = useNavigate();
    const columns = showLeadsBySalesStage ? getColumns(true) : columnsDefault;

    if (partners.length === 0) {
        return (
            <Card className="w-full overflow-hidden">
                <CardHeader className="pb-3">
                    <CardTitle className="text-center">Лидерборд: Мои рефералы L1</CardTitle>
                </CardHeader>
                <CardContent className="px-6 pb-6">
                    <div className="flex flex-col items-center gap-2 text-center py-10">
                        <p className="text-base font-medium">Ничего не найдено</p>
                        <p className="text-sm text-muted-foreground">
                            Попробуйте изменить поиск или фильтры.
                        </p>
                        {onResetFilters && (
                            <Button variant="secondary" onClick={onResetFilters}>
                                Сбросить фильтры
                            </Button>
                        )}
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className={cn("h-full min-h-0 w-full overflow-hidden", className)}>
            <CardHeader className="pb-3">
                <CardTitle className="text-center">Лидерборд: Мои рефералы L1</CardTitle>
            </CardHeader>
            <CardContent className="px-0 pb-0 md:flex md:min-h-0 md:flex-1 md:flex-col">
                <div className="space-y-2 px-3 pb-3 md:hidden">
                    {partners.map((partner) => (
                        <MobilePartnerCard
                            key={partner.id}
                            partner={partner}
                            maxLeadsAdded={maxLeadsAdded}
                            maxStageChangesCount={maxStageChangesCount}
                            showLeadsBySalesStage={showLeadsBySalesStage}
                        />
                    ))}
                </div>
                <div className="hidden overflow-x-auto md:block md:min-h-0 md:flex-1">
                    <div className="h-[600px] max-h-[calc(100vh-320px)] overflow-y-auto md:h-full md:max-h-none">
                        <Table className="min-w-[860px] [&_th]:border-r [&_td]:border-r [&_th]:border-border [&_td]:border-border [&_th:last-child]:border-r-0 [&_td:last-child]:border-r-0">
                            <TableHeader className="sticky top-0 z-10 bg-background">
                                <TableRow className="hover:bg-transparent bg-background">
                                {columns.map((col) => (
                                    <TableHead
                                        key={col.key}
                                        className={cn(
                                            "px-4 py-3",
                                            col.className,
                                            col.key === "leadsAdded" && "text-center",
                                            (col.key === "activity" || col.key === "stageChangesCount") && "text-center",
                                            col.key === "commissionUsd" && "hidden lg:table-cell text-center"
                                        )}
                                        title={col.key === "participant" ? "Онлайн-статус (сейчас), время за сегодня и за 7 дней (ч и мин)" : undefined}
                                    >
                                        {col.sortable && col.sortKey ? (
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className={cn(
                                                    "h-auto p-0 font-medium hover:bg-transparent",
                                                    (col.key === "activity" || col.key === "stageChangesCount") && "w-full justify-center"
                                                )}
                                                onClick={() => onSortChange(col.sortKey!)}
                                            >
                                                {col.label}
                                                <SortIcon
                                                    column={col.sortKey}
                                                    currentColumn={sortColumn}
                                                    direction={sortDirection}
                                                />
                                            </Button>
                                        ) : (
                                            col.label
                                        )}
                                    </TableHead>
                                ))}
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {partners.map((partner) => (
                                    <TableRow
                                        key={partner.id}
                                        className="cursor-pointer transition-colors hover:bg-muted/40"
                                        onClick={() => navigate(`/analytics/partners/${partner.id}`)}
                                    >
                                        <TableCell className="px-4 py-3">
                                            <ParticipantCell partner={partner} />
                                        </TableCell>

                                        <TableCell className="px-4 py-3 text-center">
                                            <div className="flex items-center justify-center gap-2">
                                                {showLeadsBySalesStage && (
                                                    <div className="flex shrink-0 flex-wrap items-center gap-x-1.5 gap-y-0.5">
                                                        {SALES_STAGE_ITEMS.map(({ key, Icon, tooltip, iconClass }) => {
                                                            const counts = partner.salesStageCounts ?? DEFAULT_SALES_STAGES;
                                                            const value = counts[key];
                                                            return (
                                                                <Tooltip key={key}>
                                                                    <TooltipTrigger asChild>
                                                                        <div className="flex cursor-help items-center gap-1">
                                                                            <Icon className={cn("h-4 w-4 shrink-0", iconClass)} />
                                                                            <span className="text-sm tabular-nums">{value.toLocaleString("ru-RU")}</span>
                                                                        </div>
                                                                    </TooltipTrigger>
                                                                    <TooltipContent>{tooltip}</TooltipContent>
                                                                </Tooltip>
                                                            );
                                                        })}
                                                    </div>
                                                )}
                                                <MiniBar
                                                    value={partner.leadsAdded}
                                                    maxValue={maxLeadsAdded}
                                                    color="bg-emerald-500"
                                                    showValue
                                                    className="min-w-0 flex-1"
                                                />
                                            </div>
                                        </TableCell>

                                        <TableCell className="px-4 py-3 text-center">
                                        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
                                            <Tooltip>
                                                <TooltipTrigger asChild>
                                                    <div className="flex cursor-help items-center gap-1">
                                                        <Phone className="h-3.5 w-3.5 shrink-0 text-orange-500" />
                                                        <span className="text-sm tabular-nums">{partner.callClicks.toLocaleString("ru-RU")}</span>
                                                    </div>
                                                </TooltipTrigger>
                                                <TooltipContent>Звонки (количество за выбранный период)</TooltipContent>
                                            </Tooltip>
                                            <Tooltip>
                                                <TooltipTrigger asChild>
                                                    <div className="flex cursor-help items-center gap-1">
                                                        <MessageCircle className="h-3.5 w-3.5 shrink-0 text-cyan-500" />
                                                        <span className="text-sm tabular-nums">{partner.chatOpens.toLocaleString("ru-RU")}</span>
                                                    </div>
                                                </TooltipTrigger>
                                                <TooltipContent>Чаты (количество открытий за период)</TooltipContent>
                                            </Tooltip>
                                            <Tooltip>
                                                <TooltipTrigger asChild>
                                                    <div className="flex cursor-help items-center gap-1">
                                                        <LayoutList className="h-3.5 w-3.5 shrink-0 text-pink-500" />
                                                        <span className="text-sm tabular-nums">{partner.selectionsCreated.toLocaleString("ru-RU")}</span>
                                                    </div>
                                                </TooltipTrigger>
                                                <TooltipContent>Рассылки (количество за период)</TooltipContent>
                                            </Tooltip>
                                        </div>
                                    </TableCell>

                                        <TableCell className="px-4 py-3 text-center">
                                            <div className="flex justify-center">
                                                <MiniBar
                                                    value={partner.stageChangesCount}
                                                    maxValue={maxStageChangesCount}
                                                    color="bg-violet-500"
                                                    showValue
                                                    className="w-full max-w-[140px]"
                                                />
                                            </div>
                                        </TableCell>

                                        <TableCell className="px-4 py-3">
                                            <div className="flex items-center justify-center gap-0.5" title="Онлайн 7 дней (Пн–Вс)" aria-label={`Онлайн за неделю: ${partner.onlineDaysLast7} из 7 дней`}>
                                                {partner.onlineWeekMarkers.map((marker, i) => (
                                                    <div
                                                        key={i}
                                                        className={cn("w-1.5 h-3 rounded-sm", getMarkerClass(marker))}
                                                        title={`${weekDayLabels[i]}: ${getMarkerLabel(marker)}`}
                                                    />
                                                ))}
                                            </div>
                                        </TableCell>

                                        <TableCell className="px-4 py-3 hidden lg:table-cell text-center align-middle">
                                            <span className="font-medium">
                                                ${partner.commissionUsd.toLocaleString("ru-RU")}
                                            </span>
                                        </TableCell>

                                        <TableCell className="px-4 py-3" onClick={(event) => event.stopPropagation()}>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-8 w-8"
                                                        onClick={(event) => event.stopPropagation()}
                                                    >
                                                        <EllipsisVertical className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem asChild>
                                                        <Link to={`/analytics/partners/${partner.id}`}>
                                                            Открыть аналитику
                                                        </Link>
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem className="lg:hidden text-muted-foreground" disabled>
                                                        Онлайн 7 дней
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem className="lg:hidden text-muted-foreground" disabled>
                                                        Комиссия: ${partner.commissionUsd.toLocaleString("ru-RU")}
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem asChild>
                                                        <Link to={`/analytics/partners/${partner.id}`}>
                                                            <Eye className="h-4 w-4 mr-2" />
                                                            Посмотреть профиль
                                                        </Link>
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem className="cursor-pointer">
                                                        <UserPlus className="h-4 w-4 mr-2" />
                                                        Назначить лида
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem className="cursor-pointer text-destructive">
                                                        <Ban className="h-4 w-4 mr-2" />
                                                        Ограничить
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

function MobilePartnerCard({
    partner,
    maxLeadsAdded,
    maxStageChangesCount,
    showLeadsBySalesStage,
}: {
    partner: PartnerRow;
    maxLeadsAdded: number;
    maxStageChangesCount: number;
    showLeadsBySalesStage: boolean;
}) {
    const navigate = useNavigate();

    return (
        <div
            className="space-y-3 rounded-lg border p-3"
            onClick={() => navigate(`/analytics/partners/${partner.id}`)}
        >
            <ParticipantCell partner={partner} />
            <div className="space-y-1">
                <p className="text-[11px] text-foreground">Лиды</p>
                <div className="flex items-center gap-2">
                    {showLeadsBySalesStage && (
                        <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                            {SALES_STAGE_ITEMS.map(({ key, Icon, tooltip, iconClass }) => {
                                const counts = partner.salesStageCounts ?? DEFAULT_SALES_STAGES;
                                return (
                                    <Tooltip key={key}>
                                        <TooltipTrigger asChild>
                                            <span className="inline-flex cursor-help items-center gap-1 text-sm">
                                                <Icon className={cn("h-4 w-4", iconClass)} />
                                                {counts[key].toLocaleString("ru-RU")}
                                            </span>
                                        </TooltipTrigger>
                                        <TooltipContent>{tooltip}</TooltipContent>
                                    </Tooltip>
                                );
                            })}
                        </div>
                    )}
                    <MiniBar value={partner.leadsAdded} maxValue={maxLeadsAdded} color="bg-emerald-500" showValue className="min-w-0 flex-1" />
                </div>
            </div>
            <div className="space-y-1">
                <p className="text-[11px] text-foreground">Прогресс</p>
                <MiniBar
                    value={partner.stageChangesCount}
                    maxValue={maxStageChangesCount}
                    color="bg-violet-500"
                    showValue
                />
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs">
                <Tooltip>
                    <TooltipTrigger asChild>
                        <span className="inline-flex cursor-help items-center gap-1">
                            <Phone className="h-3.5 w-3.5 text-orange-500" />
                            {partner.callClicks.toLocaleString("ru-RU")}
                        </span>
                    </TooltipTrigger>
                    <TooltipContent>Звонки (количество за период)</TooltipContent>
                </Tooltip>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <span className="inline-flex cursor-help items-center gap-1">
                            <MessageCircle className="h-3.5 w-3.5 text-cyan-500" />
                            {partner.chatOpens.toLocaleString("ru-RU")}
                        </span>
                    </TooltipTrigger>
                    <TooltipContent>Чаты (открытия за период)</TooltipContent>
                </Tooltip>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <span className="inline-flex cursor-help items-center gap-1">
                            <LayoutList className="h-3.5 w-3.5 text-pink-500" />
                            {partner.selectionsCreated.toLocaleString("ru-RU")}
                        </span>
                    </TooltipTrigger>
                    <TooltipContent>Рассылки (количество за период)</TooltipContent>
                </Tooltip>
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Онлайн 7 дней</span>
                <span>Комиссия: ${partner.commissionUsd.toLocaleString("ru-RU")}</span>
            </div>
        </div>
    );
}
