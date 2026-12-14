/** Role pengguna yang tersedia di user management. */
export type UserRole = "owner" | "admin" | "editor" | "viewer";

/** Status akun pengguna. */
export type UserStatus = "active" | "invited" | "suspended";

/** Data satu pengguna pada halaman management. */
export interface ManagedUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  status: UserStatus;
  team: string;
  /** Tanggal bergabung / diundang (ISO). */
  joined: string;
  /** Aktivitas terakhir (ISO), jika pernah aktif. */
  lastActive?: string;
  /** Index signature agar kompatibel dengan DataTable generik. */
  [key: string]: unknown;
}

/** Dataset pengguna demo untuk halaman management. */
export const managedUsers: ManagedUser[] = [
  {
    id: "USR-1001",
    name: "Ayu Lestari",
    email: "ayu@sekar.dev",
    phone: "+62 812-1000-2201",
    role: "owner",
    status: "active",
    team: "Operations",
    joined: "2024-11-02T09:10:00Z",
    lastActive: "2026-12-11T13:05:00Z",
  },
  {
    id: "USR-1002",
    name: "Budi Santoso",
    email: "budi@sekar.dev",
    phone: "+62 813-2200-4412",
    role: "admin",
    status: "active",
    team: "Engineering",
    joined: "2024-10-18T08:30:00Z",
    lastActive: "2026-12-11T11:42:00Z",
  },
  {
    id: "USR-1003",
    name: "Citra Dewi",
    email: "citra@sekar.dev",
    phone: "+62 811-3344-5566",
    role: "editor",
    status: "active",
    team: "Growth",
    joined: "2024-09-27T10:15:00Z",
    lastActive: "2026-12-10T16:20:00Z",
  },
  {
    id: "USR-1004",
    name: "Dimas Pratama",
    email: "dimas@sekar.dev",
    phone: "+62 812-7788-9900",
    role: "viewer",
    status: "suspended",
    team: "Finance",
    joined: "2024-09-12T14:00:00Z",
    lastActive: "2026-11-28T09:05:00Z",
  },
  {
    id: "USR-1005",
    name: "Elena Wijaya",
    email: "elena@sekar.dev",
    phone: "+62 815-1212-3434",
    role: "editor",
    status: "active",
    team: "Support",
    joined: "2024-08-30T11:30:00Z",
    lastActive: "2026-12-11T08:15:00Z",
  },
  {
    id: "USR-1006",
    name: "Fajar Nugroho",
    email: "fajar@sekar.dev",
    phone: "+62 817-5656-7878",
    role: "admin",
    status: "active",
    team: "Operations",
    joined: "2024-08-11T09:45:00Z",
    lastActive: "2026-12-09T18:30:00Z",
  },
  {
    id: "USR-1007",
    name: "Gita Permata",
    email: "gita@sekar.dev",
    phone: "+62 819-9090-1212",
    role: "viewer",
    status: "invited",
    team: "Finance",
    joined: "2026-12-10T10:00:00Z",
  },
  {
    id: "USR-1008",
    name: "Hendra Kusuma",
    email: "hendra@sekar.dev",
    phone: "+62 812-3434-5656",
    role: "editor",
    status: "active",
    team: "Growth",
    joined: "2024-07-04T08:20:00Z",
    lastActive: "2026-12-08T14:10:00Z",
  },
  {
    id: "USR-1009",
    name: "Indah Puspita",
    email: "indah@sekar.dev",
    phone: "+62 813-6767-8989",
    role: "viewer",
    status: "active",
    team: "Support",
    joined: "2024-06-20T13:40:00Z",
    lastActive: "2026-12-11T07:55:00Z",
  },
  {
    id: "USR-1010",
    name: "Joko Widodo",
    email: "joko@sekar.dev",
    phone: "+62 811-4545-6767",
    role: "editor",
    status: "active",
    team: "Operations",
    joined: "2024-05-15T09:00:00Z",
    lastActive: "2026-12-10T12:25:00Z",
  },
  {
    id: "USR-1011",
    name: "Kartika Sari",
    email: "kartika@sekar.dev",
    phone: "+62 815-2323-4545",
    role: "admin",
    status: "active",
    team: "Engineering",
    joined: "2024-04-22T15:10:00Z",
    lastActive: "2026-12-11T10:05:00Z",
  },
  {
    id: "USR-1012",
    name: "Lukman Hakim",
    email: "lukman@sekar.dev",
    phone: "+62 817-7878-9090",
    role: "viewer",
    status: "suspended",
    team: "Finance",
    joined: "2024-03-18T11:20:00Z",
    lastActive: "2026-10-30T09:40:00Z",
  },
  {
    id: "USR-1013",
    name: "Maya Anggraini",
    email: "maya@sekar.dev",
    phone: "+62 812-5656-7878",
    role: "editor",
    status: "invited",
    team: "Growth",
    joined: "2026-12-09T09:30:00Z",
  },
  {
    id: "USR-1014",
    name: "Naufal Rizky",
    email: "naufal@sekar.dev",
    phone: "+62 813-8989-0101",
    role: "viewer",
    status: "active",
    team: "Support",
    joined: "2024-02-10T10:50:00Z",
    lastActive: "2026-12-07T16:45:00Z",
  },
  {
    id: "USR-1015",
    name: "Olivia Tan",
    email: "olivia@sekar.dev",
    phone: "+62 815-4545-6767",
    role: "admin",
    status: "active",
    team: "Finance",
    joined: "2024-01-28T08:05:00Z",
    lastActive: "2026-12-11T09:35:00Z",
  },
  {
    id: "USR-1016",
    name: "Putra Wijaya",
    email: "putra@sekar.dev",
    phone: "+62 817-1212-3434",
    role: "viewer",
    status: "invited",
    team: "Operations",
    joined: "2026-12-08T14:15:00Z",
  },
];
