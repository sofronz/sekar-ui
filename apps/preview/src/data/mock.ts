import type { ChartPoint } from "@karina/react";

export type UserRow = {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
  joined: string;
};

export const users: UserRow[] = [
  { id: 1, name: "Ayu Lestari", email: "ayu@karina.dev", role: "Admin", status: "Aktif", joined: "2024-11-02" },
  { id: 2, name: "Budi Santoso", email: "budi@karina.dev", role: "Editor", status: "Aktif", joined: "2024-10-18" },
  { id: 3, name: "Citra Dewi", email: "citra@karina.dev", role: "Viewer", status: "Nonaktif", joined: "2024-09-27" },
  { id: 4, name: "Dimas Pratama", email: "dimas@karina.dev", role: "Editor", status: "Aktif", joined: "2024-09-12" },
  { id: 5, name: "Elena Wijaya", email: "elena@karina.dev", role: "Viewer", status: "Aktif", joined: "2024-08-30" },
  { id: 6, name: "Fajar Nugroho", email: "fajar@karina.dev", role: "Admin", status: "Aktif", joined: "2024-08-11" },
  { id: 7, name: "Gita Permata", email: "gita@karina.dev", role: "Viewer", status: "Nonaktif", joined: "2024-07-25" },
  { id: 8, name: "Hendra Kusuma", email: "hendra@karina.dev", role: "Editor", status: "Aktif", joined: "2024-07-04" },
];

export const revenue: ChartPoint[] = [
  { label: "Sen", value: 32 },
  { label: "Sel", value: 45 },
  { label: "Rab", value: 38 },
  { label: "Kam", value: 61 },
  { label: "Jum", value: 54 },
  { label: "Sab", value: 72 },
  { label: "Min", value: 66 },
];

export const traffic: ChartPoint[] = [
  { label: "Web", value: 58 },
  { label: "iOS", value: 74 },
  { label: "Android", value: 63 },
  { label: "API", value: 40 },
  { label: "Bot", value: 22 },
];
