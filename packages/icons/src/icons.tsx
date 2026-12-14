import * as React from "react";

/** Props standar ikon Sekar — kompatibel dengan `<svg>`. */
export interface IconProps extends Omit<React.SVGProps<SVGSVGElement>, "children"> {}

/** Basis ikon: 24×24, stroke 2, ujung bulat, mewarisi warna teks. */
function Base({ children, ...props }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={24}
      height={24}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

/* ============================ Brand ============================ */

/**
 * Logo Sekar — perempuan Jawa sederhana (sanggul, wajah, kebaya).
 *
 * Sengaja line-art minimal agar tetap terbaca pada ukuran kecil; memakai
 * konvensi yang sama dengan ikon lain (24×24, stroke, currentColor).
 */
export function SekarLogo(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="3.2" r="1.6" />
      <path d="M8 10c0-2.8 1.8-4.6 4-4.6s4 1.8 4 4.6" />
      <ellipse cx="12" cy="11" rx="4" ry="4.4" />
      <path d="M8 10c-.5 2.6.3 4.5 1.7 5.7" />
      <path d="M16 10c.5 2.6-.3 4.5-1.7 5.7" />
      <path d="M10 11h.01" />
      <path d="M14 11h.01" />
      <path d="M12 11.6v1.1" />
      <path d="M10.6 14.4c.4.5.9.8 1.4.8s1-.3 1.4-.8" />
      <circle cx="7.4" cy="13.5" r="0.7" />
      <circle cx="16.6" cy="13.5" r="0.7" />
      <path d="M5.5 21c.4-2.8 3-4.8 6.5-4.8s6.1 2 6.5 4.8" />
      <path d="M9.5 17 12 19.4 14.5 17" />
    </Base>
  );
}

/* ============================ Navigasi ============================ */

/** Grid dashboard. */
export function LayoutDashboard(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="3" y="3" width="7" height="7" rx="2" />
      <rect x="14" y="3" width="7" height="7" rx="2" />
      <rect x="3" y="14" width="7" height="7" rx="2" />
      <rect x="14" y="14" width="7" height="7" rx="2" />
    </Base>
  );
}

/** Panah dua arah (transaksi). */
export function ArrowLeftRight(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M8 3 4 7l4 4" />
      <path d="M4 7h16" />
      <path d="m16 21 4-4-4-4" />
      <path d="M20 17H4" />
    </Base>
  );
}

/** Sekelompok pengguna. */
export function Users(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20v-1.5A4.5 4.5 0 0 1 7 14h4a4.5 4.5 0 0 1 4.5 4.5V20" />
      <circle cx="17" cy="8.5" r="2.5" />
      <path d="M17.5 14.5h.5a3.5 3.5 0 0 1 3.5 3.5V20" />
    </Base>
  );
}

/** Kotak paket. */
export function Package(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M21 8 12 3 3 8v8l9 5 9-5V8Z" />
      <path d="M3.5 8.5 12 13l8.5-4.5" />
      <path d="M12 13v8" />
    </Base>
  );
}

/** Grafik batang. */
export function BarChart3(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M6 20v-9" />
      <path d="M12 20V5" />
      <path d="M18 20v-6" />
      <path d="M3 20h18" />
    </Base>
  );
}

/** Pengaturan (slider). */
export function Settings(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 7h16" />
      <circle cx="9" cy="7" r="2.5" />
      <path d="M4 17h16" />
      <circle cx="15" cy="17" r="2.5" />
    </Base>
  );
}

/** Tumpukan lapisan. */
export function FileText(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M6 3h8l4 4v14H6V3Z" />
      <path d="M14 3v4h4" />
      <path d="M9 12h6" />
      <path d="M9 16h6" />
    </Base>
  );
}

export function Layers(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 3 21 8l-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 16 9 5 9-5" />
    </Base>
  );
}

/** Lonceng notifikasi. */
export function Bell(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M6 9a6 6 0 1 1 12 0c0 4 1.5 5 2 6H4c.5-1 2-2 2-6Z" />
      <path d="M10 20a2 2 0 0 0 4 0" />
    </Base>
  );
}

/** Rumah. */
export function Home(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M3 10.5 12 4l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10.5Z" />
    </Base>
  );
}

/** Menu (tiga garis). */
export function Menu(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 6h16" />
      <path d="M4 12h16" />
      <path d="M4 18h16" />
    </Base>
  );
}

/* ============================ Keuangan ============================ */

/** Dompet. */
export function Wallet(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="3" y="6" width="18" height="13" rx="2" />
      <path d="M16 12h3" />
      <path d="M3 9h13" />
    </Base>
  );
}

/** Kartu kredit. */
export function CreditCard(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <path d="M2.5 10h19" />
      <path d="M6 15h4" />
    </Base>
  );
}

/** Persen. */
export function Percent(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M5 19 19 5" />
      <circle cx="7.5" cy="7.5" r="2.5" />
      <circle cx="16.5" cy="16.5" r="2.5" />
    </Base>
  );
}

/** Tren naik. */
export function TrendingUp(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m3 17 6-6 4 4 8-8" />
      <path d="M15 7h6v6" />
    </Base>
  );
}

/** Tren turun. */
export function TrendingDown(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m3 7 6 6 4-4 8 8" />
      <path d="M15 17h6v-6" />
    </Base>
  );
}

/** Struk / receipt. */
export function Receipt(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" />
      <path d="M9 8h6" />
      <path d="M9 12h6" />
    </Base>
  );
}

/* ============================ Waktu & aksi ============================ */

/** Kalender. */
export function Calendar(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18" />
      <path d="M8 3v4" />
      <path d="M16 3v4" />
    </Base>
  );
}

/** Jam. */
export function Clock(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l4 2" />
    </Base>
  );
}

/** Panah ke atas-kiri/kanan (buka detail). */
export function ArrowUpRight(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </Base>
  );
}

/** Chevron bawah. */
export function ChevronDown(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m6 9 6 6 6-6" />
    </Base>
  );
}

/** Chevron atas. */
export function ChevronUp(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m6 15 6-6 6 6" />
    </Base>
  );
}

/** Chevron kiri. */
export function ChevronLeft(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m15 6-6 6 6 6" />
    </Base>
  );
}

/** Chevron kanan. */
export function ChevronRight(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m9 6 6 6-6 6" />
    </Base>
  );
}

/** Pencarian. */
export function Search(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m16.5 16.5 4.5 4.5" />
    </Base>
  );
}

/** Tambah. */
export function Plus(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </Base>
  );
}

/** Kurang. */
export function Minus(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M5 12h14" />
    </Base>
  );
}

/** Tutup. */
export function X(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m6 6 12 12" />
      <path d="m18 6-12 12" />
    </Base>
  );
}

/** Centang. */
export function Check(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m20 6-11 11-5-5" />
    </Base>
  );
}

/** Titik tiga (aksi lain). */
export function MoreHorizontal(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="5" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
    </Base>
  );
}

/** Muat ulang. */
export function Refresh(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 12a8 8 0 0 1 13.7-5.7L20 8" />
      <path d="M20 3v5h-5" />
      <path d="M20 12a8 8 0 0 1-13.7 5.7L4 16" />
      <path d="M4 21v-5h5" />
    </Base>
  );
}

/* ============================ Berkas & data ============================ */

/** Unduh. */
export function Download(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M4 20h16" />
    </Base>
  );
}

/** Unggah. */
export function Upload(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 15V3" />
      <path d="m7 8 5-5 5 5" />
      <path d="M4 20h16" />
    </Base>
  );
}

/** Hapus. */
export function Trash(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 7h16" />
      <path d="M9 7V4h6v3" />
      <path d="m6 7 1 13h10l1-13" />
      <path d="M10 11v5" />
      <path d="M14 11v5" />
    </Base>
  );
}

/** Edit (pensil). */
export function Edit(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 20h4L18 10l-4-4L4 16v4Z" />
      <path d="m13 7 4 4" />
    </Base>
  );
}

/** Salin. */
export function Copy(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="9" y="9" width="12" height="12" rx="2" />
      <path d="M5 15V5a2 2 0 0 1 2-2h10" />
    </Base>
  );
}

/** Filter (funnel). */
export function Filter(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M3 5h18l-7 8v6l-4 2v-8L3 5Z" />
    </Base>
  );
}

/* ============================ Status & lain ============================ */

/** Info. */
export function Info(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5" />
      <path d="M12 7.5h.01" />
    </Base>
  );
}

/** Peringatan (segitiga). */
export function AlertTriangle(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 4 3 20h18L12 4Z" />
      <path d="M12 10v4" />
      <path d="M12 17h.01" />
    </Base>
  );
}

/** Peringatan (lingkaran). */
export function AlertCircle(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v5" />
      <path d="M12 16.5h.01" />
    </Base>
  );
}

/** Sukses. */
export function CheckCircle(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.5 3 3 5-6" />
    </Base>
  );
}

/** Gagal. */
export function XCircle(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m9 9 6 6" />
      <path d="m15 9-6 6" />
    </Base>
  );
}

/** Mata. */
export function Eye(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
      <circle cx="12" cy="12" r="3" />
    </Base>
  );
}

/** Kunci. */
export function Lock(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </Base>
  );
}

/** Surat. */
export function Mail(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </Base>
  );
}

/** Bintang. */
export function Star(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9L12 3Z" />
    </Base>
  );
}

/** Hati. */
export function Heart(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 20s-7-4.5-7-9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7 3.5C19 15.5 12 20 12 20Z" />
    </Base>
  );
}

/** Kilau (sparkles). */
export function Sparkles(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3Z" />
      <path d="M18 15l.8 1.9 1.9.8-1.9.8L18 21l-.8-1.9-1.9-.8 1.9-.8L18 15Z" />
    </Base>
  );
}

/** Keluar. */
export function LogOut(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M10 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h5" />
      <path d="M14 12h7" />
      <path d="m17 8 4 4-4 4" />
    </Base>
  );
}

/** Tautan. */
export function LinkIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M10 14a4 4 0 0 0 5.6 0l3-3a4 4 0 0 0-5.6-5.6l-1.2 1.2" />
      <path d="M14 10a4 4 0 0 0-5.6 0l-3 3A4 4 0 0 0 11 18.6l1.2-1.2" />
    </Base>
  );
}

/** Bola dunia. */
export function Globe(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z" />
    </Base>
  );
}

/** Matahari. */
export function Sun(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m5 5 1.5 1.5" />
      <path d="m17.5 17.5 1.5 1.5" />
      <path d="m19 5-1.5 1.5" />
      <path d="m6.5 17.5-1.5 1.5" />
    </Base>
  );
}

/** Bulan. */
export function Moon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
    </Base>
  );
}
