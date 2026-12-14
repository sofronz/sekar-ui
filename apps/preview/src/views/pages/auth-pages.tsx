import * as React from "react";
import {
  Button,
  Checkbox,
  Input,
  Label,
  Separator,
  cn,
  useToast,
} from "@sekar/react";
import { Eye, Layers, SekarLogo } from "@sekar/icons";
import { useLanguage } from "../../i18n";
import type { PagePreviewProps } from "./types";

/**
 * Kolom field dengan label + input dan slot aksi kanan (mis. toggle password).
 */
function Field({
  id,
  label,
  type = "text",
  placeholder,
  autoComplete,
  trailing,
}: {
  id: string;
  label: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  trailing?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <Input
          id={id}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={trailing ? "pr-11" : undefined}
        />
        {trailing ? (
          <div className="absolute inset-y-0 right-1 flex items-center">{trailing}</div>
        ) : null}
      </div>
    </div>
  );
}

/** Tombol ikon mata untuk menampilkan/menyembunyikan password (demo). */
function PasswordToggle({
  visible,
  onToggle,
  label,
}: {
  visible: boolean;
  onToggle: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      aria-pressed={visible}
      className={cn(
        "flex h-8 w-8 items-center justify-center rounded-md border-2 border-transparent text-content-muted transition-colors hover:bg-surface-alt hover:text-content focus-visible:outline-none",
        visible && "text-accent-strong",
      )}
    >
      <Eye className="h-4 w-4" />
    </button>
  );
}

/**
 * Layout dua panel untuk halaman auth: brand di kiri, form di kanan.
 *
 * Di layar kecil panel brand disembunyikan dan form memenuhi lebar.
 */
function AuthLayout({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const { t } = useLanguage();
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)]">
      <div className="k-panel hidden flex-col justify-between gap-8 p-8 lg:flex">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-md border-2 border-border-strong bg-accent text-[color:var(--k-color-accent-text)]">
            <SekarLogo className="h-5 w-5" />
          </span>
          <span className="font-display text-sm font-bold uppercase tracking-wider text-content">
            SEKAR
          </span>
        </div>

        <div className="flex flex-col gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-md border-2 border-border-strong bg-accent-soft text-content shadow-pop-sm">
            <Layers className="h-6 w-6" />
          </span>
          <h2 className="font-display text-2xl font-bold leading-tight text-content">
            {t("auth.brandTitle")}
          </h2>
          <p className="max-w-xs text-sm text-content-muted">{t("auth.brandDesc")}</p>
        </div>

        <p className="text-xs uppercase tracking-wider text-content-muted">
          {t("auth.demoHint")}
        </p>
      </div>

      <div className="k-panel flex flex-col gap-6 p-6 sm:p-8">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-xl font-bold text-content">{title}</h1>
          <p className="text-sm text-content-muted">{subtitle}</p>
        </div>

        {children}

        {footer ? (
          <>
            <Separator />
            <div className="text-center text-sm text-content-muted">{footer}</div>
          </>
        ) : null}
      </div>
    </div>
  );
}

/** Tautan teks untuk pindah antar halaman auth. */
function TextLink({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="font-display text-sm font-semibold text-accent-strong underline-offset-4 hover:underline focus-visible:outline-none"
    >
      {children}
    </button>
  );
}

/** Halaman demo Login. */
export function LoginPage({ onSelectExample }: PagePreviewProps) {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [visible, setVisible] = React.useState(false);
  const [remember, setRemember] = React.useState(true);

  return (
    <AuthLayout
      title={t("auth.loginTitle")}
      subtitle={t("auth.loginSubtitle")}
      footer={
        <>
          {t("auth.noAccount")} <TextLink onClick={() => onSelectExample("register")}>{t("auth.registerLink")}</TextLink>
        </>
      }
    >
      <form
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          toast({ title: t("auth.demoToast"), variant: "success" });
        }}
      >
        <Field
          id="login-email"
          label={t("auth.email")}
          type="email"
          placeholder={t("auth.emailPlaceholder")}
          autoComplete="email"
        />
        <Field
          id="login-password"
          label={t("auth.password")}
          type={visible ? "text" : "password"}
          placeholder={t("auth.passwordPlaceholder")}
          autoComplete="current-password"
          trailing={
            <PasswordToggle
              visible={visible}
              onToggle={() => setVisible((value) => !value)}
              label={t("auth.togglePassword")}
            />
          }
        />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="flex items-center gap-2 text-sm text-content-muted">
            <Checkbox checked={remember} onCheckedChange={setRemember} aria-label={t("auth.remember")} />
            {t("auth.remember")}
          </label>
          <button
            type="button"
            onClick={() => onSelectExample("forgot-password")}
            className="font-display text-sm font-semibold text-accent-strong underline-offset-4 hover:underline focus-visible:outline-none"
          >
            {t("auth.forgotLink")}
          </button>
        </div>

        <Button type="submit" className="w-full">
          {t("auth.loginSubmit")}
        </Button>
      </form>
    </AuthLayout>
  );
}

/** Halaman demo Register. */
export function RegisterPage({ onSelectExample }: PagePreviewProps) {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [visible, setVisible] = React.useState(false);
  const [agree, setAgree] = React.useState(false);

  return (
    <AuthLayout
      title={t("auth.registerTitle")}
      subtitle={t("auth.registerSubtitle")}
      footer={
        <>
          {t("auth.hasAccount")} <TextLink onClick={() => onSelectExample("login")}>{t("auth.loginLink")}</TextLink>
        </>
      }
    >
      <form
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          toast({ title: t("auth.demoToast"), variant: "success" });
        }}
      >
        <Field
          id="register-name"
          label={t("auth.fullName")}
          placeholder={t("auth.fullNamePlaceholder")}
          autoComplete="name"
        />
        <Field
          id="register-email"
          label={t("auth.email")}
          type="email"
          placeholder={t("auth.emailPlaceholder")}
          autoComplete="email"
        />
        <Field
          id="register-password"
          label={t("auth.password")}
          type={visible ? "text" : "password"}
          placeholder={t("auth.passwordPlaceholder")}
          autoComplete="new-password"
          trailing={
            <PasswordToggle
              visible={visible}
              onToggle={() => setVisible((value) => !value)}
              label={t("auth.togglePassword")}
            />
          }
        />
        <Field
          id="register-confirm"
          label={t("auth.confirmPassword")}
          type={visible ? "text" : "password"}
          placeholder={t("auth.passwordPlaceholder")}
          autoComplete="new-password"
        />

        <label className="flex items-start gap-2 text-sm text-content-muted">
          <Checkbox
            checked={agree}
            onCheckedChange={setAgree}
            aria-label={t("auth.terms")}
            className="mt-0.5"
          />
          <span>{t("auth.terms")}</span>
        </label>

        <Button type="submit" className="w-full" disabled={!agree}>
          {t("auth.registerSubmit")}
        </Button>
      </form>
    </AuthLayout>
  );
}

/** Halaman demo Forgot Password. */
export function ForgotPasswordPage({ onSelectExample }: PagePreviewProps) {
  const { t } = useLanguage();
  const { toast } = useToast();

  return (
    <AuthLayout
      title={t("auth.forgotTitle")}
      subtitle={t("auth.forgotSubtitle")}
      footer={<TextLink onClick={() => onSelectExample("login")}>{t("auth.backToLogin")}</TextLink>}
    >
      <form
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          toast({ title: t("auth.forgotSent"), variant: "success" });
        }}
      >
        <Field
          id="forgot-email"
          label={t("auth.email")}
          type="email"
          placeholder={t("auth.emailPlaceholder")}
          autoComplete="email"
        />
        <Button type="submit" className="w-full">
          {t("auth.forgotSubmit")}
        </Button>
      </form>
    </AuthLayout>
  );
}

/** Halaman demo Reset Password. */
export function ResetPasswordPage({ onSelectExample }: PagePreviewProps) {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [visible, setVisible] = React.useState(false);

  return (
    <AuthLayout
      title={t("auth.resetTitle")}
      subtitle={t("auth.resetSubtitle")}
      footer={<TextLink onClick={() => onSelectExample("login")}>{t("auth.backToLogin")}</TextLink>}
    >
      <form
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          toast({ title: t("auth.demoToast"), variant: "success" });
        }}
      >
        <Field
          id="reset-password"
          label={t("auth.newPassword")}
          type={visible ? "text" : "password"}
          placeholder={t("auth.passwordPlaceholder")}
          autoComplete="new-password"
          trailing={
            <PasswordToggle
              visible={visible}
              onToggle={() => setVisible((value) => !value)}
              label={t("auth.togglePassword")}
            />
          }
        />
        <Field
          id="reset-confirm"
          label={t("auth.confirmPassword")}
          type={visible ? "text" : "password"}
          placeholder={t("auth.passwordPlaceholder")}
          autoComplete="new-password"
        />
        <Button type="submit" className="w-full">
          {t("auth.resetSubmit")}
        </Button>
      </form>
    </AuthLayout>
  );
}

/** Halaman demo Verify Email. */
export function VerifyEmailPage({ onSelectExample }: PagePreviewProps) {
  const { t } = useLanguage();
  const { toast } = useToast();

  return (
    <AuthLayout
      title={t("auth.verifyTitle")}
      subtitle={t("auth.verifySubtitle")}
      footer={<TextLink onClick={() => onSelectExample("login")}>{t("auth.backToLogin")}</TextLink>}
    >
      <form
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          toast({ title: t("auth.demoToast"), variant: "success" });
        }}
      >
        <Field
          id="verify-code"
          label={t("auth.code")}
          placeholder="123456"
          autoComplete="one-time-code"
        />
        <Button type="submit" className="w-full">
          {t("auth.verifySubmit")}
        </Button>
        <Button
          type="button"
          variant="ghost"
          className="w-full"
          onClick={() => toast({ title: t("auth.codeResent") })}
        >
          {t("auth.resendCode")}
        </Button>
      </form>
    </AuthLayout>
  );
}
