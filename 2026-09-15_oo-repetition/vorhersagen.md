# Vorhersagen — Aufgabe KM5-01 (Klasse, Instanz, Zustand)

> **Autor:** Alexander Endl · **Klasse:** 3AHWII · **Fach:** SWP

---

## 1. Vorhersagen

### Frage a)
> `const c = a;` — wie viele Konto-Objekte gibt es, wie viele Variablen? Gilt `c === a`?

**Antwort:**
- **Konto-Objekte im Heap:** Genau **1** Objekt. Durch `const c = a;` wird kein neues Objekt instanziiert, sondern lediglich eine neue Referenzkopie auf dasselbe bestehende Objekt im Speicher angelegt.
- **Variablen auf dem Stack:** Es gibt **2** Variablen (`a` und `c`).
- **Referenzvergleich:** `c === a` ergibt **`true`**, da der strikte Gleichheitsoperator bei Objekten in JavaScript/TypeScript die Speicheradresse (Objektidentität) vergleicht und beide Variablen auf die identische Heap-Adresse zeigen.

---

### Frage b)
> Nach `a.einzahlen(100)`: Was liefert `c.kontostand` — 500 oder 600? Warum?

**Antwort:**
- `c.kontostand` liefert **600**.
- **Begründung:** Da `a` und `c` denselben Zustand im selben Heap-Objekt teilen, mutiert die Methode `a.einzahlen(100)` den Zustand dieses einen Objekts. Da `c` dieselbe Instanz referenziert, ist die Zustandsänderung unmittelbar über `c` sichtbar.
