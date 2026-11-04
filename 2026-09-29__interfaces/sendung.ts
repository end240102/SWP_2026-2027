/**
 * Aufgabe KM5-03: Interfaces als Vertrag & Structural Typing.
 */

export interface Versandgut {
  readonly trackingCode: string;
  berechnePortoCent(): number;
  versende(empfaenger: string): string;
}

/**
 * Erste konkrete Klasse: StandardBrief.
 */
export class StandardBrief implements Versandgut {
  readonly trackingCode: string;
  private seitenAnzahl: number;

  constructor(trackingCode: string, seitenAnzahl: number) {
    if (seitenAnzahl <= 0) {
      throw new Error("Seitenanzahl muss positiv sein.");
    }
    this.trackingCode = trackingCode;
    this.seitenAnzahl = seitenAnzahl;
  }

  berechnePortoCent(): number {
    // 100 Cent Basis + 20 Cent je zusätzlicher Seite über 3 Seiten
    return 100 + Math.max(0, this.seitenAnzahl - 3) * 20;
  }

  versende(empfaenger: string): string {
    return `Brief [${this.trackingCode}] an ${empfaenger} versendet (Porto: ${this.berechnePortoCent()}ct).`;
  }
}

/**
 * Zweite konkrete Klasse: PaketSendung (mit ganz anderer interner Logik).
 */
export class PaketSendung implements Versandgut {
  readonly trackingCode: string;
  private gewichtKg: number;

  constructor(trackingCode: string, gewichtKg: number) {
    if (gewichtKg <= 0) {
      throw new Error("Gewicht muss positiv sein.");
    }
    this.trackingCode = trackingCode;
    this.gewichtKg = gewichtKg;
  }

  berechnePortoCent(): number {
    // 400 Cent Grundgebühr + 200 Cent je kg
    return 400 + Math.ceil(this.gewichtKg) * 200;
  }

  versende(empfaenger: string): string {
    return `Paket [${this.trackingCode}] (${this.gewichtKg}kg) an ${empfaenger} übergeben (Porto: ${this.berechnePortoCent()}ct).`;
  }
}

/**
 * Funktion, die ausschließlich den Vertragstyp 'Versandgut' kennt:
 */
export function verarbeiteVersand(gut: Versandgut, empfaenger: string): string {
  const porto = gut.berechnePortoCent();
  if (porto < 0) {
    throw new Error("Ungültiges Porto");
  }
  return gut.versende(empfaenger);
}
