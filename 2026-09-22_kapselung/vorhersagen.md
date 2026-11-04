# Vorhersagen — Aufgabe KM5-02 (Kapselung & Invarianten)

> **Autor:** Alexander Endl · **Klasse:** 3AHWII · **Fach:** SWP

---

## 1. Vorhersagen

### Frage a)
> Bei welchem Feld schlägt `deno check` auf `k.kontostand = -1` fehl: `public` oder `private`? Was passiert jeweils zur **Laufzeit**?

**Antwort:**
- **Kompilierzeit (`deno check`):**  
  `deno check` schlägt nur bei **`private`** fehl (`Property 'kontostand' is private and only accessible within class 'Konto'`). Bei `public` kompiliert die Zuweisung fehlerfrei.
- **Laufzeit:**  
  - Da TypeScript-Typen zur Laufzeit vollständig zu reinem JavaScript weggestrippt werden (Type Erasure), existieren normale TypeScript-`private`-Felder zur Laufzeit technisch als gewöhnliche Properties (sofern nicht die ECMAScript `#private`-Syntax genutzt wird).
  - Bei `public` wird `k.kontostand = -1` ungehindert ausgeführt und zerstört die Invariante.
  - Nur wenn die Klasse Kapselung mit echten Zugriffsmethoden (Methoden/Setter mit Fail-Fast `throw`) erzwingt, wird die Invariante auch zur Laufzeit geschützt.

---

### Frage b)
> Der Konstruktor wirft bei negativem Startwert. Wie viele Objekte existieren nach `new Konto(-5)` — null oder ein halbfertiges?

**Antwort:**
- **Genau null (kein Objekt).**
- **Begründung:** Wirft der Konstruktor während seiner Ausführung eine Exception (`throw new Error(...)`), wird die Instanziierung abgebrochen. Die Objekterzeugung wird nicht abgeschlossen, es wird keine Objektreferenz zurückgegeben und die Zuweisung an eine Variable findet nicht statt. Etwaige unvollständige Speicherfragmente werden unmittelbar vom Garbage Collector freigegeben.
