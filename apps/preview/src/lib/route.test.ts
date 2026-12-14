import { describe, expect, test } from "bun:test";
import { decodeParam } from "./route";

describe("decodeParam", () => {
  test("mengembalikan undefined untuk param kosong", () => {
    expect(decodeParam(undefined)).toBeUndefined();
    expect(decodeParam("")).toBeUndefined();
  });

  test("men-decode karakter khusus seperti # pada ID transaksi", () => {
    expect(decodeParam("%23TRX-78492")).toBe("#TRX-78492");
  });

  test("mengembalikan nilai asli bila encoding tidak valid", () => {
    expect(decodeParam("%E0%A4%A")).toBe("%E0%A4%A");
  });
});
