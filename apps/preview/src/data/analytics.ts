import type { ProductCategory } from "./products";

/** Nilai pendapatan harian (dalam juta rupiah) untuk 30 hari terakhir. */
export const revenueSeries: number[] = Array.from(
  { length: 30 },
  (_, index) => 28 + ((index * 13 + 7) % 44),
);

/** Target pendapatan harian (dalam juta rupiah). */
export const targetSeries: number[] = revenueSeries.map((value, index) =>
  Math.round(value * (0.72 + ((index % 5) * 0.03))),
);

/** Distribusi trafik per platform. */
export const trafficSources = [
  { key: "web", value: 58 },
  { key: "ios", value: 34 },
  { key: "android", value: 41 },
  { key: "api", value: 18 },
  { key: "bot", value: 7 },
] as const;

/** Pendapatan per kategori produk. */
export const categoryRevenue: Array<{ category: ProductCategory; value: number }> = [
  { category: "voucher", value: 42000000 },
  { category: "topup", value: 68000000 },
  { category: "subscription", value: 31000000 },
  { category: "joki", value: 18000000 },
  { category: "accessories", value: 9000000 },
];

/** Langkah funnel konversi. */
export const funnelSteps = [
  { key: "visits", value: 12480 },
  { key: "signups", value: 3480 },
  { key: "checkout", value: 1260 },
  { key: "purchase", value: 862 },
] as const;

/** Produk terlaris berdasarkan pendapatan. */
export const topProducts: Array<{
  id: string;
  name: string;
  sku: string;
  category: ProductCategory;
  sold: number;
  revenue: number;
}> = [
  {
    id: "PRD-2002",
    name: "Diamond ML 86",
    sku: "MLBB-DIA-86",
    category: "topup",
    sold: 2140,
    revenue: 53500000,
  },
  {
    id: "PRD-2001",
    name: "Botak Coin 100",
    sku: "BOT-COIN-100",
    category: "voucher",
    sold: 1240,
    revenue: 18600000,
  },
  {
    id: "PRD-2007",
    name: "Netflix Premium 1 Bulan",
    sku: "NFLX-PREM-1M",
    category: "subscription",
    sold: 860,
    revenue: 46440000,
  },
  {
    id: "PRD-2003",
    name: "UC PUBG 60",
    sku: "PUBG-UC-60",
    category: "topup",
    sold: 980,
    revenue: 14700000,
  },
  {
    id: "PRD-2006",
    name: "Google Play 100K",
    sku: "GPLAY-100",
    category: "voucher",
    sold: 720,
    revenue: 70560000,
  },
  {
    id: "PRD-2005",
    name: "Joki Rank ML Epic",
    sku: "JOKI-ML-EPIC",
    category: "joki",
    sold: 132,
    revenue: 26400000,
  },
];
