/**
 * Sparkonto — Beispielklasse für KM5-02 (Kapselung & 2 Invarianten).
 * 
 * Invariante 1: Guthaben ist stets nicht-negativ (guthabenCent >= 0, keine Überziehung).
 * Invariante 2: Transaktionsbeträge müssen strikt positiv sein (betragCent > 0).
 */
export class Sparkonto {
  readonly iban: string;
  private guthabenCent: number;

  constructor(iban: string, startGuthabenCent: number) {
    if (!iban || iban.trim().length === 0) {
      throw new Error("IBAN darf nicht leer sein.");
    }
    // Invariante 1 fail-fast im Konstruktor:
    if (startGuthabenCent < 0) {
      throw new Error(
        `Invariante 1 verletzt: Startguthaben darf nicht negativ sein (erhalten: ${startGuthabenCent}).`,
      );
    }

    this.iban = iban;
    this.guthabenCent = startGuthabenCent;
  }

  get guthaben(): number {
    return this.guthabenCent;
  }

  einzahlen(betragCent: number): void {
    // Invariante 2 prüfen:
    if (betragCent <= 0) {
      throw new Error(
        `Invariante 2 verletzt: Einzahlungsbetrag muss strikt positiv sein (erhalten: ${betragCent}).`,
      );
    }
    this.guthabenCent += betragCent;
  }

  auszahlen(betragCent: number): void {
    // Invariante 2 prüfen:
    if (betragCent <= 0) {
      throw new Error(
        `Invariante 2 verletzt: Auszahlungsbetrag muss strikt positiv sein (erhalten: ${betragCent}).`,
      );
    }
    // Invariante 1 prüfen (Deckung):
    if (this.guthabenCent - betragCent < 0) {
      throw new Error(
        `Invariante 1 verletzt: Keine Überziehung erlaubt. Auszahlung von ${betragCent} Cent übersteigt Guthaben von ${this.guthabenCent} Cent.`,
      );
    }
    this.guthabenCent -= betragCent;
  }

  equals(other: unknown): boolean {
    if (!(other instanceof Sparkonto)) {
      return false;
    }
    return this.iban === other.iban;
  }
}
