import * as React from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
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
  Input,
  Label,
  MetricCard,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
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
  Copy,
  Edit,
  Mail,
  MoreHorizontal,
  Refresh,
  Trash,
  Users as UsersIcon,
  XCircle,
} from "@sekar/icons";
import {
  managedUsers,
  type ManagedUser,
  type UserRole,
  type UserStatus,
} from "../data/users";
import { useLanguage, type Language, type MessageKey } from "../i18n";
import { decodeParam } from "../lib/route";

const ROLE_ORDER: UserRole[] = ["owner", "admin", "editor", "viewer"];
const STATUS_ORDER: UserStatus[] = ["active", "invited", "suspended"];
const TEAMS = ["Operations", "Finance", "Support", "Growth", "Engineering"];

const ROLE_VARIANT: Record<UserRole, BadgeProps["variant"]> = {
  owner: "accent",
  admin: "info",
  editor: "warning",
  viewer: "neutral",
};

const STATUS_VARIANT: Record<UserStatus, BadgeProps["variant"]> = {
  active: "success",
  invited: "pending",
  suspended: "error",
};

const ROLE_PERMISSION: Record<UserRole, MessageKey> = {
  owner: "users.perm.owner",
  admin: "users.perm.admin",
  editor: "users.perm.editor",
  viewer: "users.perm.viewer",
};

/** Format tanggal ISO sesuai bahasa aktif. */
function formatDate(iso: string | undefined, lang: Language): string {
  if (!iso) return "—";
  return new Intl.DateTimeFormat(lang === "en" ? "en-US" : "id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(iso));
}

/** Badge role pengguna. */
function RoleBadge({ role }: { role: UserRole }) {
  const { t } = useLanguage();
  return (
    <Badge variant={ROLE_VARIANT[role]} size="sm">
      {t(`users.role.${role}` as MessageKey)}
    </Badge>
  );
}

/** Badge status akun pengguna. */
function StatusBadge({ status }: { status: UserStatus }) {
  const { t } = useLanguage();
  return (
    <Badge variant={STATUS_VARIANT[status]} size="sm">
      {t(`users.status.${status}` as MessageKey)}
    </Badge>
  );
}

/** Nilai awal form invite / edit. */
interface UserFormValues {
  name: string;
  email: string;
  role: UserRole;
  team: string;
}

/**
 * Dialog untuk mengundang pengguna baru atau mengedit pengguna.
 *
 * Form demo: submit hanya memperbarui state lokal + toast (tanpa API).
 */
function UserDialog({
  open,
  mode,
  initial,
  onOpenChange,
  onSubmit,
}: {
  open: boolean;
  mode: "invite" | "edit";
  initial?: ManagedUser;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: UserFormValues) => void;
}) {
  const { t } = useLanguage();
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [role, setRole] = React.useState<UserRole>("viewer");
  const [team, setTeam] = React.useState(TEAMS[0]!);

  React.useEffect(() => {
    if (!open) return;
    setName(initial?.name ?? "");
    setEmail(initial?.email ?? "");
    setRole(initial?.role ?? "viewer");
    setTeam(initial?.team ?? TEAMS[0]!);
  }, [open, initial]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{mode === "invite" ? t("users.inviteTitle") : t("users.editTitle")}</DialogTitle>
          <DialogDescription>
            {mode === "invite" ? t("users.inviteSubtitle") : t("users.editSubtitle")}
          </DialogDescription>
        </DialogHeader>

        <form
          className="flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit({ name, email, role, team });
          }}
        >
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="user-form-name">{t("users.formName")}</Label>
            <Input
              id="user-form-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={t("users.formNamePlaceholder")}
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="user-form-email">{t("users.formEmail")}</Label>
            <Input
              id="user-form-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={t("users.formEmailPlaceholder")}
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="user-form-role">{t("users.formRole")}</Label>
              <Select value={role} onValueChange={(value) => setRole(value as UserRole)}>
                <SelectTrigger id="user-form-role" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ROLE_ORDER.map((value) => (
                    <SelectItem key={value} value={value}>
                      {t(`users.role.${value}` as MessageKey)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="user-form-team">{t("users.formTeam")}</Label>
              <Select value={team} onValueChange={setTeam}>
                <SelectTrigger id="user-form-team" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TEAMS.map((value) => (
                    <SelectItem key={value} value={value}>
                      {value}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              {t("users.formCancel")}
            </Button>
            <Button type="submit">
              {mode === "invite" ? t("users.formInvite") : t("users.formSave")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Halaman management pengguna.
 *
 * Berisi ringkasan akun, tabel pengguna dengan filter role/status, aksi
 * invite/edit, suspend/activate, reset password, dan detail pengguna.
 */
export function Users() {
  const { id: rawId } = useParams<{ id?: string }>();
  const id = decodeParam(rawId);
  const navigate = useNavigate();
  const { lang, t } = useLanguage();
  const { toast } = useToast();
  const [rows, setRows] = React.useState<ManagedUser[]>(managedUsers);
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);
  const [inviteOpen, setInviteOpen] = React.useState(false);
  const [editingId, setEditingId] = React.useState<string | null>(null);

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  const active = id ? rows.find((row) => row.id === id) : undefined;
  const detailPath = (rowId: string) => `/users/${rowId}`;
  const editing = editingId ? rows.find((row) => row.id === editingId) : undefined;

  const stats = React.useMemo(() => {
    const activeCount = rows.filter((row) => row.status === "active").length;
    const invited = rows.filter((row) => row.status === "invited").length;
    const suspended = rows.filter((row) => row.status === "suspended").length;
    return { active: activeCount, invited, suspended };
  }, [rows]);

  const setStatus = (id: string, status: UserStatus) => {
    setRows((prev) => prev.map((row) => (row.id === id ? { ...row, status } : row)));
  };

  const handleSuspend = (row: ManagedUser) => {
    const next: UserStatus = row.status === "suspended" ? "active" : "suspended";
    setStatus(row.id, next);
    toast({
      title: next === "suspended" ? t("users.suspendToast") : t("users.activateToast"),
      description: row.name,
      variant: next === "suspended" ? "danger" : "success",
    });
  };

  const handleResetPassword = (row: ManagedUser) => {
    toast({ title: t("users.resetToast"), description: row.email, variant: "success" });
  };

  const handleResendInvite = (row: ManagedUser) => {
    toast({ title: t("users.resendToast"), description: row.email, variant: "success" });
  };

  const handleCopyEmail = (row: ManagedUser) => {
    void navigator.clipboard?.writeText(row.email).catch(() => undefined);
    toast({ title: t("users.emailCopied"), description: row.email });
  };

  const handleDelete = (row: ManagedUser) => {
    setRows((prev) => prev.filter((item) => item.id !== row.id));
    if (id === row.id) navigate("/users");
    toast({ title: t("users.deletedToast"), description: row.name, variant: "danger" });
  };

  const bulkSetStatus = (status: UserStatus) => {
    const ids = new Set(selectedIds);
    setRows((prev) => prev.map((row) => (ids.has(row.id) ? { ...row, status } : row)));
    toast({
      title:
        status === "suspended"
          ? t("users.bulkSuspendToast", { count: selectedIds.length })
          : t("users.bulkActivateToast", { count: selectedIds.length }),
      variant: status === "suspended" ? "danger" : "success",
    });
  };

  const handleInvite = (values: UserFormValues) => {
    const next: ManagedUser = {
      id: `USR-${2000 + rows.length}`,
      name: values.name,
      email: values.email,
      phone: "—",
      role: values.role,
      status: "invited",
      team: values.team,
      joined: new Date().toISOString(),
    };
    setRows((prev) => [next, ...prev]);
    setInviteOpen(false);
    toast({ title: t("users.inviteToast"), description: values.email, variant: "success" });
  };

  const handleEdit = (values: UserFormValues) => {
    if (!editingId) return;
    setRows((prev) =>
      prev.map((row) =>
        row.id === editingId
          ? { ...row, name: values.name, email: values.email, role: values.role, team: values.team }
          : row,
      ),
    );
    setEditingId(null);
    toast({ title: t("users.editToast"), description: values.name, variant: "success" });
  };

  const columns: DataTableColumn<ManagedUser>[] = [
    {
      key: "name",
      header: t("users.colUser"),
      accessor: (row) => row.name,
      render: (row) => (
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border-2 border-border-strong bg-accent-soft font-display text-xs font-bold text-content">
            {row.name.charAt(0)}
          </span>
          <div className="flex min-w-0 flex-col">
            <span className="font-semibold text-content">{row.name}</span>
            <span className="truncate text-xs font-normal text-content-muted">{row.email}</span>
          </div>
        </div>
      ),
    },
    {
      key: "role",
      header: t("users.colRole"),
      accessor: (row) => row.role,
      render: (row) => <RoleBadge role={row.role} />,
    },
    { key: "team", header: t("users.colTeam"), accessor: (row) => row.team },
    {
      key: "status",
      header: t("users.colStatus"),
      sortable: false,
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "lastActive",
      header: t("users.colLastActive"),
      accessor: (row) => (row.lastActive ? new Date(row.lastActive).getTime() : 0),
      render: (row) => (
        <span className="text-xs text-content-muted">
          {row.lastActive ? formatDate(row.lastActive, lang) : t("users.notYet")}
        </span>
      ),
    },
    {
      key: "joined",
      header: t("users.colJoined"),
      accessor: (row) => new Date(row.joined).getTime(),
      render: (row) => (
        <span className="text-xs text-content-muted">{formatDate(row.joined, lang)}</span>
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
                aria-label={t("users.actionsFor", { name: row.name })}
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onSelect={() => navigate(detailPath(row.id))}>
                <UsersIcon className="h-4 w-4" /> {t("users.viewDetail")}
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setEditingId(row.id)}>
                <Edit className="h-4 w-4" /> {t("users.edit")}
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => handleCopyEmail(row)}>
                <Copy className="h-4 w-4" /> {t("users.copyEmail")}
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => handleResetPassword(row)}>
                <Refresh className="h-4 w-4" /> {t("users.resetPassword")}
              </DropdownMenuItem>
              {row.status === "invited" ? (
                <DropdownMenuItem onSelect={() => handleResendInvite(row)}>
                  <Mail className="h-4 w-4" /> {t("users.resendInvite")}
                </DropdownMenuItem>
              ) : null}
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={() => handleSuspend(row)}>
                {row.status === "suspended" ? (
                  <CheckCircle className="h-4 w-4" />
                ) : (
                  <XCircle className="h-4 w-4" />
                )}
                {row.status === "suspended" ? t("users.activate") : t("users.suspend")}
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => handleDelete(row)}>
                <Trash className="h-4 w-4" /> {t("users.delete")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ),
    },
  ];

  const filters: DataTableFilter<ManagedUser>[] = [
    {
      key: "role",
      label: t("users.colRole"),
      options: ROLE_ORDER.map((role) => t(`users.role.${role}` as MessageKey)),
      match: (row, value) => t(`users.role.${row.role}` as MessageKey) === value,
    },
    {
      key: "status",
      label: t("users.colStatus"),
      options: STATUS_ORDER.map((status) => t(`users.status.${status}` as MessageKey)),
      match: (row, value) => t(`users.status.${row.status}` as MessageKey) === value,
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      {active ? (
        <UserDetail
          user={active}
          onBack={() => navigate("/users")}
          onEdit={() => setEditingId(active.id)}
          onResetPassword={() => handleResetPassword(active)}
          onResendInvite={() => handleResendInvite(active)}
          onToggleSuspend={() => handleSuspend(active)}
          onDelete={() => handleDelete(active)}
        />
      ) : (
        <>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-content">{t("users.title")}</h1>
              <p className="text-sm text-content-muted">
                {t("users.subtitle", { count: rows.length })}
              </p>
            </div>
            <Button onClick={() => setInviteOpen(true)}>
              <Mail className="h-4 w-4" /> {t("users.invite")}
            </Button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard
              label={t("users.metricTotal")}
              value={String(rows.length)}
              icon={<UsersIcon className="h-4 w-4" />}
            />
            <MetricCard
              label={t("users.metricActive")}
              value={String(stats.active)}
              icon={<CheckCircle className="h-4 w-4" />}
            />
            <MetricCard
              label={t("users.metricInvited")}
              value={String(stats.invited)}
              icon={<Mail className="h-4 w-4" />}
            />
            <MetricCard
              label={t("users.metricSuspended")}
              value={String(stats.suspended)}
              icon={<AlertCircle className="h-4 w-4" />}
            />
          </div>

          <DataTable
            columns={columns}
            data={rows}
            rowKey={(row) => row.id}
            searchable
            searchPlaceholder={t("users.searchPlaceholder")}
            filters={filters}
            selectable
            onSelectionChange={(selected) => setSelectedIds(selected.map((row) => row.id))}
            onRowClick={(row) => navigate(detailPath(row.id))}
            pageSize={10}
            pageSizeOptions={[10, 25, 50]}
            defaultSort={{ key: "lastActive", dir: "desc" }}
            emptyMessage={t("users.empty")}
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
                    {t("users.bulkActivate", { count: selectedIds.length })}
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => bulkSetStatus("suspended")}>
                    <XCircle className="h-4 w-4" />
                    {t("users.bulkSuspend", { count: selectedIds.length })}
                  </Button>
                </div>
              ) : null
            }
          />
        </>
      )}

      <UserDialog
        open={inviteOpen}
        mode="invite"
        onOpenChange={setInviteOpen}
        onSubmit={handleInvite}
      />
      <UserDialog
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

/** Detail satu pengguna. */
function UserDetail({
  user,
  onBack,
  onEdit,
  onResetPassword,
  onResendInvite,
  onToggleSuspend,
  onDelete,
}: {
  user: ManagedUser;
  onBack: () => void;
  onEdit: () => void;
  onResetPassword: () => void;
  onResendInvite: () => void;
  onToggleSuspend: () => void;
  onDelete: () => void;
}) {
  const { lang, t } = useLanguage();

  const events: { key: MessageKey; time: string; tone: TimelineTone }[] = [
    { key: "users.event.joined", time: user.joined, tone: "default" },
    ...(user.status === "invited"
      ? ([{ key: "users.event.invited", time: user.joined, tone: "warning" }] as const)
      : []),
    ...(user.lastActive
      ? ([{ key: "users.event.active", time: user.lastActive, tone: "success" }] as const)
      : []),
    ...(user.status === "suspended"
      ? ([
          {
            key: "users.event.suspended",
            time: user.lastActive ?? user.joined,
            tone: "danger",
          },
        ] as const)
      : []),
  ];

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 pb-2 pt-1 sm:pt-2">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex min-w-0 flex-col gap-2">
          <Button variant="ghost" size="sm" className="self-start" onClick={onBack}>
            <ChevronLeft className="h-4 w-4" /> {t("users.back")}
          </Button>
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border-2 border-border-strong bg-accent-soft font-display text-lg font-bold text-content shadow-pop-sm">
              {user.name.charAt(0)}
            </span>
            <div className="flex min-w-0 flex-col">
              <h1 className="truncate font-display text-2xl font-bold tracking-tight text-content">
                {user.name}
              </h1>
              <p className="truncate text-sm text-content-muted">{user.email}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <RoleBadge role={user.role} />
            <StatusBadge status={user.status} />
            <Badge variant="neutral" size="sm">
              {user.team}
            </Badge>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 lg:justify-end">
          <Button variant="outline" size="sm" onClick={onEdit}>
            <Edit className="h-4 w-4" /> {t("users.edit")}
          </Button>
          <Button variant="outline" size="sm" onClick={onResetPassword}>
            <Refresh className="h-4 w-4" /> {t("users.resetPassword")}
          </Button>
          {user.status === "invited" ? (
            <Button variant="outline" size="sm" onClick={onResendInvite}>
              <Mail className="h-4 w-4" /> {t("users.resendInvite")}
            </Button>
          ) : null}
          <Button
            variant={user.status === "suspended" ? "primary" : "danger"}
            size="sm"
            onClick={onToggleSuspend}
          >
            {user.status === "suspended" ? (
              <CheckCircle className="h-4 w-4" />
            ) : (
              <XCircle className="h-4 w-4" />
            )}
            {user.status === "suspended" ? t("users.activate") : t("users.suspend")}
          </Button>
          <Button variant="ghost" size="sm" onClick={onDelete}>
            <Trash className="h-4 w-4" /> {t("users.delete")}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">{t("users.tabOverview")}</TabsTrigger>
          <TabsTrigger value="access">{t("users.tabAccess")}</TabsTrigger>
          <TabsTrigger value="activity">{t("users.tabActivity")}</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>{t("users.profile")}</CardTitle>
              </CardHeader>
              <CardContent>
                <DescriptionList>
                  <DescriptionItem label={t("users.name")}>{user.name}</DescriptionItem>
                  <DescriptionItem label={t("users.email")}>{user.email}</DescriptionItem>
                  <DescriptionItem label={t("users.phone")}>{user.phone}</DescriptionItem>
                  <DescriptionItem label={t("users.team")}>{user.team}</DescriptionItem>
                </DescriptionList>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t("users.account")}</CardTitle>
              </CardHeader>
              <CardContent>
                <DescriptionList>
                  <DescriptionItem label={t("users.role")}>
                    <RoleBadge role={user.role} />
                  </DescriptionItem>
                  <DescriptionItem label={t("users.status")}>
                    <StatusBadge status={user.status} />
                  </DescriptionItem>
                  <DescriptionItem label={t("users.joined")}>
                    {formatDate(user.joined, lang)}
                  </DescriptionItem>
                  <DescriptionItem label={t("users.lastActive")}>
                    {user.lastActive ? formatDate(user.lastActive, lang) : t("users.notYet")}
                  </DescriptionItem>
                </DescriptionList>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="access">
          <Card>
            <CardHeader>
              <CardTitle>{t("users.access")}</CardTitle>
            </CardHeader>
            <CardContent>
              <DescriptionList>
                <DescriptionItem label={t("users.role")}>
                  <RoleBadge role={user.role} />
                </DescriptionItem>
                <DescriptionItem label={t("users.team")}>{user.team}</DescriptionItem>
                <DescriptionItem label={t("users.permissions")}>
                  {t(ROLE_PERMISSION[user.role])}
                </DescriptionItem>
              </DescriptionList>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity">
          <Card>
            <CardHeader>
              <CardTitle>{t("users.activity")}</CardTitle>
            </CardHeader>
            <CardContent>
              <Timeline>
                {events.map((event) => (
                  <TimelineItem
                    key={`${event.key}-${event.time}`}
                    tone={event.tone}
                    title={t(event.key)}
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
