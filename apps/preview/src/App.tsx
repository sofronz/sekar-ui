import * as React from "react";
import {
  cn,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
  ToastProvider,
  Toggle,
  TooltipProvider,
} from "@karina/react";
import { Icon } from "./components/Icon";
import { Overview } from "./views/Overview";
import { Data } from "./views/Data";
import { Settings } from "./views/Settings";

type Page = "overview" | "data" | "settings";

const NAV: { id: Page; label: string; icon: string }[] = [
  { id: "overview", label: "Overview", icon: "grid" },
  { id: "data", label: "Data Pengguna", icon: "table" },
  { id: "settings", label: "Pengaturan", icon: "gear" },
];

/** Root: provider global. */
export function App() {
  return (
    <TooltipProvider delayDuration={200}>
      <ToastProvider>
        <Shell />
      </ToastProvider>
    </TooltipProvider>
  );
}

/** Shell aplikasi bergaya window macOS. */
function Shell() {
  const [page, setPage] = React.useState<Page>("overview");
  const [dark, setDark] = React.useState(false);
  const [highContrast, setHighContrast] = React.useState(false);
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    const html = document.documentElement;
    html.setAttribute("data-theme", dark ? "dark" : "light");
    if (highContrast) html.setAttribute("data-contrast", "high");
    else html.removeAttribute("data-contrast");
    if (reduced) html.setAttribute("data-transparency", "reduced");
    else html.removeAttribute("data-transparency");
  }, [dark, highContrast, reduced]);

  return (
    <div className="min-h-screen p-0 md:p-5">
      <div className="mx-auto flex h-[100dvh] max-w-[1440px] flex-col overflow-hidden k-glass-strong md:h-[calc(100dvh-2.5rem)] md:rounded-2xl">
        <div className="flex min-h-0 flex-1">
          {/* Sidebar */}
          <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-surface-glass p-3 md:flex">
            <div className="flex items-center gap-1.5 px-2 py-2">
              <span className="h-3 w-3 rounded-full bg-red" />
              <span className="h-3 w-3 rounded-full bg-yellow" />
              <span className="h-3 w-3 rounded-full bg-green" />
            </div>
            <div className="flex items-center gap-2 px-2 pb-4 pt-1">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-accent to-accent-alt" />
              <div>
                <p className="text-sm font-semibold leading-none text-content">Karina</p>
                <p className="text-[11px] text-content-muted">Admin</p>
              </div>
            </div>
            <nav className="flex flex-col gap-1">
              {NAV.map((item) => {
                const active = page === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPage(item.id)}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      active
                        ? "bg-gradient-to-r from-accent to-accent-alt text-white shadow-e1"
                        : "text-content-muted hover:bg-surface-glass hover:text-content",
                    )}
                  >
                    <Icon name={item.icon} className={active ? "text-white" : "text-content-muted"} />
                    {item.label}
                  </button>
                );
              })}
            </nav>
            <div className="mt-auto flex items-center gap-2 rounded-xl border border-border bg-surface-glass p-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-alt text-xs font-semibold text-white">
                A
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-content">Ayu Lestari</p>
                <p className="truncate text-[11px] text-content-muted">ayu@karina.dev</p>
              </div>
            </div>
          </aside>

          {/* Main */}
          <div className="flex min-w-0 flex-1 flex-col">
            <header className="flex items-center gap-3 border-b border-border px-4 py-3 md:px-6">
              <div className="md:hidden">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      aria-label="Menu"
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-content"
                    >
                      <Icon name="grid" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start">
                    <DropdownMenuLabel>Navigasi</DropdownMenuLabel>
                    {NAV.map((item) => (
                      <DropdownMenuItem key={item.id} onSelect={() => setPage(item.id)}>
                        <Icon name={item.icon} className="h-4 w-4 text-content-muted" />
                        {item.label}
                      </DropdownMenuItem>
                    ))}
                    <DropdownMenuSeparator />
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="relative hidden max-w-xs flex-1 sm:block">
                <Icon
                  name="search"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-content-muted"
                />
                <Input placeholder="Cari…" className="h-9 pl-9" />
              </div>

              <div className="ml-auto flex items-center gap-2">
                <Toggle pressed={dark} onPressedChange={setDark} className="h-9">
                  {dark ? "Dark" : "Light"}
                </Toggle>
                <Toggle pressed={reduced} onPressedChange={setReduced} className="hidden h-9 lg:inline-flex">
                  Reduced
                </Toggle>
                <Toggle pressed={highContrast} onPressedChange={setHighContrast} className="hidden h-9 lg:inline-flex">
                  Kontras
                </Toggle>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-alt text-xs font-semibold text-white">
                  A
                </span>
              </div>
            </header>

            <main className="min-h-0 flex-1 overflow-y-auto p-4 md:p-6">
              {page === "overview" && <Overview />}
              {page === "data" && <Data />}
              {page === "settings" && <Settings />}
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}
