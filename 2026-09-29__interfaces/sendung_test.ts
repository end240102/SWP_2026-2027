import { assertEquals } from "@std/assert";
import {
  PaketSendung,
  StandardBrief,
  verarbeiteVersand,
  Versandgut,
} from "./sendung.ts";

Deno.test("Vertrag erfuellt: StandardBrief wird von verarbeiteVersand akzeptiert", () => {
  const brief = new StandardBrief("BR-100", 5);
  assertEquals(brief.berechnePortoCent(), 140);
  const log = verarbeiteVersand(brief, "Prof. Graf");
  assertEquals(
    log,
    "Brief [BR-100] an Prof. Graf versendet (Porto: 140ct).",
  );
});

Deno.test("Vertrag erfuellt: PaketSendung wird von verarbeiteVersand akzeptiert", () => {
  const paket = new PaketSendung("PK-999", 2.5);
  assertEquals(paket.berechnePortoCent(), 1000); // 400 + 3*200
  const log = verarbeiteVersand(paket, "Spengergasse");
  assertEquals(
    log,
    "Paket [PK-999] (2.5kg) an Spengergasse übergeben (Porto: 1000ct).",
  );
});

Deno.test("Structural Typing: Objekt-Literal ohne 'implements' erfuellt den Vertrag", () => {
  // Kein class, kein 'implements Versandgut' - reine Struktur / Form:
  const adHocSendung: Versandgut = {
    trackingCode: "ADHOC-007",
    berechnePortoCent: () => 250,
    versende: (empfaenger: string) =>
      `Kurier [ADHOC-007] eilt direkt zu ${empfaenger}.`,
  };

  const log = verarbeiteVersand(adHocSendung, "Direktion");
  assertEquals(log, "Kurier [ADHOC-007] eilt direkt zu Direktion.");
});
