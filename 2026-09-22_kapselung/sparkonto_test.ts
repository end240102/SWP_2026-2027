import { assertEquals, assertThrows } from "@std/assert";
import { Sparkonto } from "./sparkonto.ts";

// === Invariante 1: Guthaben >= 0 ===

Deno.test("Invariante 1 Konstruktor: negatives Startguthaben wirft", () => {
  assertThrows(
    () => new Sparkonto("AT123", -100),
    Error,
    "Invariante 1 verletzt",
  );
});

Deno.test("Invariante 1 Auszahlung: Überziehung wird verhindert und wirft", () => {
  const k = new Sparkonto("AT123", 500);
  assertThrows(
    () => k.auszahlen(501),
    Error,
    "Invariante 1 verletzt",
  );
  // Zustand bleibt unberührt
  assertEquals(k.guthaben, 500);
});

// === Invariante 2: Transaktionsbetrag > 0 ===

Deno.test("Invariante 2 Einzahlung: Betrag <= 0 wirft", () => {
  const k = new Sparkonto("AT123", 500);
  assertThrows(() => k.einzahlen(0), Error, "Invariante 2 verletzt");
  assertThrows(() => k.einzahlen(-50), Error, "Invariante 2 verletzt");
  assertEquals(k.guthaben, 500);
});

Deno.test("Invariante 2 Auszahlung: Betrag <= 0 wirft", () => {
  const k = new Sparkonto("AT123", 500);
  assertThrows(() => k.auszahlen(0), Error, "Invariante 2 verletzt");
  assertThrows(() => k.auszahlen(-10), Error, "Invariante 2 verletzt");
  assertEquals(k.guthaben, 500);
});

// === Gruener Pfad: Gueltige Zustandsuebergaenge ===

Deno.test("Gruener Pfad: Einzahlen und Auszahlen halten Invarianten", () => {
  const k = new Sparkonto("AT777", 1000);
  k.einzahlen(500);
  assertEquals(k.guthaben, 1500);
  k.auszahlen(1500);
  assertEquals(k.guthaben, 0); // Exakt 0 ist gueltig (nicht negativ)
});
