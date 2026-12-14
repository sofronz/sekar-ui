import * as React from "react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  InformationAlert,
  Input,
  Label,
  Progress,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  useToast,
} from "@sekar/react";
import {
  AlertTriangle,
  CreditCard,
  Download,
  Globe,
  Lock,
  Trash,
} from "@sekar/icons";
import { useLanguage, type Language } from "../i18n";

const TIMEZONES = ["Asia/Jakarta", "Asia/Makassar", "Asia/Jayapura", "Asia/Singapore"];
const CURRENCIES = ["IDR", "USD", "SGD"];

const INVOICES = [
  { id: "INV-2026-012", date: "2026-12-01", amount: "Rp 499.000", status: "paid" },
  { id: "INV-2026-011", date: "2026-11-01", amount: "Rp 499.000", status: "paid" },
  { id: "INV-2026-010", date: "2026-10-01", amount: "Rp 499.000", status: "paid" },
];

/** Satu baris switch preferensi notifikasi. */
function PreferenceRow({
  title,
  description,
  checked,
  onCheckedChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm font-semibold text-content">{title}</p>
        <p className="text-xs text-content-muted">{description}</p>
      </div>
      <Switch checked={checked} onCheckedChange={onCheckedChange} aria-label={title} />
    </div>
  );
}

/**
 * Halaman Settings.
 *
 * Berisi pengaturan profil, workspace, notifikasi, keamanan, dan billing
 * dalam tab terpisah. Semua aksi demo memakai toast.
 */
export function Settings() {
  const { lang, setLang, t } = useLanguage();
  const { toast } = useToast();

  const [name, setName] = React.useState("Ayu Lestari");
  const [email, setEmail] = React.useState("ayu@sekar.dev");
  const [phone, setPhone] = React.useState("+62 812-1000-2201");

  const [workspaceName, setWorkspaceName] = React.useState("Sekar Studio");
  const [workspaceSlug, setWorkspaceSlug] = React.useState("sekar-studio");
  const [timezone, setTimezone] = React.useState(TIMEZONES[0]!);
  const [currency, setCurrency] = React.useState(CURRENCIES[0]!);

  const [emailNotif, setEmailNotif] = React.useState(true);
  const [pushNotif, setPushNotif] = React.useState(false);
  const [productUpdates, setProductUpdates] = React.useState(true);
  const [digest, setDigest] = React.useState("weekly");

  const [currentPassword, setCurrentPassword] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [twoFactor, setTwoFactor] = React.useState(false);
  const [sessions, setSessions] = React.useState([
    { id: "s1", device: "MacBook Pro · Chrome", location: "Jakarta, ID", last: "Sekarang", current: true },
    { id: "s2", device: "iPhone 15 · Safari", location: "Bandung, ID", last: "2 jam lalu", current: false },
  ]);
  const [deleteOpen, setDeleteOpen] = React.useState(false);

  const saved = (title: string) => toast({ title, variant: "success" });

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-content">{t("settings.title")}</h1>
        <p className="text-sm text-content-muted">{t("settings.subtitle")}</p>
      </div>

      <Tabs defaultValue="profile">
        <TabsList className="max-w-full">
          <TabsTrigger value="profile">{t("settings.tabProfile")}</TabsTrigger>
          <TabsTrigger value="workspace">{t("settings.tabWorkspace")}</TabsTrigger>
          <TabsTrigger value="notifications">{t("settings.tabNotifications")}</TabsTrigger>
          <TabsTrigger value="security">{t("settings.tabSecurity")}</TabsTrigger>
          <TabsTrigger value="billing">{t("settings.tabBilling")}</TabsTrigger>
        </TabsList>

        {/* Profil */}
        <TabsContent value="profile">
          <div className="grid gap-4 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>{t("settings.profile")}</CardTitle>
                <CardDescription>{t("settings.profileDesc")}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center gap-3 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-md border-2 border-border-strong bg-accent-soft font-display text-2xl font-bold text-content shadow-pop-md">
                  {name.charAt(0)}
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-content">{name}</p>
                  <p className="text-xs text-content-muted">{email}</p>
                </div>
                <Badge variant="accent">{t("settings.roleAdmin")}</Badge>
                <Button variant="outline" size="sm" onClick={() => saved(t("settings.photoToast"))}>
                  {t("settings.changePhoto")}
                </Button>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>{t("settings.personalInfo")}</CardTitle>
                <CardDescription>{t("settings.personalInfoDesc")}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="settings-name">{t("settings.name")}</Label>
                    <Input id="settings-name" value={name} onChange={(event) => setName(event.target.value)} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="settings-email">Email</Label>
                    <Input
                      id="settings-email"
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="settings-phone">{t("settings.phone")}</Label>
                  <Input
                    id="settings-phone"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                  />
                </div>
                <div>
                  <Button size="sm" onClick={() => saved(t("settings.profileSaved"))}>
                    {t("settings.saveChanges")}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Workspace */}
        <TabsContent value="workspace">
          <Card>
            <CardHeader>
              <CardTitle>{t("settings.workspace")}</CardTitle>
              <CardDescription>{t("settings.workspaceDesc")}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="workspace-name">{t("settings.workspaceName")}</Label>
                  <Input
                    id="workspace-name"
                    value={workspaceName}
                    onChange={(event) => setWorkspaceName(event.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="workspace-slug">{t("settings.workspaceSlug")}</Label>
                  <Input
                    id="workspace-slug"
                    value={workspaceSlug}
                    onChange={(event) => setWorkspaceSlug(event.target.value)}
                  />
                </div>
              </div>

              <Separator />

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="workspace-language">{t("settings.language")}</Label>
                  <Select value={lang} onValueChange={(value) => setLang(value as Language)}>
                    <SelectTrigger id="workspace-language" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="id">{t("settings.langId")}</SelectItem>
                      <SelectItem value="en">{t("settings.langEn")}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="workspace-timezone">{t("settings.timezone")}</Label>
                  <Select value={timezone} onValueChange={setTimezone}>
                    <SelectTrigger id="workspace-timezone" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {TIMEZONES.map((value) => (
                        <SelectItem key={value} value={value}>
                          {value}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="workspace-currency">{t("settings.currency")}</Label>
                  <Select value={currency} onValueChange={setCurrency}>
                    <SelectTrigger id="workspace-currency" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {CURRENCIES.map((value) => (
                        <SelectItem key={value} value={value}>
                          {value}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Button size="sm" onClick={() => saved(t("settings.workspaceSaved"))}>
                  {t("settings.saveChanges")}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifikasi */}
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>{t("settings.notifications")}</CardTitle>
              <CardDescription>{t("settings.notificationsDesc")}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <PreferenceRow
                title={t("settings.emailNotif")}
                description={t("settings.emailNotifDesc")}
                checked={emailNotif}
                onCheckedChange={setEmailNotif}
              />
              <Separator />
              <PreferenceRow
                title={t("settings.pushNotif")}
                description={t("settings.pushNotifDesc")}
                checked={pushNotif}
                onCheckedChange={setPushNotif}
              />
              <Separator />
              <PreferenceRow
                title={t("settings.productUpdates")}
                description={t("settings.productUpdatesDesc")}
                checked={productUpdates}
                onCheckedChange={setProductUpdates}
              />

              <Separator />

              <div className="flex flex-col gap-1.5 sm:max-w-xs">
                <Label htmlFor="settings-digest">{t("settings.digest")}</Label>
                <Select value={digest} onValueChange={setDigest}>
                  <SelectTrigger id="settings-digest" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">{t("settings.digestDaily")}</SelectItem>
                    <SelectItem value="weekly">{t("settings.digestWeekly")}</SelectItem>
                    <SelectItem value="never">{t("settings.digestNever")}</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-content-muted">{t("settings.digestDesc")}</p>
              </div>

              <div>
                <Button size="sm" onClick={() => saved(t("settings.notificationsSaved"))}>
                  {t("settings.saveChanges")}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Keamanan */}
        <TabsContent value="security">
          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>{t("settings.changePassword")}</CardTitle>
                <CardDescription>{t("settings.changePasswordDesc")}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="settings-current-password">{t("settings.currentPassword")}</Label>
                  <Input
                    id="settings-current-password"
                    type="password"
                    value={currentPassword}
                    onChange={(event) => setCurrentPassword(event.target.value)}
                    placeholder="••••••••"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="settings-new-password">{t("settings.newPassword")}</Label>
                  <Input
                    id="settings-new-password"
                    type="password"
                    value={newPassword}
                    onChange={(event) => setNewPassword(event.target.value)}
                    placeholder="••••••••"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="settings-confirm-password">{t("settings.confirmPassword")}</Label>
                  <Input
                    id="settings-confirm-password"
                    type="password"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    placeholder="••••••••"
                  />
                </div>
                <div>
                  <Button
                    size="sm"
                    onClick={() => {
                      setCurrentPassword("");
                      setNewPassword("");
                      setConfirmPassword("");
                      saved(t("settings.passwordUpdated"));
                    }}
                  >
                    <Lock className="h-4 w-4" /> {t("settings.updatePassword")}
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>{t("settings.twoFactor")}</CardTitle>
                  <CardDescription>{t("settings.twoFactorDesc")}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-semibold text-content">
                      {twoFactor ? t("settings.twoFactorOn") : t("settings.twoFactorOff")}
                    </span>
                    <Switch checked={twoFactor} onCheckedChange={setTwoFactor} />
                  </div>
                  <InformationAlert tone="info" title={t("settings.twoFactorInfoTitle")}>
                    {t("settings.twoFactorInfoDesc")}
                  </InformationAlert>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>{t("settings.sessions")}</CardTitle>
                  <CardDescription>{t("settings.sessionsDesc")}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-3">
                  {sessions.map((session) => (
                    <div
                      key={session.id}
                      className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3 last:border-0 last:pb-0"
                    >
                      <div className="flex items-center gap-2">
                        <span className="flex h-8 w-8 items-center justify-center rounded-md border-2 border-border-strong bg-surface-alt text-content">
                          <Globe className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-content">{session.device}</p>
                          <p className="text-xs text-content-muted">
                            {session.location} · {session.last}
                          </p>
                        </div>
                      </div>
                      {session.current ? (
                        <Badge variant="success" size="sm">
                          {t("settings.sessionCurrent")}
                        </Badge>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSessions((prev) => prev.filter((item) => item.id !== session.id));
                            toast({ title: t("settings.sessionRevoked") });
                          }}
                        >
                          {t("settings.sessionRevoke")}
                        </Button>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>{t("settings.dangerZone")}</CardTitle>
                  <CardDescription>{t("settings.dangerDesc")}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="danger" size="sm" onClick={() => setDeleteOpen(true)}>
                    <Trash className="h-4 w-4" /> {t("settings.deleteAccount")}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Billing */}
        <TabsContent value="billing">
          <div className="grid gap-4 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>{t("settings.currentPlan")}</CardTitle>
                <CardDescription>{t("settings.currentPlanDesc")}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xl font-bold text-content">Pro</span>
                  <Badge variant="accent" size="sm">
                    {t("settings.planActive")}
                  </Badge>
                </div>
                <p className="k-metric text-content">Rp 499.000</p>
                <p className="text-xs text-content-muted">{t("settings.planRenews")}</p>
                <Button size="sm" onClick={() => saved(t("settings.planManageToast"))}>
                  <CreditCard className="h-4 w-4" /> {t("settings.managePlan")}
                </Button>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>{t("settings.usage")}</CardTitle>
                <CardDescription>{t("settings.usageDesc")}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-content-muted">{t("settings.usageUsers")}</span>
                    <span className="font-display font-semibold text-content">16 / 25</span>
                  </div>
                  <Progress value={64} showValue />
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-content-muted">{t("settings.usageStorage")}</span>
                    <span className="font-display font-semibold text-content">3.2 GB / 10 GB</span>
                  </div>
                  <Progress value={32} showValue />
                </div>
                <Separator />
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-md border-2 border-border-strong bg-surface-alt text-content">
                      <CreditCard className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-content">Visa •••• 4242</p>
                      <p className="text-xs text-content-muted">{t("settings.paymentMethodDesc")}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => saved(t("settings.paymentMethodToast"))}>
                    {t("settings.updatePayment")}
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-3">
              <CardHeader>
                <CardTitle>{t("settings.invoices")}</CardTitle>
                <CardDescription>{t("settings.invoicesDesc")}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="k-panel-inset overflow-x-auto rounded-md">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b-2 border-border text-[11px] uppercase tracking-wider text-content-muted">
                        <th className="px-4 py-3 text-left font-semibold">{t("settings.invoiceId")}</th>
                        <th className="px-4 py-3 text-left font-semibold">{t("settings.invoiceDate")}</th>
                        <th className="px-4 py-3 text-right font-semibold">{t("settings.invoiceAmount")}</th>
                        <th className="px-4 py-3 text-left font-semibold">{t("settings.invoiceStatus")}</th>
                        <th className="px-4 py-3 text-right font-semibold">{t("settings.invoiceAction")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {INVOICES.map((invoice) => (
                        <tr key={invoice.id} className="border-b border-border last:border-0">
                          <td className="px-4 py-3 font-display text-sm font-semibold text-content">
                            {invoice.id}
                          </td>
                          <td className="px-4 py-3 text-sm text-content-muted">{invoice.date}</td>
                          <td className="px-4 py-3 text-right font-display text-sm font-semibold text-content">
                            {invoice.amount}
                          </td>
                          <td className="px-4 py-3">
                            <Badge variant="success" size="sm">
                              {t("settings.invoicePaid")}
                            </Badge>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => toast({ title: t("settings.invoiceToast") })}
                            >
                              <Download className="h-4 w-4" /> {t("settings.download")}
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("settings.deleteTitle")}</DialogTitle>
            <DialogDescription>{t("settings.deleteDesc")}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>
              {t("settings.deleteCancel")}
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                setDeleteOpen(false);
                toast({ title: t("settings.deleteToast"), variant: "danger" });
              }}
            >
              <AlertTriangle className="h-4 w-4" /> {t("settings.deleteConfirm")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
