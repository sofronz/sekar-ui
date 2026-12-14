import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import { App } from "./App";

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.lang = "id";
});

afterEach(() => {
  cleanup();
});

/** Render app pada hash route tertentu. */
function renderAt(hash: string) {
  window.location.hash = hash;
  return render(<App />);
}

describe("smoke test routing", () => {
  test("deep link ke daftar transaksi", async () => {
    renderAt("#/transactions");
    expect(
      await screen.findByRole("heading", { level: 1, name: "Transaksi" }, { timeout: 5000 }),
    ).toBeTruthy();
  });

  test("deep link ke detail user", async () => {
    renderAt("#/users/USR-1001");
    expect(
      await screen.findByRole("heading", { level: 1, name: "Ayu Lestari" }, { timeout: 5000 }),
    ).toBeTruthy();
  });

  test("deep link ke detail transaksi dengan ID berisi #", async () => {
    renderAt("#/transactions/%23TRX-78492");
    expect(
      await screen.findByRole("heading", { level: 1, name: "#TRX-78492" }, { timeout: 5000 }),
    ).toBeTruthy();
  });

  test("deep link ke template email", async () => {
    renderAt("#/mail/welcome");
    expect(
      await screen.findByRole("heading", { level: 1, name: "Selamat Datang" }, { timeout: 5000 }),
    ).toBeTruthy();
  });
});
