import * as React from "react";
import {
  Badge,
  Button,
  DataTable,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
  useToast,
  type DataTableColumn,
} from "@karina/react";
import { Icon } from "../components/Icon";
import { users, type UserRow } from "../data/mock";

/** Halaman daftar pengguna (CRUD list) dengan Data Table. */
export function Data() {
  const [query, setQuery] = React.useState("");
  const { toast } = useToast();

  const filtered = React.useMemo(
    () =>
      users.filter(
        (u) =>
          u.name.toLowerCase().includes(query.toLowerCase()) ||
          u.email.toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  );

  const columns: DataTableColumn<UserRow>[] = [
    {
      key: "name",
      header: "Nama",
      render: (row) => (
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-alt text-xs font-semibold text-accent-fg">
            {row.name.charAt(0)}
          </span>
          <span className="font-medium text-content">{row.name}</span>
        </div>
      ),
    },
    { key: "email", header: "Email" },
    {
      key: "role",
      header: "Role",
      render: (row) => (
        <Badge variant={row.role === "Admin" ? "accent" : row.role === "Editor" ? "warning" : "neutral"}>
          {row.role}
        </Badge>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (row) => <Badge variant={row.status === "Aktif" ? "success" : "glass"}>{row.status}</Badge>,
    },
    { key: "joined", header: "Bergabung", align: "right" },
    {
      key: "actions",
      header: "",
      sortable: false,
      align: "right",
      render: (row) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" aria-label={`Aksi untuk ${row.name}`}>
              <span className="text-lg leading-none">⋯</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={() => toast({ title: "Edit", description: row.name })}>
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => toast({ title: "Lihat detail", description: row.email })}>
              Lihat detail
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => toast({ title: "Dihapus", description: row.name, variant: "danger" })}>
              Hapus
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-content">Data Pengguna</h1>
          <p className="text-sm text-content-muted">{filtered.length} akun terdaftar.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-content-muted" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama atau email…"
              className="w-64 pl-9"
            />
          </div>
          <Button>
            <Icon name="plus" className="h-4 w-4" /> Tambah
          </Button>
        </div>
      </div>

      <DataTable columns={columns} data={filtered} emptyMessage="Tidak ada pengguna yang cocok." />
    </div>
  );
}
