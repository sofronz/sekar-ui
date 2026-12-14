import { describe, expect, test } from "bun:test";
import { products } from "./products";
import { transactions } from "./transactions";
import { managedUsers } from "./users";

describe("dataset transactions", () => {
  test("ID unik dan nominal konsisten", () => {
    const ids = new Set(transactions.map((item) => item.id));
    expect(ids.size).toBe(transactions.length);

    for (const item of transactions) {
      const subtotal = item.items.reduce((sum, line) => sum + line.price * line.qty, 0);
      expect(item.amount).toBe(subtotal + item.fee);
      expect(item.fee).toBeGreaterThanOrEqual(0);
      expect(item.events.length).toBeGreaterThan(0);
    }
  });

  test("status hanya memakai nilai yang dikenal UI", () => {
    const allowed = new Set(["success", "pending", "failed", "refunded"]);
    for (const item of transactions) expect(allowed.has(item.status)).toBe(true);
  });
});

describe("dataset products", () => {
  test("ID unik dan nilai stok/harga valid", () => {
    const ids = new Set(products.map((item) => item.id));
    expect(ids.size).toBe(products.length);

    for (const item of products) {
      expect(item.price).toBeGreaterThanOrEqual(0);
      expect(item.stock).toBeGreaterThanOrEqual(0);
      expect(item.salesHistory).toHaveLength(7);
    }
  });
});

describe("dataset users", () => {
  test("ID unik dan email valid", () => {
    const ids = new Set(managedUsers.map((item) => item.id));
    expect(ids.size).toBe(managedUsers.length);

    for (const item of managedUsers) {
      expect(item.email).toContain("@");
      expect(["active", "invited", "suspended"]).toContain(item.status);
    }
  });
});
