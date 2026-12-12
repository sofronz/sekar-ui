import {
  AreaChart,
  Badge,
  BarChart,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  DataTable,
  type DataTableColumn,
} from "@karina/react";
import { Icon } from "../components/Icon";
import { revenue, traffic, users, type UserRow } from "../data/mock";

const stats = [
  { label: "Total Pengguna", value: "12,480", delta: "+8.2%", up: true, icon: "users" },
  { label: "Pendapatan", value: "$42.9k", delta: "+3.1%", up: true, icon: "dollar" },
  { label: "Sesi", value: "8,204", delta: "-1.2%", up: false, icon: "activity" },
  { label: "Konversi", value: "3.8%", delta: "+0.4%", up: true, icon: "chart" },
] as const;

const recentColumns: DataTableColumn<UserRow>[] = [
  { key: "name", header: "Nama", sortable: false },
  { key: "email", header: "Email", sortable: false },
  {
    key: "role",
    header: "Role",
    sortable: false,
    render: (row) => (
      <Badge variant={row.role === "Admin" ? "accent" : row.role === "Editor" ? "warning" : "neutral"}>
        {row.role}
      </Badge>
    ),
  },
  {
    key: "status",
    header: "Status",
    sortable: false,
    render: (row) => <Badge variant={row.status === "Aktif" ? "success" : "glass"}>{row.status}</Badge>,
  },
];

/** Halaman ringkasan performa. */
export function Overview() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-content">Overview</h1>
          <p className="text-sm text-content-muted">Ringkasan performa hari ini.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary">Export</Button>
          <Button>
            <Icon name="plus" className="h-4 w-4" /> Tambah
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="flex flex-col gap-2 p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-content-muted">{s.label}</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-content text-bg">
                  <Icon name={s.icon} />
                </span>
              </div>
              <span className="text-2xl font-semibold text-content">{s.value}</span>
              <Badge variant={s.up ? "success" : "danger"}>{s.delta}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Pendapatan</CardTitle>
            <CardDescription>7 hari terakhir</CardDescription>
          </CardHeader>
          <CardContent>
            <AreaChart data={revenue} height={200} color="var(--k-color-accent)" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Traffic per platform</CardTitle>
            <CardDescription>Distribusi sesi</CardDescription>
          </CardHeader>
          <CardContent>
            <BarChart data={traffic} height={200} color="var(--k-color-text-muted)" />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pengguna terbaru</CardTitle>
          <CardDescription>5 akun yang baru bergabung</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable columns={recentColumns} data={users.slice(0, 5)} />
        </CardContent>
      </Card>
    </div>
  );
}
