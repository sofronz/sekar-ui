import * as React from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  AreaChart,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  DataTable,
  DescriptionItem,
  DescriptionList,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  InformationAlert,
  Input,
  Label,
  MetricCard,
  Progress,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  useToast,
  type BadgeProps,
  type DataTableColumn,
  type DataTableFilter,
} from "@sekar/react";
import {
  AlertTriangle,
  CheckCircle,
  ChevronLeft,
  Copy,
  Edit,
  MoreHorizontal,
  Package,
  Plus,
  Trash,
  TrendingUp,
  Wallet,
  XCircle,
} from "@sekar/icons";
import {
  LOW_STOCK_THRESHOLD,
  products as seedProducts,
  type Product,
  type ProductCategory,
  type ProductStatus,
} from "../data/products";
import { localizeDay, useLanguage, type Language, type MessageKey } from "../i18n";
import { decodeParam } from "../lib/route";

const STATUS_ORDER: ProductStatus[] = ["active", "draft", "archived"];
const CATEGORY_ORDER: ProductCategory[] = [
  "voucher",
  "topup",
  "joki",
  "subscription",
  "accessories",
];

const STATUS_VARIANT: Record<ProductStatus, BadgeProps["variant"]> = {
  active: "success",
  draft: "pending",
  archived: "neutral",
};

const DAYS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

const currency = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

/** Format rupiah tanpa desimal. */
function money(value: number): string {
  return currency.format(value);
}

/** Format tanggal ISO sesuai bahasa aktif. */
function formatDate(iso: string, lang: Language): string {
  return new Intl.DateTimeFormat(lang === "en" ? "en-US" : "id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(iso));
}

/** Badge status produk. */
function ProductStatusBadge({ status }: { status: ProductStatus }) {
  const { t } = useLanguage();
  return (
    <Badge variant={STATUS_VARIANT[status]} size="sm">
      {t(`products.status.${status}` as MessageKey)}
    </Badge>
  );
}

/** Badge kategori produk. */
function CategoryBadge({ category }: { category: ProductCategory }) {
  const { t } = useLanguage();
  return (
    <Badge variant="neutral" size="sm">
      {t(`products.category.${category}` as MessageKey)}
    </Badge>
  );
}

/** Nilai awal form add/edit produk. */
interface ProductFormValues {
  name: string;
  sku: string;
  category: ProductCategory;
  price: number;
  stock: number;
  status: ProductStatus;
  description: string;
}

/**
 * Dialog untuk menambah atau mengedit produk.
 *
 * Form demo: submit hanya memperbarui state lokal + toast (tanpa API).
 */
function ProductDialog({
  open,
  mode,
  initial,
  onOpenChange,
  onSubmit,
}: {
  open: boolean;
  mode: "add" | "edit";
  initial?: Product;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: ProductFormValues) => void;
}) {
  const { t, pick } = useLanguage();
  const [name, setName] = React.useState("");
  const [sku, setSku] = React.useState("");
  const [category, setCategory] = React.useState<ProductCategory>("voucher");
  const [price, setPrice] = React.useState("0");
  const [stock, setStock] = React.useState("0");
  const [status, setStatus] = React.useState<ProductStatus>("draft");
  const [description, setDescription] = React.useState("");

  React.useEffect(() => {
    if (!open) return;
    setName(initial?.name ?? "");
    setSku(initial?.sku ?? "");
    setCategory(initial?.category ?? "voucher");
    setPrice(String(initial?.price ?? 0));
    setStock(String(initial?.stock ?? 0));
    setStatus(initial?.status ?? "draft");
    setDescription(initial ? pick(initial.description) : "");
  }, [open, initial, pick]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{mode === "add" ? t("products.addTitle") : t("products.editTitle")}</DialogTitle>
          <DialogDescription>
            {mode === "add" ? t("products.addSubtitle") : t("products.editSubtitle")}
          </DialogDescription>
        </DialogHeader>

        <form
          className="flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit({
              name,
              sku,
              category,
              price: Number(price) || 0,
              stock: Number(stock) || 0,
              status,
              description,
            });
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="product-form-name">{t("products.formName")}</Label>
              <Input
                id="product-form-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder={t("products.formNamePlaceholder")}
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="product-form-sku">{t("products.formSku")}</Label>
              <Input
                id="product-form-sku"
                value={sku}
                onChange={(event) => setSku(event.target.value)}
                placeholder={t("products.formSkuPlaceholder")}
                required
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="product-form-category">{t("products.formCategory")}</Label>
              <Select
                value={category}
                onValueChange={(value) => setCategory(value as ProductCategory)}
              >
                <SelectTrigger id="product-form-category" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORY_ORDER.map((value) => (
                    <SelectItem key={value} value={value}>
                      {t(`products.category.${value}` as MessageKey)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="product-form-status">{t("products.formStatus")}</Label>
              <Select value={status} onValueChange={(value) => setStatus(value as ProductStatus)}>
                <SelectTrigger id="product-form-status" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {STATUS_ORDER.map((value) => (
                    <SelectItem key={value} value={value}>
                      {t(`products.status.${value}` as MessageKey)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="product-form-price">{t("products.formPrice")}</Label>
              <Input
                id="product-form-price"
                type="number"
                min={0}
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="product-form-stock">{t("products.formStock")}</Label>
              <Input
                id="product-form-stock"
                type="number"
                min={0}
                value={stock}
                onChange={(event) => setStock(event.target.value)}
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="product-form-description">{t("products.formDescription")}</Label>
            <Textarea
              id="product-form-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder={t("products.formDescriptionPlaceholder")}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              {t("products.formCancel")}
            </Button>
            <Button type="submit">
              {mode === "add" ? t("products.formAdd") : t("products.formSave")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Halaman management produk.
 *
 * Menampilkan metrik katalog, tabel produk dengan filter kategori/status,
 * aksi add/edit/duplicate/archive/delete, dan detail produk.
 */
export function Products() {
  const { id: rawId } = useParams<{ id?: string }>();
  const id = decodeParam(rawId);
  const navigate = useNavigate();
  const { lang, t } = useLanguage();
  const { toast } = useToast();
  const [rows, setRows] = React.useState<Product[]>(seedProducts);
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);
  const [addOpen, setAddOpen] = React.useState(false);
  const [editingId, setEditingId] = React.useState<string | null>(null);

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  const active = id ? rows.find((row) => row.id === id) : undefined;
  const detailPath = (rowId: string) => `/products/${rowId}`;
  const editing = editingId ? rows.find((row) => row.id === editingId) : undefined;

  const stats = React.useMemo(() => {
    return {
      active: rows.filter((row) => row.status === "active").length,
      lowStock: rows.filter((row) => row.stock > 0 && row.stock < LOW_STOCK_THRESHOLD).length,
      outOfStock: rows.filter((row) => row.stock === 0).length,
    };
  }, [rows]);

  const setStatus = (id: string, status: ProductStatus) => {
    setRows((prev) => prev.map((row) => (row.id === id ? { ...row, status } : row)));
  };

  const handleArchive = (row: Product) => {
    const next: ProductStatus = row.status === "archived" ? "active" : "archived";
    setStatus(row.id, next);
    toast({
      title: next === "archived" ? t("products.archiveToast") : t("products.activateToast"),
      description: row.name,
      variant: next === "archived" ? "danger" : "success",
    });
  };

  const handleDuplicate = (row: Product) => {
    const copy: Product = {
      ...row,
      id: `PRD-${3000 + rows.length}`,
      name: `${row.name} (copy)`,
      sku: `${row.sku}-COPY`,
      status: "draft",
      sold: 0,
      updatedAt: new Date().toISOString(),
    };
    setRows((prev) => [copy, ...prev]);
    toast({ title: t("products.duplicateToast"), description: copy.name, variant: "success" });
  };

  const handleDelete = (row: Product) => {
    setRows((prev) => prev.filter((item) => item.id !== row.id));
    if (id === row.id) navigate("/products");
    toast({ title: t("products.deleteToast"), description: row.name, variant: "danger" });
  };

  const handleCopySku = (row: Product) => {
    void navigator.clipboard?.writeText(row.sku).catch(() => undefined);
    toast({ title: t("products.skuCopied"), description: row.sku });
  };

  const bulkSetStatus = (status: ProductStatus) => {
    const ids = new Set(selectedIds);
    setRows((prev) => prev.map((row) => (ids.has(row.id) ? { ...row, status } : row)));
    toast({
      title:
        status === "archived"
          ? t("products.bulkArchiveToast", { count: selectedIds.length })
          : t("products.bulkActivateToast", { count: selectedIds.length }),
      variant: status === "archived" ? "danger" : "success",
    });
  };

  const handleAdd = (values: ProductFormValues) => {
    const next: Product = {
      id: `PRD-${3000 + rows.length}`,
      name: values.name,
      sku: values.sku,
      category: values.category,
      price: values.price,
      stock: values.stock,
      sold: 0,
      status: values.status,
      updatedAt: new Date().toISOString(),
      description: { id: values.description, en: values.description },
      salesHistory: [0, 0, 0, 0, 0, 0, 0],
    };
    setRows((prev) => [next, ...prev]);
    setAddOpen(false);
    toast({ title: t("products.addToast"), description: values.name, variant: "success" });
  };

  const handleEdit = (values: ProductFormValues) => {
    if (!editingId) return;
    setRows((prev) =>
      prev.map((row) =>
        row.id === editingId
          ? {
              ...row,
              name: values.name,
              sku: values.sku,
              category: values.category,
              price: values.price,
              stock: values.stock,
              status: values.status,
              description: { id: values.description, en: values.description },
              updatedAt: new Date().toISOString(),
            }
          : row,
      ),
    );
    setEditingId(null);
    toast({ title: t("products.editToast"), description: values.name, variant: "success" });
  };

  const columns: DataTableColumn<Product>[] = [
    {
      key: "name",
      header: t("products.colProduct"),
      accessor: (row) => row.name,
      render: (row) => (
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border-2 border-border-strong bg-surface-alt text-content">
            <Package className="h-4 w-4" />
          </span>
          <div className="flex min-w-0 flex-col">
            <span className="font-semibold text-content">{row.name}</span>
            <span className="truncate text-xs font-normal text-content-muted">{row.sku}</span>
          </div>
        </div>
      ),
    },
    {
      key: "category",
      header: t("products.colCategory"),
      sortable: false,
      render: (row) => <CategoryBadge category={row.category} />,
    },
    {
      key: "price",
      header: t("products.colPrice"),
      align: "right",
      accessor: (row) => row.price,
      render: (row) => money(row.price),
    },
    {
      key: "stock",
      header: t("products.colStock"),
      align: "right",
      accessor: (row) => row.stock,
      render: (row) => (
        <span className={row.stock === 0 ? "font-semibold text-danger" : "text-content"}>
          {row.stock}
          {row.stock === 0 ? ` · ${t("products.outOfStock")}` : ""}
        </span>
      ),
    },
    {
      key: "sold",
      header: t("products.colSold"),
      align: "right",
      accessor: (row) => row.sold,
      render: (row) => row.sold,
    },
    {
      key: "status",
      header: t("products.colStatus"),
      sortable: false,
      render: (row) => <ProductStatusBadge status={row.status} />,
    },
    {
      key: "updatedAt",
      header: t("products.colUpdated"),
      accessor: (row) => new Date(row.updatedAt).getTime(),
      render: (row) => (
        <span className="text-xs text-content-muted">{formatDate(row.updatedAt, lang)}</span>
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
                aria-label={t("products.actionsFor", { name: row.name })}
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onSelect={() => navigate(detailPath(row.id))}>
                <Package className="h-4 w-4" /> {t("products.viewDetail")}
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setEditingId(row.id)}>
                <Edit className="h-4 w-4" /> {t("products.edit")}
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => handleDuplicate(row)}>
                <Copy className="h-4 w-4" /> {t("products.duplicate")}
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => handleCopySku(row)}>
                <Copy className="h-4 w-4" /> {t("products.copySku")}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={() => handleArchive(row)}>
                {row.status === "archived" ? (
                  <CheckCircle className="h-4 w-4" />
                ) : (
                  <XCircle className="h-4 w-4" />
                )}
                {row.status === "archived" ? t("products.activate") : t("products.archive")}
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => handleDelete(row)}>
                <Trash className="h-4 w-4" /> {t("products.delete")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ),
    },
  ];

  const filters: DataTableFilter<Product>[] = [
    {
      key: "category",
      label: t("products.colCategory"),
      options: CATEGORY_ORDER.map((category) => t(`products.category.${category}` as MessageKey)),
      match: (row, value) => t(`products.category.${row.category}` as MessageKey) === value,
    },
    {
      key: "status",
      label: t("products.colStatus"),
      options: STATUS_ORDER.map((status) => t(`products.status.${status}` as MessageKey)),
      match: (row, value) => t(`products.status.${row.status}` as MessageKey) === value,
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      {active ? (
        <ProductDetail
          product={active}
          onBack={() => navigate("/products")}
          onEdit={() => setEditingId(active.id)}
          onDuplicate={() => handleDuplicate(active)}
          onArchive={() => handleArchive(active)}
          onDelete={() => handleDelete(active)}
        />
      ) : (
        <>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-content">
                {t("products.title")}
              </h1>
              <p className="text-sm text-content-muted">
                {t("products.subtitle", { count: rows.length })}
              </p>
            </div>
            <Button onClick={() => setAddOpen(true)}>
              <Plus className="h-4 w-4" /> {t("products.add")}
            </Button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard
              label={t("products.metricTotal")}
              value={String(rows.length)}
              icon={<Package className="h-4 w-4" />}
            />
            <MetricCard
              label={t("products.metricActive")}
              value={String(stats.active)}
              icon={<CheckCircle className="h-4 w-4" />}
            />
            <MetricCard
              label={t("products.metricLowStock")}
              value={String(stats.lowStock)}
              icon={<AlertTriangle className="h-4 w-4" />}
            />
            <MetricCard
              label={t("products.metricOutOfStock")}
              value={String(stats.outOfStock)}
              icon={<XCircle className="h-4 w-4" />}
            />
          </div>

          <DataTable
            columns={columns}
            data={rows}
            rowKey={(row) => row.id}
            searchable
            searchPlaceholder={t("products.searchPlaceholder")}
            filters={filters}
            selectable
            onSelectionChange={(selected) => setSelectedIds(selected.map((row) => row.id))}
            onRowClick={(row) => navigate(detailPath(row.id))}
            pageSize={10}
            pageSizeOptions={[10, 25, 50]}
            defaultSort={{ key: "updatedAt", dir: "desc" }}
            emptyMessage={t("products.empty")}
            labels={{
              searchAria: t("datatable.searchAria"),
              selectAll: t("datatable.selectAll"),
              selectRow: t("datatable.selectRow"),
              all: (label) => t("datatable.all", { label }),
              filterAria: (label) => t("datatable.filterAria", { label }),
              resetFilters: t("datatable.reset"),
              rows: t("datatable.rows"),
              pageSizeAria: t("datatable.pageSizeAria"),
              showing: (from, to, total) => t("datatable.showing", { from, to, total }),
              zeroData: t("datatable.empty"),
            }}
            toolbarActions={
              selectedIds.length > 0 ? (
                <div className="flex flex-wrap items-center gap-2">
                  <Button variant="outline" size="sm" onClick={() => bulkSetStatus("active")}>
                    <CheckCircle className="h-4 w-4" />
                    {t("products.bulkActivate", { count: selectedIds.length })}
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => bulkSetStatus("archived")}>
                    <XCircle className="h-4 w-4" />
                    {t("products.bulkArchive", { count: selectedIds.length })}
                  </Button>
                </div>
              ) : null
            }
          />
        </>
      )}

      <ProductDialog
        open={addOpen}
        mode="add"
        onOpenChange={setAddOpen}
        onSubmit={handleAdd}
      />
      <ProductDialog
        open={editingId !== null}
        mode="edit"
        initial={editing}
        onOpenChange={(open) => {
          if (!open) setEditingId(null);
        }}
        onSubmit={handleEdit}
      />
    </div>
  );
}

/** Detail satu produk. */
function ProductDetail({
  product,
  onBack,
  onEdit,
  onDuplicate,
  onArchive,
  onDelete,
}: {
  product: Product;
  onBack: () => void;
  onEdit: () => void;
  onDuplicate: () => void;
  onArchive: () => void;
  onDelete: () => void;
}) {
  const { lang, t, pick } = useLanguage();
  const revenue = product.price * product.sold;
  const inventoryValue = product.price * product.stock;

  const salesData = React.useMemo(
    () =>
      product.salesHistory.map((value, index) => ({
        label: localizeDay(DAYS[index] ?? String(index), lang),
        value,
      })),
    [product.salesHistory, lang],
  );

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 pb-2 pt-1 sm:pt-2">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex min-w-0 flex-col gap-2">
          <Button variant="ghost" size="sm" className="self-start" onClick={onBack}>
            <ChevronLeft className="h-4 w-4" /> {t("products.back")}
          </Button>
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border-2 border-border-strong bg-accent-soft text-content shadow-pop-sm">
              <Package className="h-6 w-6" />
            </span>
            <div className="flex min-w-0 flex-col">
              <h1 className="truncate font-display text-2xl font-bold tracking-tight text-content">
                {product.name}
              </h1>
              <p className="truncate text-sm text-content-muted">{product.sku}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <CategoryBadge category={product.category} />
            <ProductStatusBadge status={product.status} />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 lg:justify-end">
          <Button variant="outline" size="sm" onClick={onEdit}>
            <Edit className="h-4 w-4" /> {t("products.edit")}
          </Button>
          <Button variant="outline" size="sm" onClick={onDuplicate}>
            <Copy className="h-4 w-4" /> {t("products.duplicate")}
          </Button>
          <Button
            variant={product.status === "archived" ? "primary" : "danger"}
            size="sm"
            onClick={onArchive}
          >
            {product.status === "archived" ? (
              <CheckCircle className="h-4 w-4" />
            ) : (
              <XCircle className="h-4 w-4" />
            )}
            {product.status === "archived" ? t("products.activate") : t("products.archive")}
          </Button>
          <Button variant="ghost" size="sm" onClick={onDelete}>
            <Trash className="h-4 w-4" /> {t("products.delete")}
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label={t("products.price")} value={money(product.price)} icon={<Wallet className="h-4 w-4" />} />
        <MetricCard
          label={t("products.stock")}
          value={String(product.stock)}
          icon={<Package className="h-4 w-4" />}
        />
        <MetricCard
          label={t("products.sold")}
          value={String(product.sold)}
          icon={<TrendingUp className="h-4 w-4" />}
        />
        <MetricCard label={t("products.inventoryValue")} value={money(inventoryValue)} icon={<Wallet className="h-4 w-4" />} />
      </div>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">{t("products.tabOverview")}</TabsTrigger>
          <TabsTrigger value="inventory">{t("products.tabInventory")}</TabsTrigger>
          <TabsTrigger value="performance">{t("products.tabPerformance")}</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>{t("products.detail")}</CardTitle>
              </CardHeader>
              <CardContent>
                <DescriptionList>
                  <DescriptionItem label={t("products.sku")}>{product.sku}</DescriptionItem>
                  <DescriptionItem label={t("products.category")}>
                    <CategoryBadge category={product.category} />
                  </DescriptionItem>
                  <DescriptionItem label={t("products.status")}>
                    <ProductStatusBadge status={product.status} />
                  </DescriptionItem>
                  <DescriptionItem label={t("products.updatedAt")}>
                    {formatDate(product.updatedAt, lang)}
                  </DescriptionItem>
                </DescriptionList>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t("products.description")}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-content-muted">
                {pick(product.description)}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="inventory">
          <div className="flex flex-col gap-4">
            {product.stock === 0 ? (
              <InformationAlert tone="danger" title={t("products.outOfStockAlertTitle")}>
                {t("products.outOfStockAlertDesc")}
              </InformationAlert>
            ) : product.stock < LOW_STOCK_THRESHOLD ? (
              <InformationAlert tone="warning" title={t("products.lowStockAlertTitle")}>
                {t("products.lowStockAlertDesc", {
                  stock: product.stock,
                  threshold: LOW_STOCK_THRESHOLD,
                })}
              </InformationAlert>
            ) : null}

            <Card>
              <CardHeader>
                <CardTitle>{t("products.inventory")}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-content-muted">{t("products.stockLevel")}</span>
                    <span className="font-display font-semibold text-content">
                      {product.stock} / {LOW_STOCK_THRESHOLD * 5}
                    </span>
                  </div>
                  <Progress
                    value={Math.min(100, Math.round((product.stock / (LOW_STOCK_THRESHOLD * 5)) * 100))}
                    showValue
                  />
                </div>

                <DescriptionList>
                  <DescriptionItem label={t("products.stock")}>{product.stock}</DescriptionItem>
                  <DescriptionItem label={t("products.lowStockThreshold")}>
                    {LOW_STOCK_THRESHOLD}
                  </DescriptionItem>
                  <DescriptionItem label={t("products.sold")}>{product.sold}</DescriptionItem>
                  <DescriptionItem label={t("products.inventoryValue")}>
                    {money(inventoryValue)}
                  </DescriptionItem>
                </DescriptionList>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance">
          <div className="flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <MetricCard
                label={t("products.totalSold")}
                value={String(product.sold)}
                icon={<TrendingUp className="h-4 w-4" />}
              />
              <MetricCard
                label={t("products.totalRevenue")}
                value={money(revenue)}
                icon={<Wallet className="h-4 w-4" />}
              />
            </div>

            <Card>
              <CardHeader>
                <CardTitle>{t("products.sales7d")}</CardTitle>
              </CardHeader>
              <CardContent>
                <AreaChart data={salesData} height={200} />
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
