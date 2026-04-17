import { useMemo, useState } from "react";
import { Activity, AlertTriangle, Filter, RotateCcw, Search, Target, TrendingUp, Users } from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
    ActivityChart,
    ActivityComposition,
    ConversionOverviewChart,
    DynamicKpiCards,
    FunnelKanban,
    LeaderboardTable,
    LeadsChart,
    PartnersActivityDistribution,
    PeriodTabs,
    StaticKpiCards,
    TopReferralsChart,
} from "@/components/analytics-network";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getManagerAnalyticsData, type TeamBranchFilter } from "@/lib/bi/manager-analytics-adapter";
import type { ActivityMarker, AnalyticsPeriod, DynamicKpi, SortColumn, SortDirection } from "@/types/analytics";

const BRANCH_OPTIONS: { value: TeamBranchFilter; label: string }[] = [
    { value: "all", label: "Вся команда" },
    { value: "msk", label: "Москва и МО" },
    { value: "spb", label: "Санкт-Петербург" },
];

const DYNAMIC_LABELS: Partial<Record<keyof DynamicKpi, string>> = {
    addedListings: "Новые объекты",
    addedLeads: "Новые лиды",
    callClicks: "Звонки",
    chatOpens: "Чаты",
    selectionsCreated: "Подборки",
    deals: "Сделки",
};

const defaultSortColumn: SortColumn = "leadsAdded";
const defaultSortDirection: SortDirection = "desc";

function formatNumber(value: number) {
    return value.toLocaleString("ru-RU");
}

function formatDecimal(value: number) {
    return value.toLocaleString("ru-RU", { maximumFractionDigits: 1 });
}

function SummaryTile({
    icon: Icon,
    label,
    value,
    meta,
    tone,
}: {
    icon: typeof Users;
    label: string;
    value: string;
    meta: string;
    tone: string;
}) {
    return (
        <div className="rounded-lg border border-[var(--hub-card-border)] bg-[var(--hub-card-bg)] p-4">
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="text-xs uppercase text-[color:var(--app-text-subtle)]">{label}</p>
                    <p className="mt-2 text-2xl font-normal leading-none text-[color:var(--workspace-text)]">{value}</p>
                    <p className="mt-2 text-sm text-[color:var(--workspace-text-muted)]">{meta}</p>
                </div>
                <div className={`rounded-lg p-2 ${tone}`}>
                    <Icon className="size-5" />
                </div>
            </div>
        </div>
    );
}

/**
 * BI-отчёт по команде: переиспользует аналитику MLS как механику операционных метрик,
 * но субъект отчёта здесь менеджеры, РОПы и директор.
 */
export default function TeamReportPage() {
    const [globalPeriod, setGlobalPeriod] = useState<AnalyticsPeriod>("month");
    const [leadsPeriod, setLeadsPeriod] = useState<AnalyticsPeriod>("month");
    const [activityPeriod, setActivityPeriod] = useState<AnalyticsPeriod>("month");
    const [topManagersPeriod, setTopManagersPeriod] = useState<AnalyticsPeriod>("month");
    const [engagementPeriod, setEngagementPeriod] = useState<AnalyticsPeriod>("week");
    const [branchFilter, setBranchFilter] = useState<TeamBranchFilter>("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [onlyOnline, setOnlyOnline] = useState(false);
    const [inactiveLast7, setInactiveLast7] = useState(false);
    const [selectedActivityMarker, setSelectedActivityMarker] = useState<ActivityMarker | null>(null);
    const [sortColumn, setSortColumn] = useState<SortColumn>(defaultSortColumn);
    const [sortDirection, setSortDirection] = useState<SortDirection>(defaultSortDirection);

    const globalData = useMemo(
        () => getManagerAnalyticsData(globalPeriod, branchFilter),
        [branchFilter, globalPeriod]
    );
    const todayData = useMemo(() => getManagerAnalyticsData("week", branchFilter), [branchFilter]);
    const leadsData = useMemo(() => getManagerAnalyticsData(leadsPeriod, branchFilter), [branchFilter, leadsPeriod]);
    const activityData = useMemo(
        () => getManagerAnalyticsData(activityPeriod, branchFilter),
        [activityPeriod, branchFilter]
    );
    const topManagers = useMemo(
        () => getManagerAnalyticsData(topManagersPeriod, branchFilter).managers,
        [branchFilter, topManagersPeriod]
    );
    const engagementManagers = useMemo(
        () => getManagerAnalyticsData(engagementPeriod, branchFilter).managers,
        [branchFilter, engagementPeriod]
    );

    const filteredManagers = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        return globalData.managers.filter((manager) => {
            if (query && !manager.name.toLowerCase().includes(query)) return false;
            if (onlyOnline && !manager.isOnline) return false;
            if (inactiveLast7 && manager.onlineDaysLast7 > 0) return false;
            if (selectedActivityMarker && manager.activityMarker !== selectedActivityMarker) return false;
            return true;
        });
    }, [globalData.managers, inactiveLast7, onlyOnline, searchQuery, selectedActivityMarker]);

    const sortedManagers = useMemo(() => {
        return [...filteredManagers].sort((a, b) => {
            const diff = a[sortColumn] - b[sortColumn];
            if (diff !== 0) return sortDirection === "asc" ? diff : -diff;
            return a.name.localeCompare(b.name, "ru", { sensitivity: "base" });
        });
    }, [filteredManagers, sortColumn, sortDirection]);

    const maxLeadsAdded = useMemo(
        () => Math.max(...filteredManagers.map((manager) => manager.leadsAdded), 1),
        [filteredManagers]
    );
    const maxStageChangesCount = useMemo(
        () => Math.max(...filteredManagers.map((manager) => manager.stageChangesCount), 1),
        [filteredManagers]
    );
    const salesFunnel = useMemo(
        () => globalData.funnels.find((funnel) => funnel.id === "sales") ?? null,
        [globalData.funnels]
    );
    const reportFunnels = useMemo(() => globalData.funnels, [globalData.funnels]);

    const handleSortChange = (column: SortColumn) => {
        if (column === sortColumn) {
            setSortDirection((current) => (current === "asc" ? "desc" : "asc"));
            return;
        }
        setSortColumn(column);
        setSortDirection("desc");
    };

    const handleResetFilters = () => {
        setSearchQuery("");
        setOnlyOnline(false);
        setInactiveLast7(false);
        setSelectedActivityMarker(null);
        setSortColumn(defaultSortColumn);
        setSortDirection(defaultSortDirection);
    };

    const activeFilterCount =
        Number(Boolean(searchQuery.trim())) + Number(onlyOnline) + Number(inactiveLast7) + Number(Boolean(selectedActivityMarker));

    return (
        <DashboardShell>
            <div className="network-analytics-theme team-report-theme min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6">
                <div className="mx-auto w-full max-w-[1680px] space-y-5">
                    <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
                        <div className="min-w-0 space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                                <Badge variant="outline" className="border-[var(--hub-card-border)] text-[color:var(--workspace-text-muted)]">
                                    BI-аналитика
                                </Badge>
                                <Badge variant="secondary">{globalData.periodLabel}</Badge>
                                <Badge variant="secondary">{globalData.branchLabel}</Badge>
                            </div>
                            <div>
                                <h1 className="text-2xl font-normal text-[color:var(--theme-accent-heading)] sm:text-3xl">
                                    Отчёт по работе менеджеров
                                </h1>
                                <p className="mt-1 max-w-3xl text-sm text-[color:var(--app-text-muted)]">
                                    Лиды, звонки, чаты, подборки, движение по этапам и выполнение плана по команде.
                                </p>
                            </div>
                        </div>
                        <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:items-center sm:justify-end">
                            <select
                                value={branchFilter}
                                onChange={(event) => setBranchFilter(event.target.value as TeamBranchFilter)}
                                className="h-10 rounded-md border border-[var(--hub-card-border)] bg-[color-mix(in_srgb,var(--rail-bg)_82%,transparent)] px-3 text-sm text-[color:var(--workspace-text)] [color-scheme:dark]"
                            >
                                {BRANCH_OPTIONS.map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                            <PeriodTabs selectedPeriod={globalPeriod} onPeriodChange={setGlobalPeriod} />
                        </div>
                    </div>

                    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                        <SummaryTile
                            icon={Users}
                            label="Команда"
                            value={formatNumber(globalData.summary.managersCount)}
                            meta={`${formatNumber(globalData.summary.activeManagersCount)} активных сейчас`}
                            tone="bg-emerald-500/10 text-emerald-300"
                        />
                        <SummaryTile
                            icon={TrendingUp}
                            label="Выручка"
                            value={`$${formatDecimal(globalData.summary.revenueMillions)}M`}
                            meta={`средний план ${globalData.summary.avgPlanPercent}%`}
                            tone="bg-amber-500/10 text-amber-300"
                        />
                        <SummaryTile
                            icon={Activity}
                            label="Активность"
                            value={formatNumber(globalData.dynamicKpi.callClicks + globalData.dynamicKpi.chatOpens + globalData.dynamicKpi.selectionsCreated)}
                            meta={`онлайн ${formatDecimal(globalData.summary.avgOnlineDaysLast7)} дня из 7`}
                            tone="bg-sky-500/10 text-sky-300"
                        />
                        <SummaryTile
                            icon={AlertTriangle}
                            label="Зона риска"
                            value={formatNumber(globalData.summary.riskManagersCount)}
                            meta="нет стабильной активности"
                            tone="bg-rose-500/10 text-rose-300"
                        />
                    </div>

                    <section className="rounded-lg border border-[var(--hub-card-border)] bg-[var(--hub-card-bg)] p-3">
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-2">
                                <Filter className="size-4 text-[color:var(--gold)]" />
                                <h2 className="text-sm font-normal text-[color:var(--theme-accent-heading)]">Фильтры менеджеров</h2>
                                {activeFilterCount > 0 && <Badge variant="secondary">{activeFilterCount}</Badge>}
                            </div>
                            <Button variant="outline" size="sm" onClick={handleResetFilters}>
                                <RotateCcw className="size-4" />
                                Сбросить
                            </Button>
                        </div>
                        <div className="grid gap-2 lg:grid-cols-[minmax(240px,1fr)_auto_auto_auto] lg:items-center">
                            <label className="flex h-10 min-w-0 items-center gap-2 rounded-md border border-[var(--hub-card-border)] bg-[color-mix(in_srgb,var(--rail-bg)_82%,transparent)] px-3">
                                <Search className="size-4 shrink-0 text-[color:var(--app-text-subtle)]" />
                                <input
                                    value={searchQuery}
                                    onChange={(event) => setSearchQuery(event.target.value)}
                                    placeholder="Поиск менеджера"
                                    className="min-w-0 flex-1 border-0 bg-transparent text-sm text-[color:var(--workspace-text)] outline-none placeholder:text-[color:var(--app-text-subtle)]"
                                />
                            </label>
                            <Button
                                type="button"
                                variant={onlyOnline ? "default" : "outline"}
                                size="sm"
                                onClick={() => setOnlyOnline((current) => !current)}
                            >
                                Онлайн
                            </Button>
                            <Button
                                type="button"
                                variant={inactiveLast7 ? "default" : "outline"}
                                size="sm"
                                onClick={() => setInactiveLast7((current) => !current)}
                            >
                                Без активности 7 дней
                            </Button>
                            <div className="flex items-center gap-2 text-sm text-[color:var(--workspace-text-muted)]">
                                <Target className="size-4 text-[color:var(--gold)]" />
                                Найдено: {formatNumber(sortedManagers.length)}
                            </div>
                        </div>
                    </section>

                    <div className="grid items-start gap-5 xl:grid-cols-[380px_minmax(0,1fr)]">
                        <aside className="space-y-4">
                            <StaticKpiCards
                                data={globalData.staticKpi}
                                referralsLabel="Менеджеры"
                                secondMetric={{ label: "Активные задачи", value: globalData.staticKpi.totalListings }}
                            />
                            <DynamicKpiCards
                                data={globalData.dynamicKpi}
                                todayData={todayData.dynamicKpi}
                                periodLabel={globalData.periodLabel}
                                variant="directOnly"
                                labels={DYNAMIC_LABELS}
                            />
                            <ActivityComposition data={globalData.dynamicKpi} />
                        </aside>

                        <main className="min-w-0 space-y-5">
                            <div className="grid gap-5 2xl:grid-cols-2">
                                <LeadsChart data={leadsData.leadsTimeseries} period={leadsPeriod} onPeriodChange={setLeadsPeriod} />
                                <ActivityChart
                                    data={activityData.activityTimeseries}
                                    period={activityPeriod}
                                    onPeriodChange={setActivityPeriod}
                                />
                            </div>

                            <div className="grid gap-5 2xl:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.95fr)]">
                                {salesFunnel && <ConversionOverviewChart funnel={salesFunnel} />}
                                <PartnersActivityDistribution
                                    partners={engagementManagers}
                                    period={engagementPeriod}
                                    onPeriodChange={setEngagementPeriod}
                                    onSegmentClick={setSelectedActivityMarker}
                                    title="Распределение активности менеджеров"
                                    riskTitle="Менеджеры в зоне риска"
                                    riskWeekDescription="В зоне риска: менеджеры без активных дней за последние 7 дней."
                                    riskPeriodDescription="В зоне риска: пассивные менеджеры за выбранный период."
                                />
                            </div>

                            <div className="grid gap-5 2xl:grid-cols-[420px_minmax(0,1fr)]">
                                <TopReferralsChart
                                    partners={topManagers}
                                    period={topManagersPeriod}
                                    onPeriodChange={setTopManagersPeriod}
                                    title="Топ-5 менеджеров по лидам"
                                    totalLabel="Лидов у топа"
                                />
                                <FunnelKanban funnels={reportFunnels} />
                            </div>

                            <LeaderboardTable
                                partners={sortedManagers}
                                maxLeadsAdded={maxLeadsAdded}
                                maxStageChangesCount={maxStageChangesCount}
                                sortColumn={sortColumn}
                                sortDirection={sortDirection}
                                onSortChange={handleSortChange}
                                onResetFilters={handleResetFilters}
                                title="Рейтинг менеджеров"
                                participantLabel="Менеджер"
                                commissionLabel="Выручка, $M"
                                formatCommission={(value) => `$${formatDecimal(value)}M`}
                                showActions={false}
                            />
                        </main>
                    </div>
                </div>
            </div>
        </DashboardShell>
    );
}
