import * as React from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  ContentState,
  DataTable,
  DescriptionItem,
  DescriptionList,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  InformationAlert,
  MetricCard,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Timeline,
  TimelineItem,
  useToast,
  type BadgeProps,
  type DataTableColumn,
  type DataTableFilter,
  type TimelineTone,
} from "@sekar/react";
import {
  AlertCircle,
  CheckCircle,
  ChevronLeft,
  Clock,
  Copy,
  Download,
  Eye,
  MoreHorizontal,
  Refresh,
  Wallet,
} from "@sekar/icons";
import {
  transactions,
  type PaymentMethod,
  type Transaction,
  type TransactionStatus,
  type TxEventKind,
} from "../data/transactions";
import { useLanguage, type Language, type MessageKey } from "../i18n";
import { decodeParam } from "../lib/route";

const STATUS_ORDER: TransactionStatus[] = ["success", "pending", "failed", "refunded"];
const METHOD_ORDER: PaymentMethod[] = ["qris", "bank_transfer", "credit_card", "ewallet"];

const STATUS_VARIANT: Record<TransactionStatus, BadgeProps["variant"]> = {
  success: "success",
  pending: "pending",
  failed: "error",
  refunded: "neutral",
};

const EVENT_TONE: Record<TxEventKind, TimelineTone> = {
  created: "default",
  paid: "success",
  pending: "warning",
  failed: "danger",
  fulfilled: "success",
  refunded: "warning",
  retry: "default",
};

const currency = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

/** Format rupiah tanpa desimal. */
function money(value: number): string {
  return currency.format(value);
}

/** Format tanggal/waktu ISO sesuai bahasa aktif. */
function formatDate(iso: string, lang: Language): string {
  return new Intl.DateTimeFormat(lang === "en" ? "en-US" : "id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(iso));
}

/** Badge status transaksi dengan label terlokalisasi. */
function StatusBadge({
  status,
  t,
}: {
  status: TransactionStatus;
  t: (key: MessageKey) => string;
}) {
  return (
    <Badge variant={STATUS_VARIANT[status]} size="sm">
      {t(`tx.status.${status}` as MessageKey)}
    </Badge>
  );
}

/**
 * Halaman Transactions.
 *
 * Menampilkan daftar transaksi lengkap (metrik, filter, seleksi, aksi baris)
 * dan berpindah ke detail transaksi saat baris diklik.
 */
export function Transactions() {
  const { id: rawId } = useParams<{ id?: string }>();
  const id = decodeParam(rawId);
  const navigate = useNavigate();
  const { lang, t } = useLanguage();
  const { toast } = useToast();
  const [rows, setRows] = React.useState<Transaction[]>(transactions);
  const [selected, setSelected] = React.useState<Transaction[]>([]);

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  const active = id ? rows.find((row) => row.id === id) : undefined;
  const detailPath = (rowId: string) => `/transactions/${encodeURIComponent(rowId)}`;

  const stats = React.useMemo(() => {
    const success = rows.filter((row) => row.status === "success");
    const pending = rows.filter((row) => row.status === "pending");
    const failed = rows.filter((row) => row.status === "failed" || row.status === "refunded");
    return {
      revenue: success.reduce((sum, row) => sum + row.amount, 0),
      successCount: success.length,
      successRate: rows.length ? Math.round((success.length / rows.length) * 100) : 0,
      pendingCount: pending.length,
      failedCount: failed.length,
    };
  }, [rows]);

  const updateStatus = (id: string, status: TransactionStatus, kind: TxEventKind) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === id
          ? {
              ...row,
              status,
              paidAt: status === "pending" ? row.paidAt : (row.paidAt ?? new Date().toISOString()),
              events: [...row.events, { kind, time: new Date().toISOString() }],
            }
          : row,
      ),
    );
  };

  const handleRefund = (row: Transaction) => {
    updateStatus(row.id, "refunded", "refunded");
    toast({ title: t("tx.refundedToast"), description: row.id, variant: "success" });
  };

  const handleRetry = (row: Transaction) => {
    updateStatus(row.id, "pending", "retry");
    toast({ title: t("tx.retriedToast"), description: row.id, variant: "success" });
  };

  const handleCopy = (row: Transaction) => {
    void navigator.clipboard?.writeText(row.id).catch(() => undefined);
    toast({ title: t("tx.idCopied"), description: row.id });
  };

  const handleInvoice = (row: Transaction) => {
    toast({ title: t("tx.invoiceToast"), description: row.id });
  };

  const columns: DataTableColumn<Transaction>[] = [
    {
      key: "id",
      header: t("tx.colId"),
      sortable: false,
      render: (row) => (
        <span className="font-display text-sm font-semibold text-content">{row.id}</span>
      ),
    },
    {
      key: "customer",
      header: t("tx.colCustomer"),
      accessor: (row) => row.customer.name,
      render: (row) => (
        <div className="flex flex-col">
          <span className="font-semibold text-content">{row.customer.name}</span>
          <span className="text-xs font-normal text-content-muted">{row.customer.email}</span>
        </div>
      ),
    },
    {
      key: "method",
      header: t("tx.colMethod"),
      sortable: false,
      render: (row) => (
        <Badge variant="neutral" size="sm">
          {t(`tx.method.${row.method}` as MessageKey)}
        </Badge>
      ),
    },
    {
      key: "amount",
      header: t("tx.colAmount"),
      align: "right",
      accessor: (row) => row.amount,
      render: (row) => money(row.amount),
    },
    {
      key: "status",
      header: t("tx.colStatus"),
      sortable: false,
      render: (row) => <StatusBadge status={row.status} t={t} />,
    },
    {
      key: "createdAt",
      header: t("tx.colDate"),
      accessor: (row) => new Date(row.createdAt).getTime(),
      render: (row) => (
        <span className="text-xs text-content-muted">{formatDate(row.createdAt, lang)}</span>
      ),
    },
    {
      key: "actions",
      header: "",
      sortable: false,
      align: "right",
      render: (row) => (
        <div onClick={(event) => event.stopPropagation()}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label={t("tx.actionsFor", { id: row.id })}
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onSelect={() => navigate(detailPath(row.id))}>
                <Eye className="h-4 w-4" /> {t("tx.viewDetail")}
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => handleCopy(row)}>
                <Copy className="h-4 w-4" /> {t("tx.copyId")}
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => handleInvoice(row)}>
                <Download className="h-4 w-4" /> {t("tx.invoice")}
              </DropdownMenuItem>
              {row.status === "success" ? (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onSelect={() => handleRefund(row)}>
                    <Refresh className="h-4 w-4" /> {t("tx.refund")}
                  </DropdownMenuItem>
                </>
              ) : null}
              {row.status === "failed" ? (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onSelect={() => handleRetry(row)}>
                    <Refresh className="h-4 w-4" /> {t("tx.retry")}
                  </DropdownMenuItem>
                </>
              ) : null}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ),
    },
  ];

  const filters: DataTableFilter<Transaction>[] = [
    {
      key: "status",
      label: t("tx.colStatus"),
      options: STATUS_ORDER.map((status) => t(`tx.status.${status}` as MessageKey)),
      match: (row, value) => t(`tx.status.${row.status}` as MessageKey) === value,
    },
    {
      key: "method",
      label: t("tx.colMethod"),
      options: METHOD_ORDER.map((method) => t(`tx.method.${method}` as MessageKey)),
      match: (row, value) => t(`tx.method.${row.method}` as MessageKey) === value,
    },
  ];

  if (id && !active) {
    return (
      <ContentState
        state="error"
        title={t("tx.notFoundTitle")}
        description={t("tx.notFoundDesc")}
        action={
          <Button variant="outline" onClick={() => navigate("/transactions")}>
            {t("tx.back")}
          </Button>
        }
      />
    );
  }

  if (active) {
    return (
      <TransactionDetail
        transaction={active}
        onBack={() => navigate("/transactions")}
        onRefund={() => handleRefund(active)}
        onRetry={() => handleRetry(active)}
        onCopy={() => handleCopy(active)}
        onInvoice={() => handleInvoice(active)}
      />
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-content">{t("tx.title")}</h1>
          <p className="text-sm text-content-muted">
            {t("tx.subtitle", { count: rows.length })}
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => toast({ title: t("tx.exportedToast", { count: rows.length }) })}
        >
          <Download className="h-4 w-4" /> {t("tx.export")}
        </Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label={t("tx.metricRevenue")}
          value={money(stats.revenue)}
          icon={<Wallet className="h-4 w-4" />}
        />
        <MetricCard
          label={t("tx.metricSuccess")}
          value={`${stats.successCount} · ${stats.successRate}%`}
          icon={<CheckCircle className="h-4 w-4" />}
        />
        <MetricCard
          label={t("tx.metricPending")}
          value={String(stats.pendingCount)}
          icon={<Clock className="h-4 w-4" />}
        />
        <MetricCard
          label={t("tx.metricFailed")}
          value={String(stats.failedCount)}
          icon={<AlertCircle className="h-4 w-4" />}
        />
      </div>

      <DataTable
        columns={columns}
        data={rows}
        rowKey={(row) => row.id}
        searchable
        searchPlaceholder={t("tx.searchPlaceholder")}
        filters={filters}
        selectable
        onSelectionChange={setSelected}
        onRowClick={(row) => navigate(detailPath(row.id))}
        pageSize={10}
        pageSizeOptions={[10, 20, 50]}
        defaultSort={{ key: "createdAt", dir: "desc" }}
        emptyMessage={t("tx.empty")}
        labels={{
          searchAria: t("tx.searchAria"),
          selectAll: t("tx.selectAll"),
          selectRow: t("tx.selectRow"),
          all: (label) => t("tx.all", { label }),
          filterAria: (label) => t("tx.filterAria", { label }),
          resetFilters: t("tx.reset"),
          rows: t("tx.rows"),
          pageSizeAria: t("tx.pageSizeAria"),
          showing: (from, to, total) => t("tx.showing", { from, to, total }),
          zeroData: t("tx.zero"),
        }}
        toolbarActions={
          selected.length > 0 ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                toast({ title: t("tx.exportedToast", { count: selected.length }) })
              }
            >
              <Download className="h-4 w-4" />
              {t("tx.exportSelected", { count: selected.length })}
            </Button>
          ) : null
        }
      />
    </div>
  );
}

/** Kartu ringkasan nominal pada detail transaksi. */
function SummaryCard({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="k-panel flex flex-col gap-1.5 p-5">
      <span className="text-[11px] font-semibold uppercase tracking-wider text-content-muted">
        {label}
      </span>
      <span className={strong ? "k-metric text-content" : "font-display text-lg font-bold text-content"}>
        {value}
      </span>
    </div>
  );
}

/** Tampilan detail satu transaksi. */
function TransactionDetail({
  transaction,
  onBack,
  onRefund,
  onRetry,
  onCopy,
  onInvoice,
}: {
  transaction: Transaction;
  onBack: () => void;
  onRefund: () => void;
  onRetry: () => void;
  onCopy: () => void;
  onInvoice: () => void;
}) {
  const { lang, t, pick } = useLanguage();
  const subtotal = transaction.amount - transaction.fee;

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 pb-2 pt-1 sm:pt-2">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex min-w-0 flex-col gap-2">
          <Button variant="ghost" size="sm" className="self-start" onClick={onBack}>
            <ChevronLeft className="h-4 w-4" /> {t("tx.back")}
          </Button>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-2xl font-bold tracking-tight text-content">
              {transaction.id}
            </h1>
            <StatusBadge status={transaction.status} t={t} />
          </div>
          <p className="text-sm text-content-muted">
            {t("tx.createdAt")} {formatDate(transaction.createdAt, lang)} ·{" "}
            {t(`tx.method.${transaction.method}` as MessageKey)} ·{" "}
            {t(`tx.channel.${transaction.channel}` as MessageKey)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 lg:justify-end">
          <Button variant="outline" size="sm" onClick={onCopy}>
            <Copy className="h-4 w-4" /> {t("tx.copyId")}
          </Button>
          <Button variant="outline" size="sm" onClick={onInvoice}>
            <Download className="h-4 w-4" /> {t("tx.invoice")}
          </Button>
          {transaction.status === "success" ? (
            <Button variant="danger" size="sm" onClick={onRefund}>
              <Refresh className="h-4 w-4" /> {t("tx.refund")}
            </Button>
          ) : null}
          {transaction.status === "failed" ? (
            <Button size="sm" onClick={onRetry}>
              <Refresh className="h-4 w-4" /> {t("tx.retry")}
            </Button>
          ) : null}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <SummaryCard label={t("tx.subtotal")} value={money(subtotal)} />
        <SummaryCard label={t("tx.fee")} value={money(transaction.fee)} />
        <SummaryCard label={t("tx.total")} value={money(transaction.amount)} strong />
      </div>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">{t("tx.tabOverview")}</TabsTrigger>
          <TabsTrigger value="items">
            {t("tx.tabItems")} ({transaction.items.length})
          </TabsTrigger>
          <TabsTrigger value="timeline">{t("tx.tabTimeline")}</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>{t("tx.customer")}</CardTitle>
              </CardHeader>
              <CardContent>
                <DescriptionList>
                  <DescriptionItem label={t("tx.customerName")}>
                    {transaction.customer.name}
                  </DescriptionItem>
                  <DescriptionItem label={t("tx.email")}>
                    {transaction.customer.email}
                  </DescriptionItem>
                  <DescriptionItem label={t("tx.phone")}>
                    {transaction.customer.phone}
                  </DescriptionItem>
                </DescriptionList>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t("tx.payment")}</CardTitle>
              </CardHeader>
              <CardContent>
                <DescriptionList>
                  <DescriptionItem label={t("tx.method")}>
                    {t(`tx.method.${transaction.method}` as MessageKey)}
                  </DescriptionItem>
                  <DescriptionItem label={t("tx.channel")}>
                    {t(`tx.channel.${transaction.channel}` as MessageKey)}
                  </DescriptionItem>
                  <DescriptionItem label={t("tx.reference")}>
                    {transaction.reference}
                  </DescriptionItem>
                  <DescriptionItem label={t("tx.paidAt")}>
                    {transaction.paidAt
                      ? formatDate(transaction.paidAt, lang)
                      : t("tx.notPaid")}
                  </DescriptionItem>
                </DescriptionList>
              </CardContent>
            </Card>
          </div>

          {transaction.note ? (
            <InformationAlert tone="info" title={t("tx.note")} className="mt-4">
              {pick(transaction.note)}
            </InformationAlert>
          ) : null}
        </TabsContent>

        <TabsContent value="items">
          <div className="k-panel overflow-x-auto rounded-lg">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b-2 border-border bg-surface-alt text-[11px] uppercase tracking-wider text-content-muted">
                  <th className="px-4 py-3 text-left font-semibold">{t("tx.itemName")}</th>
                  <th className="px-4 py-3 text-right font-semibold">{t("tx.qty")}</th>
                  <th className="px-4 py-3 text-right font-semibold">{t("tx.price")}</th>
                  <th className="px-4 py-3 text-right font-semibold">{t("tx.itemSubtotal")}</th>
                </tr>
              </thead>
              <tbody>
                {transaction.items.map((item) => (
                  <tr key={item.sku} className="border-b border-border last:border-0">
                    <td className="px-4 py-3">
                      <p className="font-display text-sm font-semibold text-content">{item.name}</p>
                      <p className="text-xs text-content-muted">{item.sku}</p>
                    </td>
                    <td className="px-4 py-3 text-right text-sm text-content">{item.qty}</td>
                    <td className="px-4 py-3 text-right text-sm text-content">{money(item.price)}</td>
                    <td className="px-4 py-3 text-right font-display text-sm font-semibold text-content">
                      {money(item.price * item.qty)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        <TabsContent value="timeline">
          <Card>
            <CardHeader>
              <CardTitle>{t("tx.timeline")}</CardTitle>
            </CardHeader>
            <CardContent>
              <Timeline>
                {transaction.events.map((event, index) => (
                  <TimelineItem
                    key={`${event.kind}-${event.time}-${index}`}
                    tone={EVENT_TONE[event.kind]}
                    title={t(`tx.event.${event.kind}` as MessageKey)}
                    time={formatDate(event.time, lang)}
                  />
                ))}
              </Timeline>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
