/**
 * Decode satu parameter route.
 *
 * React Router mengembalikan param mentah (belum di-decode); helper ini
 * menangani ID yang mengandung karakter khusus seperti `#TRX-...`.
 */
export function decodeParam(value?: string): string | undefined {
  if (!value) return undefined;
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}
