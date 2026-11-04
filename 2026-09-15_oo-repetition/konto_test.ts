import { assertEquals } from "jsr:@std/assert";
import { Konto } from "./konto.ts";

Deno.test("Konto hat Zustand pro Instanz", () => {
  const k1 = new Konto("AT1", 500);
  const k2 = new Konto("AT2", 500);
  k1.einzahlen(100);
  // Zustand lebt pro Instanz: k2 bleibt unberührt
  assertEquals(k1.toString(), "Konto AT1 (600 €)");
  assertEquals(k2.toString(), "Konto AT2 (500 €)");
});

Deno.test("equals vergleicht Zustand (IBAN), nicht Identität", () => {
  const a = new Konto("AT1", 500);
  const b = new Konto("AT1", 500);
  assertEquals(a === b, false);
  assertEquals(a.equals(b), true);
});

// === KM5-01 Spezifische HÜ-Tests ===

Deno.test("KM5-01: zwei Konten mit gleicher IBAN, verschiedenem Stand -> equals() ist true", () => {
  const a = new Konto("AT123", 100);
  const b = new Konto("AT123", 9999);
  assertEquals(a.equals(b), true);
});

Deno.test("KM5-01: zwei Konten mit verschiedener IBAN, gleichem Stand -> equals() ist false", () => {
  const a = new Konto("AT111", 500);
  const b = new Konto("AT222", 500);
  assertEquals(a.equals(b), false);
});

Deno.test("KM5-01: a === b fuer zwei new Konto(...) ist false (Identitaet != Zustand)", () => {
  const a = new Konto("AT999", 1000);
  const b = new Konto("AT999", 1000);
  assertEquals(a === b, false);
});

Deno.test("KM5-01 Vorhersage-Check: Referenzkopie c = a, c === a ist true und teilt Zustand", () => {
  const a = new Konto("AT001", 500);
  const c = a;
  assertEquals(c === a, true);
  a.einzahlen(100);
  assertEquals(c.toString(), "Konto AT001 (600 €)");
});
