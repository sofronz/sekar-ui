import * as React from "react";
import {
  CreditCard,
  Percent,
  Users as UsersIcon,
  Wallet,
} from "@sekar/icons";
import {
  AreaChart,
  Badge,
  BarChart,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  DataTable,
  DateInput,
  MetricCard,
  Pagination,
  Sparkline,
  type ChartPoint,
  type DataTableColumn,
} from "@sekar/react";
import { revenue, traffic, users } from "../data/mock";
import { localizeDay, useLanguage, type MessageKey } from "../i18n";

const sp = (values: number[]): ChartPoint[] => values.map((value, i) => ({ label: String(i), value }));

const stats: {
  labelKey: MessageKey;
  value: string;
  delta: string;
  up: boolean;
  icon: React.ComponentType<{ className?: string }>;
  spark: ChartPoint[];
}[] = [
  {
    labelKey: "overview.totalRevenue",
    value: "Rp 125.400.000",
    delta: "12.5%",
    up: true,
    icon: Wallet,
    spark: sp([8, 12, 10, 16, 14, 20, 18, 24]),
  },
  {
    labelKey: "overview.totalTransactions",
    value: "24.780",
    delta: "8.2%",
    up: true,
    icon: CreditCard,
    spark: sp([10, 9, 14, 12, 18, 16, 20, 22]),
  },
  {
    labelKey: "overview.activeUsers",
    value: "12.450",
    delta: "15.3%",
    up: true,
    icon: UsersIcon,
    spark: sp([6, 10, 9, 13, 17, 15, 21, 23]),
  },
  {
    labelKey: "overview.conversionRate",
    value: "3.48%",
    delta: "0.2%",
    up: true,
    icon: Percent,
    spark: sp([12, 11, 13, 12, 15, 14, 16, 18]),
  },
];

type TxRow = {
  id: string;
  user: string;
  amount: string;
  status: string;
  date: string;
  [key: string]: unknown;
};

const txData: TxRow[] = users.slice(0, 4).map((u, i) => ({
  id: `#TRX-7849${4 - i}`,
  user: u.name,
  amount: `Rp ${(50000 * (4 - i)).toLocaleString("id-ID")}`,
  status: i === 2 ? "Pending" : "Success",
  date: `Dec 11, 14:${20 - i}`,
}));

const recentTx = [
  { id: "#TRX-78492", amount: "Rp 50.000", status: "Success", minutes: 2 },
  { id: "#TRX-78491", amount: "Rp 100.000", status: "Success", minutes: 5 },
  { id: "#TRX-78490", amount: "Rp 25.000", status: "Pending", minutes: 8 },
  { id: "#TRX-78489", amount: "Rp 75.000", status: "Success", minutes: 10 },
];

/** Halaman ringkasan dashboard — disusun dari komponen default tanpa style custom. */
export function Overview() {
  const { lang, t } = useLanguage();
  const [page, setPage] = React.useState(1);
  const [date, setDate] = React.useState("2026-12-11");

  const txColumns: DataTableColumn<TxRow>[] = [
    { key: "id", header: t("overview.colId"), sortable: false },
    { key: "user", header: t("overview.colUser") },
    { key: "amount", header: t("overview.colAmount"), align: "right" },
    {
      key: "status",
      header: t("overview.colStatus"),
      sortable: false,
      render: (row) => (
        <Badge variant={row.status === "Success" ? "success" : "pending"}>
          {row.status === "Success" ? t("common.statusSuccess") : t("common.statusPending")}
        </Badge>
      ),
    },
    { key: "date", header: t("overview.colDate") },
  ];

  const revenueData = React.useMemo(
    () => revenue.map((point) => ({ ...point, label: localizeDay(point.label, lang) })),
    [lang],
  );

  return (
    <div className="flex flex-col gap-4">
      {/* Greeting */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm text-content-muted">{t("overview.greeting")}</p>
          <h1 className="text-2xl font-bold tracking-tight text-content">Sofronius Ruddy</h1>
          <p className="text-sm text-content-muted">{t("overview.subtitle")}</p>
        </div>
        <DateInput
          value={date}
          onChange={setDate}
          aria-label={t("overview.selectDate")}
          className="w-44"
        />
      </div>

      {/* Stat cards */}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <MetricCard
              key={s.labelKey}
              label={t(s.labelKey)}
              value={s.value}
              trend={s.delta}
              trendDirection={s.up ? "up" : "down"}
              icon={<Icon className="h-4 w-4" />}
              sparkline={<Sparkline data={s.spark} height={32} />}
            />
          );
        })}
      </div>

      {/* Revenue + Recent transactions */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>{t("overview.revenueOverview")}</CardTitle>
            <CardDescription>{t("overview.last30")}</CardDescription>
          </CardHeader>
          <CardContent>
            <AreaChart data={revenueData} height={220} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("overview.recentTransactions")}</CardTitle>
            <CardDescription>{t("overview.lastUpdate")}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {recentTx.map((tx) => (
              <div key={tx.id} className="flex items-center gap-3">
                <Badge variant={tx.status === "Success" ? "success" : "pending"}>
                  {tx.status === "Success" ? t("common.statusSuccess") : t("common.statusPending")}
                </Badge>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-content">{tx.id}</p>
                  <p className="text-xs text-content-muted">{tx.amount}</p>
                </div>
                <span className="shrink-0 text-xs text-content-muted">
                  {t("common.minutesAgo", { count: tx.minutes })}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-content">{t("overview.transactions")}</h2>
          <span className="text-sm text-content-muted">
            {t("overview.showing", { to: txData.length, total: 100 })}
          </span>
        </div>
        <DataTable columns={txColumns} data={txData} />
        <Pagination page={page} totalPages={25} onPageChange={setPage} className="self-end" />
      </div>

      {/* Chart */}
      <Card>
        <CardHeader>
          <CardTitle>{t("overview.trafficPerPlatform")}</CardTitle>
          <CardDescription>{t("overview.sessionDistribution")}</CardDescription>
        </CardHeader>
        <CardContent>
          <BarChart data={traffic} height={180} />
        </CardContent>
      </Card>
    </div>
  );
}
