import * as React from "react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Toggle,
} from "@karina/react";

/** Halaman pengaturan: profil + preferensi tampilan. */
export function Settings() {
  const [emailNotif, setEmailNotif] = React.useState(true);
  const [compact, setCompact] = React.useState(false);
  const [lang, setLang] = React.useState("id");

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-content">Pengaturan</h1>
        <p className="text-sm text-content-muted">Kelola profil dan preferensi akun.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Profil</CardTitle>
            <CardDescription>Informasi yang tampil di akun kamu.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-alt text-base font-semibold text-accent-fg">
                A
              </span>
              <div>
                <p className="font-medium text-content">Ayu Lestari</p>
                <Badge variant="accent">Admin</Badge>
              </div>
            </div>
            <Separator />
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="s-name">Nama</Label>
              <Input id="s-name" defaultValue="Ayu Lestari" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="s-email">Email</Label>
              <Input id="s-email" type="email" defaultValue="ayu@karina.dev" />
            </div>
            <div>
              <Button size="sm">Simpan perubahan</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Preferensi</CardTitle>
            <CardDescription>Tampilan dan notifikasi.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-content">Notifikasi email</p>
                <p className="text-xs text-content-muted">Terima ringkasan aktivitas harian.</p>
              </div>
              <Toggle pressed={emailNotif} onPressedChange={setEmailNotif}>
                {emailNotif ? "Aktif" : "Mati"}
              </Toggle>
            </div>
            <Separator />
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-content">Mode kompak</p>
                <p className="text-xs text-content-muted">Kurangi jarak antar elemen.</p>
              </div>
              <Toggle pressed={compact} onPressedChange={setCompact}>
                {compact ? "Aktif" : "Mati"}
              </Toggle>
            </div>
            <Separator />
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="s-lang">Bahasa</Label>
              <Select value={lang} onValueChange={setLang}>
                <SelectTrigger id="s-lang" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="id">Bahasa Indonesia</SelectItem>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="ja">日本語</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
