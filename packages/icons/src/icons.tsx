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
 * Logo Sekar — ilustrasi vector wanita Jawa.
 *
 * Menampilkan sanggul dengan tusuk konde, hiasan melati, anting, dan kebaya
 * berbatik kawung dalam palet warna Sekar. Logo ini full-color (bukan
 * `currentColor`); sesuaikan ukuran lewat `className` atau `width`/`height`.
 */
export function SekarLogo(props: IconProps) {
  const patternId = React.useId().replace(/:/g, "");
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      width={24}
      height={24}
      role="img"
      aria-hidden="true"
      {...props}
    >
        <defs>
      <pattern id={patternId} width="56" height="56" patternUnits="userSpaceOnUse">
            <circle cx="28" cy="12" r="9" fill="none" stroke="#CDB8FF" strokeWidth="5" opacity="0.55" />
            <circle cx="28" cy="44" r="9" fill="none" stroke="#CDB8FF" strokeWidth="5" opacity="0.55" />
            <circle cx="12" cy="28" r="9" fill="none" stroke="#CDB8FF" strokeWidth="5" opacity="0.55" />
            <circle cx="44" cy="28" r="9" fill="none" stroke="#CDB8FF" strokeWidth="5" opacity="0.55" />
            <circle cx="28" cy="28" r="3.5" fill="#FFCB1F" opacity="0.6" />
          </pattern>
        </defs>
      <g id="sanggul">
      <path d="M236 66 L126 30" fill="none" stroke="#1B1530" strokeWidth="18" strokeLinecap="round" />
          <path d="M236 66 L126 30" fill="none" stroke="#FFCB1F" strokeWidth="10" strokeLinecap="round" />
      <g transform="translate(106 24)">
            <path d="M0 -20 L16 -6 L0 10 L-16 -6 Z" fill="#FFCB1F" stroke="#1B1530" strokeWidth="8" strokeLinejoin="round" />
            <circle cx="0" cy="-6" r="5" fill="#7C4DFF" />
          </g>
      <circle cx="246" cy="80" r="54" fill="#1B1530" />
          <path d="M214 92 C206 62 224 38 250 36" fill="none" stroke="#CDB8FF" strokeWidth="7" strokeLinecap="round" opacity="0.9" />
          <path d="M262 44 C288 52 300 78 290 102" fill="none" stroke="#CDB8FF" strokeWidth="7" strokeLinecap="round" opacity="0.9" />
          <path d="M232 112 C248 122 268 120 282 108" fill="none" stroke="#CDB8FF" strokeWidth="6" strokeLinecap="round" opacity="0.7" />
      <g id="melati-1" transform="translate(300 58)">
            <circle cx="0" cy="-11" r="8" fill="#FFFFFF" stroke="#1B1530" strokeWidth="5" />
            <circle cx="10.5" cy="-3.5" r="8" fill="#FFFFFF" stroke="#1B1530" strokeWidth="5" />
            <circle cx="6.5" cy="9" r="8" fill="#FFFFFF" stroke="#1B1530" strokeWidth="5" />
            <circle cx="-6.5" cy="9" r="8" fill="#FFFFFF" stroke="#1B1530" strokeWidth="5" />
            <circle cx="-10.5" cy="-3.5" r="8" fill="#FFFFFF" stroke="#1B1530" strokeWidth="5" />
            <circle cx="0" cy="0" r="6" fill="#FFCB1F" stroke="#1B1530" strokeWidth="4" />
          </g>
          <g id="melati-2" transform="translate(324 92) scale(0.8)">
            <circle cx="0" cy="-11" r="8" fill="#FFFFFF" stroke="#1B1530" strokeWidth="5" />
            <circle cx="10.5" cy="-3.5" r="8" fill="#FFFFFF" stroke="#1B1530" strokeWidth="5" />
            <circle cx="6.5" cy="9" r="8" fill="#FFFFFF" stroke="#1B1530" strokeWidth="5" />
            <circle cx="-6.5" cy="9" r="8" fill="#FFFFFF" stroke="#1B1530" strokeWidth="5" />
            <circle cx="-10.5" cy="-3.5" r="8" fill="#FFFFFF" stroke="#1B1530" strokeWidth="5" />
            <circle cx="0" cy="0" r="6" fill="#FFCB1F" stroke="#1B1530" strokeWidth="4" />
          </g>
          <g id="melati-3" transform="translate(288 30) scale(0.7)">
            <circle cx="0" cy="-11" r="8" fill="#FFFFFF" stroke="#1B1530" strokeWidth="5" />
            <circle cx="10.5" cy="-3.5" r="8" fill="#FFFFFF" stroke="#1B1530" strokeWidth="5" />
            <circle cx="6.5" cy="9" r="8" fill="#FFFFFF" stroke="#1B1530" strokeWidth="5" />
            <circle cx="-6.5" cy="9" r="8" fill="#FFFFFF" stroke="#1B1530" strokeWidth="5" />
            <circle cx="-10.5" cy="-3.5" r="8" fill="#FFFFFF" stroke="#1B1530" strokeWidth="5" />
            <circle cx="0" cy="0" r="6" fill="#FFCB1F" stroke="#1B1530" strokeWidth="4" />
          </g>
        </g>
      <g id="kebaya">
      <path
            d="M96 492 C96 404 148 360 206 344 L256 394 L306 344 C364 360 416 404 416 492 C416 502 408 508 398 508 L114 508 C104 508 96 502 96 492 Z"
            fill="#7C4DFF"
            stroke="#1B1530"
            strokeWidth="10"
            strokeLinejoin="round"
          />
      <path
            d="M96 492 C96 404 148 360 206 344 L256 394 L306 344 C364 360 416 404 416 492 C416 502 408 508 398 508 L114 508 C104 508 96 502 96 492 Z"
            fill={`url(#${patternId})`}
            stroke="none"
          />
      <path
            d="M302 342 C358 358 400 402 410 482 L366 490 C354 426 324 390 280 364 Z"
            fill="#FFCB1F"
            stroke="#1B1530"
            strokeWidth="10"
            strokeLinejoin="round"
          />
      <path d="M334 372 C366 400 384 440 390 478" fill="none" stroke="#1B1530" strokeWidth="5" strokeLinecap="round" opacity="0.35" />
      <path d="M206 344 L256 394 L306 344" fill="none" stroke="#1B1530" strokeWidth="20" strokeLinejoin="round" />
          <path d="M206 344 L256 394 L306 344" fill="none" stroke="#FFCB1F" strokeWidth="12" strokeLinejoin="round" />
      <circle cx="256" cy="394" r="15" fill="#FFCB1F" stroke="#1B1530" strokeWidth="8" />
          <circle cx="256" cy="394" r="5" fill="#7C4DFF" />
        </g>
      <path
          d="M216 254 H296 V308 C296 330 278 344 256 348 C234 344 216 330 216 308 Z"
          fill="#F6C9A0"
          stroke="#1B1530"
          strokeWidth="10"
          strokeLinejoin="round"
        />
      <ellipse cx="180" cy="196" rx="14" ry="22" fill="#F6C9A0" stroke="#1B1530" strokeWidth="10" />
        <ellipse cx="332" cy="196" rx="14" ry="22" fill="#F6C9A0" stroke="#1B1530" strokeWidth="10" />
        <circle cx="178" cy="234" r="10" fill="#FFCB1F" stroke="#1B1530" strokeWidth="7" />
        <circle cx="334" cy="234" r="10" fill="#FFCB1F" stroke="#1B1530" strokeWidth="7" />
      <path
          d="M172 196 C160 130 192 82 256 82 C320 82 352 130 340 196 C336 168 326 142 306 126 C282 146 228 148 200 128 C184 142 176 166 172 196 Z"
          fill="#1B1530"
        />
      <g id="wajah">
          <path
            d="M184 170 C184 114 216 84 256 84 C296 84 328 114 328 170 C328 226 298 268 256 272 C214 268 184 226 184 170 Z"
            fill="#F6C9A0"
            stroke="#1B1530"
            strokeWidth="10"
            strokeLinejoin="round"
          />
      <path
            d="M182 182 C174 118 206 76 256 76 C306 76 338 118 330 182 C322 142 304 114 256 114 C208 114 190 142 182 182 Z"
            fill="#1B1530"
            stroke="#1B1530"
            strokeWidth="10"
            strokeLinejoin="round"
          />
      <path d="M256 82 C252 96 250 106 250 114" fill="none" stroke="#CDB8FF" strokeWidth="6" strokeLinecap="round" opacity="0.85" />
      <path d="M208 168 Q224 156 242 166" fill="none" stroke="#1B1530" strokeWidth="8" strokeLinecap="round" />
          <path d="M270 166 Q288 156 304 168" fill="none" stroke="#1B1530" strokeWidth="8" strokeLinecap="round" />
      <path d="M214 191 Q226 179 240 191 Q226 201 214 191 Z" fill="#1B1530" />
          <path d="M272 191 Q286 179 298 191 Q286 201 272 191 Z" fill="#1B1530" />
          <circle cx="223" cy="187" r="3" fill="#FFFFFF" />
          <circle cx="283" cy="187" r="3" fill="#FFFFFF" />
      <circle cx="208" cy="221" r="16" fill="#F48FA5" opacity="0.45" />
          <circle cx="304" cy="221" r="16" fill="#F48FA5" opacity="0.45" />
      <path d="M255 208 Q246 220 259 222" fill="none" stroke="#1B1530" strokeWidth="6" strokeLinecap="round" />
      <path
            d="M234 240 Q256 256 278 240 Q256 247 234 240 Z"
            fill="#E0456E"
            stroke="#1B1530"
            strokeWidth="6"
            strokeLinejoin="round"
          />
        </g>
    </svg>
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

/* ============================ Editor & CMS ============================ */

/** Huruf tebal (bold). */
export function Bold(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M7 5h6a3.5 3.5 0 0 1 0 7H7Z" />
      <path d="M7 12h7a3.5 3.5 0 0 1 0 7H7Z" />
    </Base>
  );
}

/** Huruf miring (italic). */
export function Italic(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M19 4h-9" />
      <path d="M14 20H5" />
      <path d="M15 4 9 20" />
    </Base>
  );
}

/** Garis bawah (underline). */
export function Underline(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M6 4v6a6 6 0 0 0 12 0V4" />
      <path d="M4 20h16" />
    </Base>
  );
}

/** Teks dicoret (strikethrough). */
export function Strikethrough(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 12h16" />
      <path d="M17 7a4 4 0 0 0-4-3h-1a4 4 0 0 0-4 4c0 1.5.8 2.5 2 3" />
      <path d="M7 17a4 4 0 0 0 4 3h1a4 4 0 0 0 4-4c0-1.4-.7-2.4-1.8-3" />
    </Base>
  );
}

/** Daftar bullet. */
export function List(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M8 6h13" />
      <path d="M8 12h13" />
      <path d="M8 18h13" />
      <path d="M3 6h.01" />
      <path d="M3 12h.01" />
      <path d="M3 18h.01" />
    </Base>
  );
}

/** Daftar bernomor. */
export function ListOrdered(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M10 6h11" />
      <path d="M10 12h11" />
      <path d="M10 18h11" />
      <path d="M4 6h1v4" />
      <path d="M4 10h2" />
      <path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1" />
    </Base>
  );
}

/** Kutipan (blockquote). */
export function Quote(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M10 7H6a2 2 0 0 0-2 2v3h4.5a3 3 0 0 1 0 6H7a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h3Z" />
      <path d="M21 7h-4a2 2 0 0 0-2 2v3h4.5a3 3 0 0 1 0 6H18a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h3Z" />
    </Base>
  );
}

/** Blok kode. */
export function Code(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m8 8-4 4 4 4" />
      <path d="m16 8 4 4-4 4" />
      <path d="m13.5 6-3 12" />
    </Base>
  );
}

/** Batalkan aksi (undo). */
export function Undo(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M9 14 4 9l5-5" />
      <path d="M4 9h11a5 5 0 0 1 0 10h-4" />
    </Base>
  );
}

/** Ulangi aksi (redo). */
export function Redo(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m15 14 5-5-5-5" />
      <path d="M20 9H9a5 5 0 0 0 0 10h4" />
    </Base>
  );
}

/** Heading level 2. */
export function Heading2(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 5v14" />
      <path d="M12 5v14" />
      <path d="M4 12h8" />
      <path d="M15 18a3 3 0 0 1 5-2c1 1 1 2 0 3l-5 5h6" />
    </Base>
  );
}

/** Heading level 3. */
export function Heading3(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 5v14" />
      <path d="M12 5v14" />
      <path d="M4 12h8" />
      <path d="M15 7a3 3 0 0 1 5 2c0 1.5-1 2-2 2" />
      <path d="M18 11a3 3 0 0 1 0 6 3 3 0 0 1-3-2" />
    </Base>
  );
}

/** Hapus format teks. */
export function RemoveFormatting(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 7V5h12v2" />
      <path d="M9 5 7 19" />
      <path d="M5 19h5" />
      <path d="m15 11 6 6" />
      <path d="m21 11-6 6" />
    </Base>
  );
}

/** Gambar / media. */
export function Image(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="8.5" cy="9.5" r="1.5" />
      <path d="m21 16-5-5-9 9" />
    </Base>
  );
}

/** Tag / kategori. */
export function Tag(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9Z" />
      <circle cx="7.5" cy="7.5" r="1.5" />
    </Base>
  );
}
