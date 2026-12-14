/**
 * Contoh kode pemakaian per komponen (kunci = `ComponentDoc.id`).
 *
 * Ditampilkan di bagian "Cara pakai" pada halaman Components, jadi cukup
 * salin dan sesuaikan props-nya dengan data aplikasi.
 */
export const COMPONENT_USAGE: Record<string, string> = {
  grid: `import { Grid, GridItem } from "@sekar/react";

<Grid cols={12} gap="sm">
  <GridItem span={12} md={6}>Kolom kiri</GridItem>
  <GridItem span={12} md={6}>Kolom kanan</GridItem>
</Grid>

// cols: 1 | 2 | 3 | 4 | 6 | 12, gap: "none" | "xs" | "sm" | "md" | "lg" | "xl"
// GridItem: span, sm, md, lg, xl untuk breakpoint responsif`,

  button: `import { Button } from "@sekar/react";
import { Plus } from "@sekar/icons";

<Button>Simpan</Button>
<Button variant="secondary">Sekunder</Button>
<Button variant="outline">Batal</Button>
<Button variant="ghost">Lewati</Button>
<Button variant="danger">Hapus</Button>

<Button size="sm" onClick={handleSave}>Simpan</Button>
<Button variant="primary" onClick={handleCreate}>
  <Plus className="h-4 w-4" /> Tambah
</Button>`,

  badge: `import { Badge } from "@sekar/react";

<Badge variant="success">Success</Badge>
<Badge variant="warning">Pending</Badge>
<Badge variant="error">Gagal</Badge>
<Badge variant="info">Info</Badge>
<Badge variant="accent" size="sm">Admin</Badge>`,

  input: `import { Input, Label } from "@sekar/react";

<div className="flex flex-col gap-1.5">
  <Label htmlFor="nama">Nama lengkap</Label>
  <Input id="nama" placeholder="Masukkan nama…" />
</div>

<Input type="email" placeholder="email@domain.com" />
<Input disabled placeholder="Tidak bisa diubah" />`,

  label: `import { Label, Input } from "@sekar/react";

<Label htmlFor="email">Email</Label>
<Input id="email" placeholder="email@domain.com" />

// Label otomatis huruf kapital + tracking; hubungkan lewat htmlFor = id input.`,

  separator: `import { Separator } from "@sekar/react";

<Separator />
<Separator orientation="vertical" className="h-6" />`,

  skeleton: `import { Skeleton } from "@sekar/react";

<Skeleton className="h-10 w-10" />
<Skeleton className="h-3 w-1/2" />
<Skeleton className="h-24 w-full" />`,

  spinner: `import { Spinner } from "@sekar/react";

<Spinner />
<Spinner size={24} />`,

  switch: `import { Switch } from "@sekar/react";

const [on, setOn] = React.useState(true);

<Switch checked={on} onCheckedChange={setOn} aria-label="Notifikasi" />
<Switch defaultChecked aria-label="Akun aktif" />
<Switch disabled aria-label="Terkunci" />`,

  "toggle-button": `import { ToggleButton } from "@sekar/react";

const [pressed, setPressed] = React.useState(false);

<ToggleButton pressed={pressed} onPressedChange={setPressed}>
  {pressed ? "Aktif" : "Mati"}
</ToggleButton>`,

  progress: `import { Progress } from "@sekar/react";

<Progress value={30} />
<Progress value={70} showValue />
<Progress value={100} showValue />`,

  pagination: `import { Pagination } from "@sekar/react";

const [page, setPage] = React.useState(1);

<Pagination page={page} totalPages={25} onPageChange={setPage} />`,

  "navigation-item": `import { NavigationItem } from "@sekar/react";
import { Layers } from "@sekar/icons";

<NavigationItem
  label="Dashboard"
  icon={<Layers className="h-4 w-4" />}
  active={page === "dashboard"}
  onClick={() => setPage("dashboard")}
/>`,

  checkbox: `import { Checkbox } from "@sekar/react";

const [checked, setChecked] = React.useState(false);

<Checkbox checked={checked} onCheckedChange={setChecked} aria-label="Setuju" />
<Checkbox defaultChecked aria-label="Terkunci" />
<Checkbox indeterminate aria-label="Sebagian terpilih" />
<Checkbox disabled aria-label="Nonaktif" />`,

  dialog: `import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  Button,
} from "@sekar/react";

<Dialog>
  <DialogTrigger asChild>
    <Button>Buka dialog</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Konfirmasi pesanan</DialogTitle>
      <DialogDescription>Pastikan data sudah benar.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <Button variant="outline">Batal</Button>
      <Button>Lanjutkan</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`,

  sheet: `import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  Button,
} from "@sekar/react";

<Sheet>
  <SheetTrigger asChild>
    <Button variant="secondary">Buka drawer</Button>
  </SheetTrigger>
  <SheetContent side="right">
    <SheetHeader>
      <SheetTitle>Detail transaksi</SheetTitle>
      <SheetDescription>#TRX-001 · Rp 50.000</SheetDescription>
    </SheetHeader>
    <SheetFooter>
      <Button variant="outline">Tutup</Button>
    </SheetFooter>
  </SheetContent>
</Sheet>`,

  toast: `// Bungkus aplikasi dengan <ToastProvider> sekali di root.
import { ToastProvider, useToast, Button } from "@sekar/react";

function SimpanButton() {
  const { toast } = useToast();
  return (
    <Button
      onClick={() =>
        toast({ title: "Tersimpan", description: "Perubahan disimpan.", variant: "success" })
      }
    >
      Simpan
    </Button>
  );
}

// variant: "default" | "success" | "danger", opsional duration (ms)`,

  tooltip: `import { Tooltip, TooltipTrigger, TooltipContent, Button } from "@sekar/react";

// Bungkus aplikasi dengan <TooltipProvider> sekali di root.
<Tooltip>
  <TooltipTrigger asChild>
    <Button variant="outline">Arahkan kursor</Button>
  </TooltipTrigger>
  <TooltipContent>Ini tooltip</TooltipContent>
</Tooltip>`,

  "dropdown-menu": `import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  Button,
} from "@sekar/react";

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Buka menu</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent align="start">
    <DropdownMenuLabel>Aksi</DropdownMenuLabel>
    <DropdownMenuItem onSelect={handleEdit}>
      Edit <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
    </DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem onSelect={handleDelete}>Hapus</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,

  card: `import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Button,
} from "@sekar/react";

<Card>
  <CardHeader>
    <CardTitle>Judul kartu</CardTitle>
    <CardDescription>Deskripsi singkat kartu.</CardDescription>
  </CardHeader>
  <CardContent>Konten kartu berada di sini.</CardContent>
  <CardFooter>
    <Button size="sm">Aksi</Button>
    <Button size="sm" variant="outline">Batal</Button>
  </CardFooter>
</Card>`,

  "metric-card": `import { MetricCard, AreaChart } from "@sekar/react";
import { Wallet } from "@sekar/icons";

<MetricCard
  label="Total Revenue"
  value="Rp 125.400.000"
  trend="12.5%"
  icon={<Wallet className="h-4 w-4" />}
  sparkline={<AreaChart data={sparkData} height={32} showDots={false} />}
/>

// trendDirection: "up" (default) | "down"`,

  "data-table": `import { DataTable, type DataTableColumn, type DataTableFilter } from "@sekar/react";

const columns: DataTableColumn<Row>[] = [
  { key: "id", header: "ID", sortable: false },
  { key: "user", header: "User" },
  {
    key: "amount",
    header: "Amount",
    align: "right",
    // accessor numerik agar sorting nominal benar
    accessor: (row) => Number(row.amount.replace(/\\D/g, "")),
    render: (row) => row.amount,
  },
];

const filters: DataTableFilter<Row>[] = [
  // 1. Opsi manual
  { key: "status", label: "Status", options: ["Success", "Pending"] },
  // 2. Opsi otomatis dari nilai unik data
  { key: "role", label: "Role" },
  // 3. Predikat kustom (mis. rentang nominal)
  {
    key: "amount",
    label: "Amount",
    options: ["< Rp 100.000", "≥ Rp 100.000"],
    match: (row, value) =>
      value.startsWith("<") ? row.nominal < 100000 : row.nominal >= 100000,
  },
];

<DataTable
  columns={columns}
  data={rows}
  rowKey={(row) => row.id}
  searchable
  filters={filters}
  selectable
  onSelectionChange={setSelected}
  onRowClick={setActive}
  defaultSort={{ key: "user", dir: "asc" }}
  pageSize={5}
  pageSizeOptions={[5, 10, 20]}
  stickyHeader
  maxHeight={420}
  loading={loading}
  emptyMessage="Tidak ada data"
/>`,

  chart: `import {
  AreaChart,
  LineChart,
  BarChart,
  HorizontalBarChart,
  StackedBarChart,
  DonutChart,
  Sparkline,
} from "@sekar/react";

const data = [
  { label: "Sen", value: 32 },
  { label: "Sel", value: 45 },
];

<AreaChart data={data} height={180} />

<LineChart
  series={[
    { name: "Revenue", data },
    { name: "Target", data: target, color: "var(--k-color-gold)" },
  ]}
  height={200}
/>

<BarChart data={data} height={180} showValues />
<HorizontalBarChart data={data} />
<StackedBarChart data={stackData} height={180} />
<DonutChart data={data} centerLabel="Sesi" />
<Sparkline data={data} height={40} />`,

  tabs: `import { Tabs, TabsList, TabsTrigger, TabsContent } from "@sekar/react";

<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="activity">Activity</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">Konten overview…</TabsContent>
  <TabsContent value="activity">Konten aktivitas…</TabsContent>
</Tabs>

// Terkontrol: <Tabs value={tab} onValueChange={setTab}>`,

  "description-list": `import { DescriptionList, DescriptionItem } from "@sekar/react";

<DescriptionList>
  <DescriptionItem label="Order ID">#TRX-78492</DescriptionItem>
  <DescriptionItem label="Customer">Ayu Lestari</DescriptionItem>
  <DescriptionItem label="Amount">Rp 50.000</DescriptionItem>
  <DescriptionItem label="Status">
    <Badge variant="success" size="sm">Success</Badge>
  </DescriptionItem>
</DescriptionList>`,

  timeline: `import { Timeline, TimelineItem } from "@sekar/react";

<Timeline>
  <TimelineItem title="Order created" time="14:20" />
  <TimelineItem title="Payment received" time="14:21" tone="success" />
  <TimelineItem title="Processing" time="14:25" tone="warning" />
  <TimelineItem
    title="Completed"
    description="Order finished and received by the customer."
    time="14:30"
    tone="success"
  />
</Timeline>

// tone: "default" | "success" | "warning" | "danger"`,

  "content-state": `import { ContentState, Button } from "@sekar/react";

<ContentState state="loading" title="Memuat…" />
<ContentState state="empty" title="Belum ada data" description="Tambahkan item baru." />
<ContentState
  state="error"
  title="Gagal memuat"
  description="Coba lagi beberapa saat."
  action={<Button size="sm" onClick={reload}>Coba lagi</Button>}
/>`,

  "feedback-banner": `import { FeedbackBanner } from "@sekar/react";

<FeedbackBanner
  tone="success"
  title="Transaksi berhasil"
  description="Dana sudah masuk ke saldo."
  onClose={() => setClosed(true)}
/>

// tone: "success" | "info" | "warning" | "error"`,

  "information-alert": `import { InformationAlert } from "@sekar/react";

<InformationAlert tone="warning" title="Verifikasi diperlukan">
  Verifikasi akun sebelum pencairan dana.
</InformationAlert>

// tone: "info" | "warning" | "error"`,

  textarea: `import { Textarea, Label } from "@sekar/react";

<div className="flex flex-col gap-1.5">
  <Label htmlFor="catatan">Catatan</Label>
  <Textarea id="catatan" placeholder="Tulis catatan…" rows={4} />
</div>`,

  "search-field": `import { SearchField } from "@sekar/react";

const [query, setQuery] = React.useState("");

<SearchField
  value={query}
  onChange={(event) => setQuery(event.target.value)}
  placeholder="Cari game atau voucher…"
  shortcut="⌘K"
  containerClassName="max-w-sm"
/>`,

  select: `import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@sekar/react";

const [value, setValue] = React.useState("id");

<Select value={value} onValueChange={setValue}>
  <SelectTrigger aria-label="Bahasa">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="id">Bahasa Indonesia</SelectItem>
    <SelectItem value="en">English</SelectItem>
  </SelectContent>
</Select>`,

  "date-input": `import { DateInput, Label } from "@sekar/react";

const [date, setDate] = React.useState("");

<Label htmlFor="tanggal">Tanggal</Label>
<DateInput
  id="tanggal"
  value={date}
  onChange={setDate} // nilai ISO: "yyyy-mm-dd"
/>

// defaultValue="2026-12-14" untuk mode tidak terkontrol`,

  "time-input": `import { TimeInput, Label } from "@sekar/react";

const [time, setTime] = React.useState("09:30");

<Label htmlFor="waktu">Waktu</Label>
<TimeInput
  id="waktu"
  value={time}
  onChange={setTime} // format "HH:mm"
/>`,

  combobox: `import { Combobox, Label } from "@sekar/react";

const [city, setCity] = React.useState("jakarta");

<Label htmlFor="kota">Kota</Label>
<Combobox
  id="kota"
  value={city}
  onChange={setCity}
  placeholder="Cari kota…"
  options={[
    { value: "jakarta", label: "Jakarta" },
    { value: "bandung", label: "Bandung" },
  ]}
/>`,
};
