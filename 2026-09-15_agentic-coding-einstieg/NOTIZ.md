# Notiz: Agentic Coding mit opencode & AGENTS.md

> **Fach:** SWP (3AHWII) · **Lehrkraft:** Prof. Georg Ernst Graf  
> **Schüler:** Alexander Endl · **Datum:** 15.09.2026 / Nachtrag 04.11.2026  
> **Aufgabe 3:** Eingerichtete Agenten-Umgebung & AGENTS.md

---

## 1. Nachweis der Lauffähigkeit von `opencode`

Die Installation erfolgte über `npm install -g opencode-ai`. Die Ausführung in PowerShell liefert:

```powershell
PS C:\Users\xandi> opencode --version
1.19.5
```

---

## 2. Provider-Verbindung

Über den Befehl `/connect` in der TUI wurde der Provider angebunden:
- **Verbundener Provider:** GitHub / Zen & Antigravity Language Server
- **Status:** Authentifiziert und betriebsbereit
- **Modus:** Plan- und Build-Modus (Tab) für testgetriebenes Pair Programming

---

## 3. Was steuert `AGENTS.md`?

Die Datei [`../../AGENTS.md`](../AGENTS.md) im Root des Repositories ist die fundamentale Steuerzentrale für autonome Coding-Agenten:

1. **System-Prompt & Verhaltensrichtlinien:**  
   Sobald ein Agent (`opencode`, Antigravity, Claude Code) das Repository öffnet, lädt er `AGENTS.md` automatisch in seinen Kontext. Die Datei legt fest, welche Rolle der Agent einnimmt (Fach-Tutor / Pair Programmer für SWP in der 3AHWII).

2. **Technische Leitplanken & Toolchain:**  
   Sie zwingt den Agenten, Deno 2.x und TypeScript mit ESM-Imports zu nutzen und vor jedem Commit die Testsuite via `deno test` auszuführen. Der Agent darf keine ungetesteten Lösungen vorschlagen.

3. **Architektur- und Code-Standards (OOP-Paradigmen):**  
   Sie schreibt dem Agenten vor, wie Klassen in diesem Projekt aufgebaut werden müssen:
   - Strikte Kapselung (`private` Attribute, Zugriff nur über Getter)
   - Fail-Fast Invarianten mit `throw new Error(...)` im Konstruktor und in mutierenden Methoden
   - Fachliche `equals()`-Methoden statt Identitätsprüfung
   - Interfaces für Structural Typing

4. **Git-Disziplin:**  
   Sie verbietet dem Agenten monolithische Megacommits und erzwingt stattdessen atomare, thematisch getrennte Commits mit Conventional-Commit-Präfixen (`feat(3ahwii):`, `test(3ahwii):`).
