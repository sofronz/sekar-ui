import * as React from "react";
import { HashRouter, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import {
  SekarLogo,
  LayoutDashboard,
  ArrowLeftRight,
  Users as UsersIcon,
  Package,
  BarChart3,
  Settings as SettingsIcon,
  Layers,
  Bell,
  Star,
  ChevronDown,
  ChevronRight,
  FileText,
  Mail,
} from "@sekar/icons";
import {
  Badge,
  ContentState,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  NavigationItem,
  SearchField,
  Switch,
  ToastProvider,
  TooltipProvider,
  cn,
  useToast,
} from "@sekar/react";
import { COMPONENT_DOCS } from "./views/components/registry";
import { PAGE_EXAMPLES } from "./views/pages/registry";
import { MAIL_TEMPLATES } from "./views/mail/registry";
import { Scene } from "./components/Scene";
import { LanguageProvider, useLanguage, type MessageKey } from "./i18n";

const Overview = React.lazy(() =>
  import("./views/Overview").then((module) => ({ default: module.Overview })),
);
const Transactions = React.lazy(() =>
  import("./views/Transactions").then((module) => ({ default: module.Transactions })),
);
const Users = React.lazy(() =>
  import("./views/Users").then((module) => ({ default: module.Users })),
);
const Products = React.lazy(() =>
  import("./views/Products").then((module) => ({ default: module.Products })),
);
const Analytics = React.lazy(() =>
  import("./views/Analytics").then((module) => ({ default: module.Analytics })),
);
const Settings = React.lazy(() =>
  import("./views/Settings").then((module) => ({ default: module.Settings })),
);
const IconsPage = React.lazy(() =>
  import("./views/IconsPage").then((module) => ({ default: module.IconsPage })),
);
const ComponentPage = React.lazy(() =>
  import("./views/ComponentPage").then((module) => ({ default: module.ComponentPage })),
);
const PageGallery = React.lazy(() =>
  import("./views/pages/PageGallery").then((module) => ({ default: module.PageGallery })),
);
const PagePreview = React.lazy(() =>
  import("./views/pages/PagePreview").then((module) => ({ default: module.PagePreview })),
);
const MailTemplates = React.lazy(() =>
  import("./views/MailTemplates").then((module) => ({ default: module.MailTemplates })),
);

const NOTIFICATIONS: {
  id: string;
  titleKey: MessageKey;
  descKey: MessageKey;
  minutes: number;
  path: string;
}[] = [
  { id: "notif-order", titleKey: "notifications.orderTitle", descKey: "notifications.orderDesc", minutes: 2, path: "/transactions" },
  { id: "notif-payment", titleKey: "notifications.paymentTitle", descKey: "notifications.paymentDesc", minutes: 5, path: "/transactions" },
  { id: "notif-user", titleKey: "notifications.userTitle", descKey: "notifications.userDesc", minutes: 12, path: "/users" },
  { id: "notif-stock", titleKey: "notifications.stockTitle", descKey: "notifications.stockDesc", minutes: 30, path: "/products" },
];

const NAV: {
  path: string;
  labelKey: MessageKey;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { path: "/", labelKey: "nav.dashboard", icon: LayoutDashboard },
  { path: "/transactions", labelKey: "nav.transactions", icon: ArrowLeftRight },
  { path: "/users", labelKey: "nav.users", icon: UsersIcon },
  { path: "/products", labelKey: "nav.products", icon: Package },
  { path: "/analytics", labelKey: "nav.analytics", icon: BarChart3 },
  { path: "/settings", labelKey: "nav.settings", icon: SettingsIcon },
  { path: "/icons", labelKey: "nav.icons", icon: Star },
];

/** Root: provider global. */
export function App() {
  return (
    <LanguageProvider>
      <TooltipProvider delayDuration={200}>
        <ToastProvider>
          <HashRouter>
            <Shell />
          </HashRouter>
        </ToastProvider>
      </TooltipProvider>
    </LanguageProvider>
  );
}

/** Tombol persegi untuk aksi ikon di topbar. */
const IconButton = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(function IconButton({ className, ...props }, ref) {
  return (
    <button
      ref={ref}
      type="button"
      className={cn(
        "relative flex h-8 w-8 items-center justify-center rounded-md border-2 border-transparent text-content-muted transition-[transform,box-shadow,background-color,border-color] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface-alt hover:text-content hover:shadow-pop-sm focus-visible:outline-none focus-visible:border-border-strong",
        className,
      )}
      {...props}
    />
  );
});

/** Menu akun yang dipakai bersama oleh topbar dan kartu profil sidebar. */
function ProfileMenu({
  children,
  align = "end",
  onNavigate,
}: {
  children: React.ReactNode;
  align?: "start" | "end";
  onNavigate: (path: string) => void;
}) {
  const { t } = useLanguage();
  const { toast } = useToast();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>{children}</DropdownMenuTrigger>
      <DropdownMenuContent align={align} className="w-64">
        <div className="flex flex-col gap-0.5 px-3 py-2">
          <p className="font-display text-sm font-bold text-content">Sofronius Ruddy</p>
          <p className="text-xs text-content-muted">sofronius@sekar.dev</p>
          <Badge variant="accent" size="sm" className="mt-1 self-start">
            {t("app.admin")}
          </Badge>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => onNavigate("/settings")}>
          {t("profile.myProfile")}
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => onNavigate("/settings")}>
          {t("profile.accountSettings")}
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => toast({ title: t("profile.helpToast") })}>
          {t("profile.helpCenter")}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => toast({ title: t("profile.signOutToast") })}>
          {t("profile.signOut")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Shell aplikasi: sidebar panel + topbar + konten di atas scene. */
function Shell() {
  const { lang, setLang, t, pick } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const pathname = location.pathname;
  const [componentsOpen, setComponentsOpen] = React.useState(pathname.startsWith("/components"));
  const [pagesOpen, setPagesOpen] = React.useState(pathname.startsWith("/pages"));
  const [mailOpen, setMailOpen] = React.useState(pathname.startsWith("/mail"));
  const componentId = pathname.startsWith("/components/")
    ? decodeURIComponent(pathname.slice("/components/".length))
    : "";
  const pageExampleId = pathname.startsWith("/pages/")
    ? decodeURIComponent(pathname.slice("/pages/".length))
    : "";
  const mailTemplateId = pathname.startsWith("/mail/")
    ? decodeURIComponent(pathname.slice("/mail/".length))
    : "";

  const isActive = (path: string) =>
    path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);
  const [readIds, setReadIds] = React.useState<Set<string>>(
    () => new Set(["notif-stock"]),
  );
  const unread = NOTIFICATIONS.filter((item) => !readIds.has(item.id)).length;

  const openNotification = (item: (typeof NOTIFICATIONS)[number]) => {
    setReadIds((prev) => new Set(prev).add(item.id));
    navigate(item.path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const markAllRead = () => {
    setReadIds(new Set(NOTIFICATIONS.map((item) => item.id)));
  };

  const goComponent = (id: string) => {
    navigate(`/components/${encodeURIComponent(id)}`);
  };

  const openComponents = () => {
    setComponentsOpen((open) => !open);
    if (!pathname.startsWith("/components")) {
      navigate("/components");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goPageExample = (id: string) => {
    navigate(`/pages/${id}`);
  };

  const openPages = () => {
    setPagesOpen((open) => !open);
    if (!pathname.startsWith("/pages")) {
      navigate("/pages");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goMailTemplate = (id: string) => {
    navigate(`/mail/${id}`);
  };

  const openMail = () => {
    setMailOpen((open) => !open);
    if (!pathname.startsWith("/mail")) {
      navigate("/mail");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen p-3 md:p-4">
      <Scene />

      <div className="relative z-10 mx-auto flex max-w-[1440px] gap-4">
        {/* Sidebar */}
        <aside className="k-panel sticky top-4 hidden h-[calc(100vh-2rem)] w-60 shrink-0 flex-col p-3 md:flex">
          <div className="flex shrink-0 items-center gap-2 px-1 py-1">
            <div className="flex h-8 w-8 items-center justify-center rounded-md border-2 border-border-strong bg-accent text-[color:var(--k-color-accent-text)]">
              <SekarLogo className="h-5 w-5" />
            </div>
            <span className="font-display text-sm font-bold uppercase tracking-wider text-content">
              SEKAR
            </span>
            <Badge variant="accent" size="sm" className="ml-auto">
              v1
            </Badge>
          </div>

          <nav className="mt-3 flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto pr-1">
            {NAV.map((item) => {
              const Icon = item.icon;
              return (
                <NavigationItem
                  key={item.path}
                  label={t(item.labelKey)}
                  active={isActive(item.path)}
                  onClick={() => navigate(item.path)}
                  icon={<Icon className="h-4 w-4" />}
                />
              );
            })}

            {/* Menu Components dengan dropdown */}
            <button
              type="button"
              onClick={openComponents}
              aria-expanded={componentsOpen}
              className={cn(
                "flex h-10 w-full shrink-0 items-center gap-3 rounded-md border-2 px-3 font-display text-sm font-semibold transition-[background-color,border-color,color] duration-150 focus-visible:outline-none",
                pathname.startsWith("/components")
                  ? "border-border-strong bg-accent text-[color:var(--k-color-accent-text)] shadow-pop-sm"
                  : "border-transparent text-content-muted hover:bg-surface-alt hover:text-content",
              )}
            >
              <Layers className="h-4 w-4 shrink-0" />
              <span className="truncate">{t("app.components")}</span>
              <span className="ml-auto shrink-0">
                {componentsOpen ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </span>
            </button>

            {componentsOpen ? (
              <div className="flex flex-col gap-1 pl-3">
                {COMPONENT_DOCS.map((doc) => {
                  const active = componentId === doc.id;
                  return (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => goComponent(doc.id)}
                      className={cn(
                        "flex h-9 w-full shrink-0 items-center rounded-md border-2 px-3 text-left font-display text-sm font-semibold transition-colors focus-visible:outline-none",
                        active
                          ? "border-border-strong bg-accent-soft text-content shadow-pop-sm"
                          : "border-transparent text-content-muted hover:border-border-strong hover:bg-surface-alt hover:text-content",
                      )}
                    >
                      {doc.name}
                    </button>
                  );
                })}
              </div>
            ) : null}

            {/* Menu Pages dengan dropdown */}
            <button
              type="button"
              onClick={openPages}
              aria-expanded={pagesOpen}
              className={cn(
                "flex h-10 w-full shrink-0 items-center gap-3 rounded-md border-2 px-3 font-display text-sm font-semibold transition-[background-color,border-color,color] duration-150 focus-visible:outline-none",
                pathname.startsWith("/pages")
                  ? "border-border-strong bg-accent text-[color:var(--k-color-accent-text)] shadow-pop-sm"
                  : "border-transparent text-content-muted hover:bg-surface-alt hover:text-content",
              )}
            >
              <FileText className="h-4 w-4 shrink-0" />
              <span className="truncate">{t("nav.pages")}</span>
              <span className="ml-auto shrink-0">
                {pagesOpen ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </span>
            </button>

            {pagesOpen ? (
              <div className="flex flex-col gap-1 pl-3">
                {PAGE_EXAMPLES.map((example) => {
                  const active = pageExampleId === example.id;
                  return (
                    <button
                      key={example.id}
                      type="button"
                      onClick={() => goPageExample(example.id)}
                      className={cn(
                        "flex h-9 w-full shrink-0 items-center rounded-md border-2 px-3 text-left font-display text-sm font-semibold transition-colors focus-visible:outline-none",
                        active
                          ? "border-border-strong bg-accent-soft text-content shadow-pop-sm"
                          : "border-transparent text-content-muted hover:border-border-strong hover:bg-surface-alt hover:text-content",
                      )}
                    >
                      {pick(example.name)}
                    </button>
                  );
                })}
              </div>
            ) : null}

            {/* Menu Mail Template dengan dropdown */}
            <button
              type="button"
              onClick={openMail}
              aria-expanded={mailOpen}
              className={cn(
                "flex h-10 w-full shrink-0 items-center gap-3 rounded-md border-2 px-3 font-display text-sm font-semibold transition-[background-color,border-color,color] duration-150 focus-visible:outline-none",
                pathname.startsWith("/mail")
                  ? "border-border-strong bg-accent text-[color:var(--k-color-accent-text)] shadow-pop-sm"
                  : "border-transparent text-content-muted hover:bg-surface-alt hover:text-content",
              )}
            >
              <Mail className="h-4 w-4 shrink-0" />
              <span className="truncate">{t("nav.mailTemplates")}</span>
              <span className="ml-auto shrink-0">
                {mailOpen ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </span>
            </button>

            {mailOpen ? (
              <div className="flex flex-col gap-1 pl-3">
                {MAIL_TEMPLATES.map((template) => {
                  const active = mailTemplateId === template.id;
                  return (
                    <button
                      key={template.id}
                      type="button"
                      onClick={() => goMailTemplate(template.id)}
                      className={cn(
                        "flex h-9 w-full shrink-0 items-center rounded-md border-2 px-3 text-left font-display text-sm font-semibold transition-colors focus-visible:outline-none",
                        active
                          ? "border-border-strong bg-accent-soft text-content shadow-pop-sm"
                          : "border-transparent text-content-muted hover:border-border-strong hover:bg-surface-alt hover:text-content",
                      )}
                    >
                      {pick(template.name)}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </nav>

          <ProfileMenu onNavigate={navigate}>
            <button
              type="button"
              aria-label={t("profile.menu")}
              aria-haspopup="menu"
              className="mt-auto flex w-full shrink-0 items-center gap-2 rounded-md border-2 border-border bg-surface-alt p-2 text-left transition-[border-color,background-color] hover:border-border-strong focus-visible:border-border-strong focus-visible:outline-none"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border-2 border-border-strong bg-accent-soft font-display text-sm font-bold text-content">
                S
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-[11px] font-bold text-content">
                  Sofronius Ruddy
                </p>
                <p className="truncate text-[10px] uppercase tracking-wider text-content-muted">
                  {t("app.admin")}
                </p>
              </div>
              <ChevronDown className="h-4 w-4 shrink-0 text-content-muted" />
            </button>
          </ProfileMenu>
        </aside>

        {/* Main */}
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          {/* Topbar */}
          <div className="flex items-center gap-3">
            <div className="md:hidden">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    aria-label={t("app.menu")}
                    className="k-panel flex h-10 w-10 items-center justify-center text-content"
                  >
                    <LayoutDashboard className="h-5 w-5" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  <DropdownMenuLabel>{t("app.navigation")}</DropdownMenuLabel>
                  {NAV.map((item) => (
                    <DropdownMenuItem
                      key={item.path}
                      onSelect={() => navigate(item.path)}
                    >
                      {t(item.labelKey)}
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuSeparator />
                  <DropdownMenuLabel>{t("app.components")}</DropdownMenuLabel>
                  {COMPONENT_DOCS.map((doc) => (
                    <DropdownMenuItem key={doc.id} onSelect={() => goComponent(doc.id)}>
                      {doc.name}
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuSeparator />
                  <DropdownMenuLabel>{t("nav.pages")}</DropdownMenuLabel>
                  {PAGE_EXAMPLES.map((example) => (
                    <DropdownMenuItem
                      key={example.id}
                      onSelect={() => goPageExample(example.id)}
                    >
                      {pick(example.name)}
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuSeparator />
                  <DropdownMenuLabel>{t("nav.mailTemplates")}</DropdownMenuLabel>
                  {MAIL_TEMPLATES.map((template) => (
                    <DropdownMenuItem
                      key={template.id}
                      onSelect={() => goMailTemplate(template.id)}
                    >
                      {pick(template.name)}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <SearchField
              placeholder={t("app.searchPlaceholder")}
              shortcut="⌘K"
              containerClassName="max-w-md flex-1"
              aria-label={t("app.globalSearch")}
            />

            <div
              className="k-panel ml-auto flex items-center gap-2 px-2 py-1"
              role="group"
              aria-label={t("app.switchLanguage")}
            >
              <span
                className={cn(
                  "font-display text-xs font-bold uppercase",
                  lang === "id" ? "text-content" : "text-content-muted",
                )}
              >
                ID
              </span>
              <Switch
                checked={lang === "en"}
                onCheckedChange={(checked) => setLang(checked ? "en" : "id")}
                aria-label={t("app.switchLanguage")}
              />
              <span
                className={cn(
                  "font-display text-xs font-bold uppercase",
                  lang === "en" ? "text-content" : "text-content-muted",
                )}
              >
                EN
              </span>
            </div>

            <div className="k-panel flex items-center gap-1 p-1">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <IconButton
                    aria-label={t("app.notifications")}
                    aria-haspopup="menu"
                  >
                    <Bell className="h-4 w-4" />
                    {unread > 0 ? (
                      <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full border-2 border-surface bg-danger px-1 font-display text-[9px] font-bold leading-none text-white shadow-pop-sm">
                        {unread}
                      </span>
                    ) : null}
                  </IconButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80 p-0">
                  <div className="flex items-center justify-between border-b-2 border-border px-3 py-2">
                    <span className="font-display text-sm font-bold text-content">
                      {t("notifications.title")}
                    </span>
                    <span className="text-xs text-content-muted">
                      {t("notifications.unread", { count: unread })}
                    </span>
                  </div>

                  {NOTIFICATIONS.map((item) => {
                    const isUnread = !readIds.has(item.id);
                    return (
                      <DropdownMenuItem
                        key={item.id}
                        onSelect={() => openNotification(item)}
                        className="items-start gap-2.5 px-3 py-2.5"
                      >
                        <span
                          className={cn(
                            "mt-1.5 h-2 w-2 shrink-0 rounded-full",
                            isUnread ? "bg-accent" : "bg-border",
                          )}
                        />
                        <div className="flex min-w-0 flex-col gap-0.5">
                          <p className="font-display text-sm font-semibold text-content">
                            {t(item.titleKey)}
                          </p>
                          <p className="text-xs text-content-muted">{t(item.descKey)}</p>
                          <span className="text-[10px] uppercase tracking-wider text-content-muted">
                            {t("common.minutesAgo", { count: item.minutes })}
                          </span>
                        </div>
                      </DropdownMenuItem>
                    );
                  })}

                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onSelect={(event) => {
                      event.preventDefault();
                      markAllRead();
                    }}
                    className="justify-center text-xs font-semibold text-accent-strong"
                  >
                    {t("notifications.markAll")}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <ProfileMenu onNavigate={navigate}>
                <button
                  type="button"
                  aria-label={t("profile.menu")}
                  aria-haspopup="menu"
                  className="flex h-8 w-8 items-center justify-center rounded-md border-2 border-border-strong bg-accent-soft font-display text-[11px] font-bold text-content transition-colors hover:bg-surface-alt focus-visible:outline-none"
                >
                  S
                </button>
              </ProfileMenu>
            </div>
          </div>

          {/* Content */}
          <main className="flex flex-col gap-4 pb-10">
            <React.Suspense
              fallback={<ContentState state="loading" title={t("app.loadingPage")} />}
            >
              <Routes>
                <Route path="/" element={<Overview />} />
                <Route path="/transactions" element={<Transactions />} />
                <Route path="/transactions/:id" element={<Transactions />} />
                <Route path="/users" element={<Users />} />
                <Route path="/users/:id" element={<Users />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/:id" element={<Products />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/icons" element={<IconsPage />} />
                <Route path="/components" element={<ComponentPage />} />
                <Route path="/components/:componentId" element={<ComponentPage />} />
                <Route path="/pages" element={<PageGallery />} />
                <Route path="/pages/:pageId" element={<PagePreview />} />
                <Route path="/mail" element={<MailTemplates />} />
                <Route path="/mail/:templateId" element={<MailTemplates />} />
                <Route
                  path="*"
                  element={
                    <ContentState
                      state="empty"
                      title={t("app.notFoundTitle")}
                      description={t("app.notFoundDesc")}
                    />
                  }
                />
              </Routes>
            </React.Suspense>
          </main>
        </div>
      </div>
    </div>
  );
}
