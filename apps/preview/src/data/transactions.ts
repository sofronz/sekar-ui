/** Status transaksi yang dikenal UI. */
export type TransactionStatus = "success" | "pending" | "failed" | "refunded";

/** Metode pembayaran. */
export type PaymentMethod = "qris" | "bank_transfer" | "credit_card" | "ewallet";

/** Channel asal transaksi. */
export type TxChannel = "web" | "ios" | "android";

/** Jenis event pada timeline transaksi. */
export type TxEventKind =
  | "created"
  | "paid"
  | "pending"
  | "failed"
  | "fulfilled"
  | "refunded"
  | "retry";

/** Satu item yang dibeli pada transaksi. */
export interface TxItem {
  name: string;
  sku: string;
  qty: number;
  /** Harga satuan dalam rupiah. */
  price: number;
}

/** Satu event riwayat transaksi. */
export interface TxEvent {
  kind: TxEventKind;
  /** Waktu ISO. */
  time: string;
}

/** Data lengkap satu transaksi. */
export interface Transaction {
  id: string;
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  status: TransactionStatus;
  method: PaymentMethod;
  channel: TxChannel;
  /** Nomor referensi gateway. */
  reference: string;
  /** Waktu dibuat (ISO). */
  createdAt: string;
  /** Waktu dibayar (ISO), jika ada. */
  paidAt?: string;
  /** Biaya layanan (rupiah). */
  fee: number;
  /** Total yang dibayar customer (rupiah). */
  amount: number;
  items: TxItem[];
  events: TxEvent[];
  note?: { id: string; en: string };
  /** Index signature agar kompatibel dengan DataTable generik. */
  [key: string]: unknown;
}

const CUSTOMERS = [
  { name: "Ayu Lestari", email: "ayu@sekar.dev", phone: "+62 812-1000-2201" },
  { name: "Budi Santoso", email: "budi@sekar.dev", phone: "+62 813-2200-4412" },
  { name: "Citra Dewi", email: "citra@sekar.dev", phone: "+62 811-3344-5566" },
  { name: "Dimas Pratama", email: "dimas@sekar.dev", phone: "+62 812-7788-9900" },
  { name: "Elena Wijaya", email: "elena@sekar.dev", phone: "+62 815-1212-3434" },
  { name: "Fajar Nugroho", email: "fajar@sekar.dev", phone: "+62 817-5656-7878" },
  { name: "Gita Permata", email: "gita@sekar.dev", phone: "+62 819-9090-1212" },
  { name: "Hendra Kusuma", email: "hendra@sekar.dev", phone: "+62 812-3434-5656" },
  { name: "Indah Puspita", email: "indah@sekar.dev", phone: "+62 813-6767-8989" },
  { name: "Joko Widodo", email: "joko@sekar.dev", phone: "+62 811-4545-6767" },
  { name: "Kartika Sari", email: "kartika@sekar.dev", phone: "+62 815-2323-4545" },
  { name: "Lukman Hakim", email: "lukman@sekar.dev", phone: "+62 817-7878-9090" },
];

const PRODUCTS = [
  { name: "Botak Coin 100", sku: "BOT-COIN-100", price: 15000 },
  { name: "Diamond ML 86", sku: "MLBB-DIA-86", price: 25000 },
  { name: "UC PUBG 60", sku: "PUBG-UC-60", price: 15000 },
  { name: "Genesis Crystal 300", sku: "GI-GC-300", price: 79000 },
  { name: "Steam Wallet 60K", sku: "STM-WALLET-60", price: 60000 },
  { name: "Google Play 100K", sku: "GPLAY-100", price: 98000 },
  { name: "Netflix Premium 1 Bulan", sku: "NFLX-PREM-1M", price: 54000 },
  { name: "Spotify Premium 1 Bulan", sku: "SPTF-PREM-1M", price: 45000 },
];

const METHODS: PaymentMethod[] = ["qris", "bank_transfer", "credit_card", "ewallet"];
const CHANNELS: TxChannel[] = ["web", "ios", "android"];
const STATUSES: TransactionStatus[] = [
  "success",
  "success",
  "pending",
  "success",
  "failed",
  "success",
  "refunded",
  "pending",
  "success",
  "failed",
  "success",
  "success",
];

const NOTES = [
  {
    id: "Customer meminta invoice dikirim ke email.",
    en: "The customer asked for the invoice to be emailed.",
  },
  {
    id: "Pembayaran diverifikasi manual oleh tim finance.",
    en: "Payment was verified manually by the finance team.",
  },
  {
    id: "Transaksi berasal dari kampanye promo akhir tahun.",
    en: "The transaction came from the year-end promo campaign.",
  },
];

/** Format ISO dari jam dasar dikurangi sejumlah jam. */
function isoHoursAgo(hours: number): string {
  return new Date(Date.UTC(2026, 11, 11, 14, 20) - hours * 3_600_000).toISOString();
}

/** Buat event timeline sesuai status transaksi. */
function buildEvents(status: TransactionStatus, createdAt: string, paidAt?: string): TxEvent[] {
  const events: TxEvent[] = [{ kind: "created", time: createdAt }];
  if (status === "success") {
    if (paidAt) events.push({ kind: "paid", time: paidAt });
    events.push({ kind: "fulfilled", time: paidAt ?? createdAt });
  }
  if (status === "pending") {
    events.push({ kind: "pending", time: createdAt });
  }
  if (status === "failed") {
    events.push({ kind: "failed", time: createdAt });
  }
  if (status === "refunded") {
    if (paidAt) events.push({ kind: "paid", time: paidAt });
    events.push({ kind: "refunded", time: paidAt ?? createdAt });
  }
  return events;
}

/** Dataset transaksi demo (±24 baris). */
export const transactions: Transaction[] = Array.from({ length: 24 }, (_, index) => {
  const customer = CUSTOMERS[index % CUSTOMERS.length]!;
  const status = STATUSES[index % STATUSES.length]!;
  const method = METHODS[index % METHODS.length]!;
  const channel = CHANNELS[index % CHANNELS.length]!;

  const first = PRODUCTS[index % PRODUCTS.length]!;
  const second = PRODUCTS[(index * 3 + 2) % PRODUCTS.length]!;
  const items: TxItem[] = [
    { name: first.name, sku: first.sku, qty: (index % 2) + 1, price: first.price },
  ];
  if (index % 3 === 0) {
    items.push({
      name: second.name,
      sku: second.sku,
      qty: (index % 3) + 1,
      price: second.price,
    });
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const fee = Math.round(subtotal * 0.02);
  const createdAt = isoHoursAgo(index * 7 + 1);
  const paidAt = status === "pending" || status === "failed" ? undefined : isoHoursAgo(index * 7);

  return {
    id: `#TRX-${String(78492 - index).padStart(5, "0")}`,
    customer,
    status,
    method,
    channel,
    reference: `PAY-${2026121100 + index}`,
    createdAt,
    paidAt,
    fee,
    amount: subtotal + fee,
    items,
    events: buildEvents(status, createdAt, paidAt),
    note: index % 5 === 0 ? NOTES[index % NOTES.length] : undefined,
  };
});
