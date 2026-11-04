# Vorhersagen — Aufgabe KM5-03 (Interfaces als Vertrag)

> **Autor:** Alexander Endl · **Klasse:** 3AHWII · **Fach:** SWP

---

## 1. Vorhersagen

### Frage a)
> Eine Klasse schreibt `implements Verzinsbar`, vergisst aber `jahresZins()`. Kompiliert das — und wo meckert TypeScript?

**Antwort:**
- **Kompiliert nicht.** `deno check` bzw. der TypeScript-Compiler bricht mit einem Typfehler ab.
- **Wo meckert TypeScript:** Der Fehler wird direkt an der **Klassendeklaration** (beim Klassennamen bzw. der `implements`-Klausel) angezeigt:
  `Class 'Konto' incorrectly implements interface 'Verzinsbar'. Property 'jahresZins' is missing in type 'Konto' but required in type 'Verzinsbar'.`

---

### Frage b)
> Ein Objekt mit `jahresZins`, aber ohne `implements`, wird einer Variablen vom Typ `Verzinsbar` zugewiesen. Erlaubt oder nicht — und warum?

**Antwort:**
- **Erlaubt!** Der TypeScript-Compiler akzeptiert die Zuweisung ohne Fehlermeldung.
- **Begründung (Structural Typing / Duck Typing):**  
  TypeScript arbeitet mit einem strukturellen Typensystem („wenn es wie eine Ente quakt, ist es eine Ente“). Für die Zuweisungskompatibilität ist ausschließlich die **Form (Struktur)** des Objekts relevant — also das Vorhandensein der geforderten Felder und Methodensignaturen mit passenden Typen. Die explizite Nennung von `implements` ist in TypeScript nur eine optionale Entwickler-Zusicherung bei Klassendefinitionen, aber keine zwingende Voraussetzung für die Typkompatibilität zur Compile-Zeit.
