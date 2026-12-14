import * as React from "react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  DonutChart,
  HorizontalBarChart,
  LineChart,
  MetricCard,
  Progress,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  useToast,
  type ChartPoint,
} from "@sekar/react";
import { CheckCircle, Download, Percent, TrendingUp, Users, Wallet } from "@sekar/icons";
import {
  categoryRevenue,
  funnelSteps,
  revenueSeries,
  targetSeries,
  topProducts,
  trafficSources,
} from "../data/analytics";
import { useLanguage, type Language, type MessageKey } from "../i18n";

const PERIODS = [7, 14, 30] as const;
type Period = (typeof PERIODS)[number];

const currency = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

/** Format rupiah tanpa desimal. */
function money(value: number): string {
  return currency.format(value);
}

/** Label tanggal singkat untuk sumbu chart. */
function dayLabel(offsetFromEnd: number, days: number, lang: Language): string {
  const base = new Date(Date.UTC(2026, 11, 11));
  base.setUTCDate(base.getUTCDate() - (days - 1 - offsetFromEnd));
  // Untuk periode panjang, pakai angka hari saja agar sumbu tidak sesak.
  return new Intl.DateTimeFormat(lang === "en" ? "en-US" : "id-ID", {
    day: "2-digit",
    ...(days <= 14 ? { month: "short" as const } : {}),
  }).format(base);
}

/**
 * Halaman Analytics.
 *
 * Ringkasan performa dengan pemilih periode, tren pendapatan vs target,
 * distribusi trafik, funnel konversi, pendapatan kategori, dan produk terlaris.
 */
export function Analytics() {
  const { lang, t } = useLanguage();
  const { toast } = useToast();
  const [period, setPeriod] = React.useState<Period>(30);

  const labels = React.useMemo(
    () => Array.from({ length: period }, (_, index) => dayLabel(index, period, lang)),
    [period, lang],
  );

  const revenueData: ChartPoint[] = React.useMemo(
    () =>
      revenueSeries.slice(-period).map((value, index) => ({
        label: labels[index] ?? String(index + 1),
        value,
      })),
    [period, labels],
  );

  const targetData: ChartPoint[] = React.useMemo(
    () =>
      targetSeries.slice(-period).map((value, index) => ({
        label: labels[index] ?? String(index + 1),
        value,
      })),
    [period, labels],
  );

  const metrics = React.useMemo(() => {
    const total = revenueSeries.slice(-period).reduce((sum, value) => sum + value, 0);
    const revenue = total * 1_000_000;
    return {
      revenue,
      transactions: Math.round(total * 620),
      activeUsers: Math.round(12450 * (period / 30)),
      conversion: period === 7 ? 3.62 : period === 14 ? 3.55 : 3.48,
    };
  }, [period]);

  const trafficData = trafficSources.map((source) => ({
    label: t(`analytics.channel.${source.key}` as MessageKey),
    value: source.value,
  }));

  const categoryData = categoryRevenue.map((item) => ({
    label: t(`products.category.${item.category}` as MessageKey),
    // Tampilkan dalam juta rupiah agar label nilai tetap ringkas.
    value: Math.round(item.value / 1_000_000),
  }));

  const funnelBase = funnelSteps[0]?.value ?? 1;

  const maxRevenue = Math.max(...topProducts.map((product) => product.revenue), 1);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-content">{t("analytics.title")}</h1>
          <p className="text-sm text-content-muted">{t("analytics.subtitle")}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Select
            value={String(period)}
            onValueChange={(value) => setPeriod(Number(value) as Period)}
          >
            <SelectTrigger className="w-40" aria-label={t("analytics.period")}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PERIODS.map((value) => (
                <SelectItem key={value} value={String(value)}>
                  {t("analytics.lastDays", { count: value })}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            onClick={() => toast({ title: t("analytics.exportedToast") })}
          >
            <Download className="h-4 w-4" /> {t("analytics.export")}
          </Button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label={t("analytics.metricRevenue")}
          value={money(metrics.revenue)}
          trend="12.5%"
          icon={<Wallet className="h-4 w-4" />}
        />
        <MetricCard
          label={t("analytics.metricTransactions")}
          value={metrics.transactions.toLocaleString(lang === "en" ? "en-US" : "id-ID")}
          trend="8.2%"
          icon={<TrendingUp className="h-4 w-4" />}
        />
        <MetricCard
          label={t("analytics.metricActiveUsers")}
          value={metrics.activeUsers.toLocaleString(lang === "en" ? "en-US" : "id-ID")}
          trend="15.3%"
          icon={<Users className="h-4 w-4" />}
        />
        <MetricCard
          label={t("analytics.metricConversion")}
          value={`${metrics.conversion}%`}
          trend="0.2%"
          trendDirection="down"
          icon={<Percent className="h-4 w-4" />}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>{t("analytics.revenueOverview")}</CardTitle>
            <CardDescription>{t("analytics.lastDays", { count: period })}</CardDescription>
          </CardHeader>
          <CardContent>
            <LineChart
              series={[
                { name: t("analytics.revenue"), data: revenueData },
                {
                  name: t("analytics.target"),
                  data: targetData,
                  color: "var(--k-color-gold)",
                },
              ]}
              height={240}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("analytics.trafficTitle")}</CardTitle>
            <CardDescription>{t("analytics.trafficDesc")}</CardDescription>
          </CardHeader>
          <CardContent>
            <DonutChart data={trafficData} centerLabel={t("analytics.sessions")} />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{t("analytics.funnelTitle")}</CardTitle>
            <CardDescription>{t("analytics.funnelDesc")}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {funnelSteps.map((step, index) => {
              const percent = Math.round((step.value / funnelBase) * 100);
              return (
                <div key={step.key} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="font-display font-semibold text-content">
                      {t(`analytics.funnel.${step.key}` as MessageKey)}
                    </span>
                    <span className="text-content-muted">
                      {step.value.toLocaleString(lang === "en" ? "en-US" : "id-ID")} · {percent}%
                    </span>
                  </div>
                  <Progress value={percent} />
                  {index === funnelSteps.length - 1 ? (
                    <span className="flex items-center gap-1 text-xs text-content-muted">
                      <CheckCircle className="h-3 w-3 text-success" />
                      {t("analytics.funnelNote", { percent })}
                    </span>
                  ) : null}
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("analytics.categoryTitle")}</CardTitle>
            <CardDescription>{t("analytics.categoryDesc")}</CardDescription>
          </CardHeader>
          <CardContent>
            <HorizontalBarChart data={categoryData} />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t("analytics.topProductsTitle")}</CardTitle>
          <CardDescription>{t("analytics.topProductsDesc")}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="k-panel-inset overflow-x-auto rounded-md">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b-2 border-border text-[11px] uppercase tracking-wider text-content-muted">
                  <th className="px-4 py-3 text-left font-semibold">{t("analytics.colProduct")}</th>
                  <th className="px-4 py-3 text-left font-semibold">{t("analytics.colCategory")}</th>
                  <th className="px-4 py-3 text-right font-semibold">{t("analytics.colSold")}</th>
                  <th className="px-4 py-3 text-right font-semibold">{t("analytics.colRevenue")}</th>
                  <th className="w-40 px-4 py-3 text-left font-semibold">{t("analytics.colShare")}</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((product) => (
                  <tr key={product.id} className="border-b border-border last:border-0">
                    <td className="px-4 py-3">
                      <p className="font-display text-sm font-semibold text-content">{product.name}</p>
                      <p className="text-xs text-content-muted">{product.sku}</p>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="neutral" size="sm">
                        {t(`products.category.${product.category}` as MessageKey)}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-right text-sm text-content">
                      {product.sold.toLocaleString(lang === "en" ? "en-US" : "id-ID")}
                    </td>
                    <td className="px-4 py-3 text-right font-display text-sm font-semibold text-content">
                      {money(product.revenue)}
                    </td>
                    <td className="px-4 py-3">
                      <Progress value={Math.round((product.revenue / maxRevenue) * 100)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
