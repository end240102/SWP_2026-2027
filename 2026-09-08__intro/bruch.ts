export class Bruch {
  private zähler: number;
  private nenner: number;

  constructor(zähler: number, nenner: number) {
    if (nenner === 0) {
      throw new Error("Nenner darf nicht 0 sein.");
    }

    if (zähler === 0) {
      this.zähler = 0;
      this.nenner = 1;
      return;
    }

    // Vorzeichen normieren (Nenner immer positiv)
    const vz = (zähler < 0 !== nenner < 0) ? -1 : 1;
    const absZ = Math.abs(zähler);
    const absN = Math.abs(nenner);

    // Euklidischer Algorithmus für ggT
    const teiler = Bruch.ggt(absZ, absN);

    this.zähler = vz * (absZ / teiler);
    this.nenner = absN / teiler;
  }

  private static ggt(a: number, b: number): number {
    while (b !== 0) {
      const t = b;
      b = a % b;
      a = t;
    }
    return a;
  }

  addiere(other: Bruch): Bruch {
    return new Bruch(
      this.zähler * other.nenner + other.zähler * this.nenner,
      this.nenner * other.nenner,
    );
  }

  toString(): string {
    if (this.zähler === 0) {
      return "0";
    }

    const vz = this.zähler < 0 ? "-" : "";
    const absZ = Math.abs(this.zähler);
    const absN = this.nenner;

    const ganz = Math.floor(absZ / absN);
    const rest = absZ % absN;

    if (rest === 0) {
      return `${vz}${ganz}`;
    }

    if (ganz === 0) {
      return `${vz}${rest}/${absN}`;
    }

    return `${vz}${ganz} ${rest}/${absN}`;
  }
}
