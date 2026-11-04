# AGENTS.md — SWP 3AHWII (2026/27)

> Schüler-Repository für Softwareentwicklung und Projektmanagement (SWP)  
> **Klasse:** 3AHWII · **Lehrkraft:** Prof. Georg Ernst Graf  
> **Schüler:** Alexander Endl  
> **Laufzeitumgebung:** Deno 2.x / TypeScript · **Test-Framework:** `@std/assert`

---

## 1. Zweck dieser Datei (`AGENTS.md`)
Diese Datei dient autonomen Coding-Agenten (wie `opencode` oder Antigravity) als primäre Projekt-Instruktion:
- **Kontext-Vorgabe:** Vermittelt dem Agenten sofort die Projektstruktur, Konventionen und Domänen.
- **Leitplanken:** Definiert strikte Programmier- und Teststandards (Fail-Fast, Kapselung, Invarianten).
- **Werkzeugkette:** Legt fest, welche CLI-Tools (`deno test`, `deno run`) zur Verifikation genutzt werden müssen.

---

## 2. Architektur & Projektstruktur
Jede Unterrichtseinheit und Hausübung liegt in einem separaten Datums-Ordner:
```text
SWP_2026-2027/
├── 2026-09-08__intro/                 # Bruch-Klasse, GGT, gemischte Darstellung, Deno-Setup
├── 2026-09-15_agentic-coding-einstieg/ # opencode Setup, Provider-Anbindung, AGENTS.md
├── 2026-09-15_oo-repetition/          # KM5-01: Tier (equals/fuettern), Konto (IBAN-Identität)
├── 2026-09-22_kapselung/              # KM5-02: Fahrzeug (Invarianten), Sparkonto (Deckung)
├── 2026-09-29__interfaces/            # KM5-03: Produkt (Comparable, Versendbar), Sendung-Vertrag
├── AGENTS.md                          # Dieses Agenten-Instruktionsfile
└── README.md                          # Repository-Übersicht
```

---

## 3. Konventionen für Coding-Agenten

### A. TypeScript & Deno
- Alle Aufgaben nutzen reines TypeScript unter **Deno** mit ESM-Imports.
- Externe Abhängigkeiten werden über JSR bezogen (`@std/assert`).
- Vor jedem Commit MUSS `deno test` im jeweiligen Aufgabenordner fehlerfrei durchlaufen:
  ```powershell
  deno test
  ```

### B. Objektorientierte Grundregeln & Kapselung
1. **Zustand schützen:** Felder sind standardmäßig `private`.
2. **Getter / Setter:** Nur explizite Getter (`get field()`). Keine Setter, die Validierungen umgehen.
3. **Fail-Fast Invarianten:** Unzulässige Zustände (z. B. `nenner === 0`, `kmStand < 0`, `betrag <= 0`) werden sofort im Konstruktor und in mutierenden Methoden mit `throw new Error(...)` abgefangen.
4. **Gleichheit (`equals`):** Klassen implementieren `equals(other: unknown): boolean` basierend auf fachlichen Identifikatoren (z. B. IBAN bei Konten, Name + Gewicht bei Tieren).
5. **Structural Typing:** Interfaces formulieren reine Verträge („was, nicht wie“).

---

## 4. Git-Disziplin
- Keine ungeprüften Generierungen committen.
- Klare, aussagekräftige Commit-Nachrichten (Conventional Commits: `feat(3ahwii): ...`, `fix(3ahwii): ...`, `docs(3ahwii): ...`).
- Keine sensiblen Daten, Tokens oder API-Schlüssel im Repository ablegen.
