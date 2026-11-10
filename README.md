# SWP_2026-2027 — Softwareentwicklung & Projektmanagement

> **Schüler:** Alexander Endl · **Klasse:** 3AHWII  
> **Lehrkraft:** Prof. Georg Ernst Graf · **Schuljahr:** 2026/27  
> **Technologie-Stack:** Deno 2.x, TypeScript, ESM, `@std/assert`

---

## Übersicht der Unterrichtseinheiten & Aufgaben

| Datum / Ordner | Thema / Inhalt | Status |
| :--- | :--- | :---: |
| [`2026-09-08__intro/`](./2026-09-08__intro/) | **Aufgabe 1: Bruch-Klasse** — GGT (Euklid), automatische Kürzung, gemischte Bruchdarstellung (`toString`), Nenner-0-Exception (`assertThrows`). | [x] 7/7 Tests |
| [`2026-09-15_agentic-coding-einstieg/`](./2026-09-15_agentic-coding-einstieg/) | **Aufgabe 3: Agentic Coding** — Einrichtung `opencode` (v1.19.5), Provider-Verbindung, `AGENTS.md`-Konfiguration und Dokumentation. | [x] Abgeschlossen |
| [`2026-09-15_oo-repetition/`](./2026-09-15_oo-repetition/) | **Aufgabe 2 & KM5-01** — `Tier` (`equals`, `fuettern`), `Konto` (Identität über IBAN, Vorhersagen Stack/Heap & Referenzsemantik). | [x] 10/10 Tests |
| [`2026-09-22_kapselung/`](./2026-09-22_kapselung/) | **Aufgabe 4 & KM5-02** — `Fahrzeug` (kmStand-Schutz, Geschwindigkeitsgrenzen), `Sparkonto` mit 2 Invarianten (Guthaben ≥ 0, Betrag > 0) & Vorhersagen. | [x] 12/12 Tests |
| [`2026-09-29__interfaces/`](./2026-09-29__interfaces/) | **Aufgabe 5 & KM5-03** — `Produkt` (`Comparable`, `Versendbar`), eigener Vertrag `Versandgut` (`StandardBrief`, `PaketSendung`, Structural Typing) & Vorhersagen. | [x] 11/11 Tests |
| [`2026-11-10_SA-01-security-awareness/`](./2026-11-10_SA-01-security-awareness/) | **SA-01: Security Awareness** — Fünf Hacks, ein Muster. Kernübung (SRI, Deno-Sandbox), Wissensüberprüfung & Transfer. | [x] Vollständig |

---

## Ausführung der Tests

Im jeweiligen Ordner:
```powershell
deno test
```
Alle 40 Tests über das gesamte Repository sind grün.
