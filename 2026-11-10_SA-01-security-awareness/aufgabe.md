# Aufgabe — SA-01: Fünf Hacks, ein Muster

> **Name:** Alexander Endl · **Klasse:** 3AHWII · **Datum:** 10.11.2026  
> **Fach:** Softwareentwicklung (SWP) · **Lehrkraft:** Prof. Georg Ernst Graf  
> **Status:** Vollständig gelöst & verifiziert

---

## Beispiel 1: Kernübung — eine CDN-Einbindung härten

### 1a) Erklärung & Begriff
Die Zeile `<script src="https://cdn.example.com/werkzeug/latest.js"></script>` bindet dynamisch den jeweils neuesten Stand eines externen Hosts ein. Dadurch entsteht ein **Supply-Chain-Angriff** (Lieferkettenangriff / CDN-Hijacking): Übernimmt ein Angreifer die fremde Domain oder das CDN (wie bei DebugBear im Polymarket-Fall), liefert derselbe Hostname unbemerkt manipulierten Code aus. Der Browser führt diesen Code im Kontext der eigenen Seite ohne Sandbox aus. HTTPS schützt hierbei lediglich die Transportverschlüsselung, nicht die Integrität oder Vertrauenswürdigkeit des Inhalts.

### 1b) Lokale Datei `werkzeug.js` & SRI-Hash-Berechnung

Inhalt von `werkzeug.js`:
```js
console.log("werkzeug 1.0.0 geladen");
```

Berechnung des SRI-Hashes via OpenSSL / PowerShell:
```sh
openssl dgst -sha384 -binary werkzeug.js | openssl base64 -A
```
*Berechneter Hash:*
```text
sha384-BNJpYWlfOzAoLKfafJIivKKpGb15JEcniAc49xsbAw46VBvw0ly1S1JtoHdwWif0
```

### 1c) Gehärtete Einbindung in `index.html`

```html
<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title>Werkzeugkasten (Gehärtet)</title>
  <!-- Gehärtete Einbindung: exakte Version, berechneter SRI-Hash, crossorigin -->
  <script src="https://cdn.example.com/werkzeug-1.0.0.js"
          integrity="sha384-BNJpYWlfOzAoLKfafJIivKKpGb15JEcniAc49xsbAw46VBvw0ly1S1JtoHdwWif0"
          crossorigin="anonymous"></script>
</head>
<body>
  <h1>Werkzeugkasten</h1>
  <p>Status: Gehärtet mit Subresource Integrity (SRI).</p>
</body>
</html>
```

### 1d) Verhalten bei Manipulation (geändertes Byte in `werkzeug.js`)
Wird auch nur ein einziges Zeichen in `werkzeug.js` verändert (z. B. der Punkt entfernt), berechnet der Browser beim Laden einen abweichenden Hash und **blockiert die Ausführung des Skripts vollständig**.

*Browser-Konsolenmeldung:*
```text
Failed to find a valid digest in the 'integrity' attribute for resource 'https://cdn.example.com/werkzeug-1.0.0.js' with computed SHA-384 integrity '...'. The resource has been blocked.
```

### 1e) Deno-Anteil: Berechtigungsmodell (`lesen.ts`)

Inhalt von `lesen.ts`:
```ts
const text = await Deno.readTextFile("lesen.ts");
console.log(text.length, "Zeichen gelesen");
```

#### Beobachtete Ausgaben bei 3 Testläufen:

1. **Ohne Flag (`deno run lesen.ts`):**
   ```text
   error: Uncaught (in promise) NotCapable: Requires read access to "lesen.ts", run again with the --allow-read flag
   ```
2. **Mit `--allow-read` (`deno run --allow-read lesen.ts`):**
   ```text
   95 Zeichen gelesen
   ```
3. **Mit `--allow-all` (`deno run --allow-all lesen.ts`):**
   ```text
   95 Zeichen gelesen
   ```

*Begründung zu `--allow-all`:*  
Das Flag `--allow-all` hebelt das Least-Privilege-Sicherheitsmodell von Deno vollständig aus, da es dem ausgeführten Skript schrankenlosen Zugriff auf Dateisystem, Netzwerk, Umgebungsvariablen und Subprozesse gewährt – womit die Sandbox-Schutzgrenze neutralisiert wird.

---

## Beispiel 2: Selbsttest im Wissensüberprüfungs-Format (WÜP)

> **Anleitung:** Zutreffende Aussagen sind mit **[X]** markiert, unzutreffende mit **[ ]**.

1. **[X] SRI verhindert, dass eine nachgeladene Datei mit geänderten Bytes ausgeführt wird.**  
   *Korrekt:* Der Browser vergleicht den Hash der empfangenen Bytes mit dem Attribut und blockiert bei jeglicher Abweichung.
2. **[ ] SRI schützt auch die HTML-Seite selbst vor Manipulation.**  
   *Falsch:* SRI schützt nur die nachgeladene Ressource; manipuliert der Angreifer das HTML selbst, greift SRI nicht.
3. **[ ] Ein Hash ist eine Verschlüsselung, die man zurückrechnen kann.**  
   *Falsch:* Ein Hash ist eine Einweg-Prüfsumme (Fingerabdruck); der Originalinhalt kann nicht zurückgerechnet werden.
4. **[X] `curl -fsSL URL | bash` führt fremden Text ohne Prüfschritt als Code aus.**  
   *Korrekt:* Die Shell führt den gestreamten Text direkt mit vollen Benutzerrechten aus, ohne vorherige Integritätsprüfung.
5. **[ ] HTTPS hätte den Polymarket-Angriff verhindert, weil die Verbindung verschlüsselt war.**  
   *Falsch:* HTTPS sichert nur den Übertragungsweg (Transport). Das TLS-Zertifikat war gültig, aber der Server lieferte schädlichen Code.
6. **[X] Ein Deployment-Token ist eine Fähigkeit, meist ohne zweiten Faktor.**  
   *Korrekt:* Der Token autorisiert direkte Produktions-Deploys typischerweise ohne weitere Mensch-in-the-Loop-Freigabe.
7. **[ ] Ein 4-Augen-Prinzip bei großen Beträgen wäre bei Binance laut Video Bürokratie gewesen, die nichts gebracht hätte.**  
   *Falsch:* Genau dieses 4-Augen-Prinzip fehlte und hätte den unautorisierten Abzug von Milliarden wirksam verhindert.
8. **[ ] Hardware-Wallets machen den Lieferweg zum Kunden trustworthy.**  
   *Falsch:* Der Ledger-Angriff manipulierte Geräte physisch während des Versands; die Hardware schützt nicht vor modifizierten Lieferketten.

---

## Beispiel 3: Transfer — eine neue Angriffskette rekonstruieren

### 3a) Tabelle der Angriffskette (Schritte 1 bis 5)

| Schritt | Was passierte? | Welche Kontrolle fehlte an dieser Stelle? |
| :---: | :--- | :--- |
| **1** | Mitarbeiterin sucht nach Dokumentation und klickt auf eine bösartige gesponserte Anzeige (Malvertising). | **Truststore / Domain-Verifikation:** Fehlende Überprüfung der echten Hersteller-Domain sowie fehlende Ad-Blocker/DNS-Filter auf Entwicklungsgeräten. |
| **2** | Mitarbeiterin führt das manipulierte „Setup-Tool“ lokal auf ihrem Arbeitslaptop aus. | **Least Privilege & Prüfschritt:** Fehlende Sandbox-Isolation (VM/Container) und ungesicherte Ausführung fremder Binaries ohne Signaturprüfung. |
| **3** | Das Tool liest `~/.config/packline/token` (unverschlüsselter Produktions-CI-Token) und lädt ihn exfiltriert hoch. | **Least Privilege & Secret Storage:** Speicherung langlebiger Produktionsgeheimnisse im Klartext im Benutzerverzeichnis statt kurzlebiger Token (OIDC) oder Hardware-Tokens. |
| **4** | Angreifer nutzt den Token, um direkt bösartigen Code ins Produktions-Repository einzuschleusen. | **4-Augen-Prinzip:** Keine geschützten Release-Branches (`main`), fehlende Pflicht zur Freigabe (Pull Request Approval) durch einen zweiten Entwickler. |
| **5** | Produktions-Lagercontainer laden zur Laufzeit eine fremde Bibliothek ungesichert nach und funken Bestelldaten ab. | **Pinnen / SRI & Egress-Filtering:** Dynamisches Nachladen ohne feste Version und Hash-Bindung sowie unbeschränkter Outbound-Netzwerkverkehr der Container. |

### 3b) Fehlende Kontrolle je Schritt (Fachbegriffe)

1. **Schritt 1:** Es fehlte ein **Prüfschritt / Truststore** zur Verifikation der Authentizität der Domain vor dem Download.
2. **Schritt 2:** Es fehlte das Prinzip des **Least Privilege**, da fremder Code unbeschränkt mit den Rechten der angemeldeten Benutzerin ausgeführt wurde.
3. **Schritt 3:** Es fehlte das **Least Privilege** beim Geheimnis-Management; langlebige Schreibrechte auf Produktion gehören nicht in lokale Konfigurationsdateien.
4. **Schritt 4:** Es fehlte das **4-Augen-Prinzip**, sodass ein einzelnes kompromittiertes Token ohne menschliche Gegenprüfung Code nach Produktion bringen konnte.
5. **Schritt 5:** Es fehlte das **Pinnen / SRI** zur Sicherung extern nachgeladener Bibliotheken gegen unbemerkte Byte-Modifikationen.

### 3c) Drei konkrete Gegenmaßnahmen

1. **4-Augen-Prinzip für Produktions-Releases:**
   - *Was:* Branch Protection Rules für `main`/Produktion etablieren: Jeder Commit bzw. jedes Deployment erfordert zwingend das Review und die Freigabe von mindestens zwei Personen.
   - *Warum:* Selbst bei gestohlenem CI-Token kann kein schädlicher Code ungesehen in Produktion gelangen.
2. **Least Privilege & Token-Härtung:**
   - *Was:* Lokale Klartext-Deploy-Tokens abschaffen und durch kurzlebige, signierte CI/CD-Pipelines (z. B. GitHub Actions OIDC) mit Hardware-2FA (FIDO2) ersetzen.
   - *Warum:* Ein Angreifer findet auf einem kompromittierten Laptop keine wiederverwendbaren Produktionsschlüssel mehr vor.
3. **Pinnen & SRI / Vendoring von Abhängigkeiten:**
   - *Was:* Alle externen Abhängigkeiten mit exakten Versionsnummern und kryptographischen Hashes pinnen oder direkt im Repository fest mitspeichern (Vendoring).
   - *Warum:* Container führen ausschließlich überprüfte, unveränderliche Binärbestände aus und blockieren unerwartete externe Nachladevorgänge.

### 3d) Beurteilung: KI-Werkzeug als Prüfer
Ein KI-Werkzeug („scan this: does it send anything off my computer?“) ist **keine hinreichende Sicherheitskontrolle**.  
*Begründung:* LLMs arbeiten heuristisch/probabilistisch und lassen sich durch Verschleierungstechniken (Obfuskation, dynamisches Laden, Time-Bombs, Prompt Injection im Code) zuverlässig umgehen. Echte Sicherheit basiert auf deterministischen, mathematisch beweisbaren Schranken wie kryptographischen Hashes (SRI), strikten Sandbox-Restriktionen und organisatorischen Kontrollen (4-Augen-Prinzip).

---

## 4. Übersicht der 9 Quiz-Blöcke aus `lesson.html`

| Quiz | Thema | Korrekte Kernantworten |
| :--- | :--- | :--- |
| **1. Das Muster** | Gemeinsamkeiten der Fälle | Fremder Baustein ungeprüft übernommen; Kontrolle fehlte an Vertrauensstelle. |
| **2. SRI & CDN** | Subresource Integrity | Browser vergleicht Hash und blockiert bei Abweichung; HTTPS schützt nur den Transport, nicht den Inhalt; gehärtet: Version + `integrity` + `crossorigin`. |
| **3. Anzeige & Installer** | `curl \| bash` & Ads | Shell führt Text sofort mit User-Rechten aus; Ads stehen über organischen Treffern und täuschen Originale vor. |
| **4. Testprogramm & Rechte** | Berechtigungen & Deno | Code erbt Nutzerrechte; Deno startet per Default restriktiv (`--allow-all` hebt Schutz auf). |
| **5. Token & 4-Augen** | Deployments & Krypto | Token verleiht direkte Produktionsrechte ohne 2FA; 4-Augen-Prinzip hätte Binance-Schaden verhindert; zentraler Freeze widerspricht Krypto-Versprechen. |
| **6. Hardware-Wallet** | Vertrauensgrenzen | Ledger-Angriff erfolgte auf dem Lieferweg; Schutz durch Kauf beim Hersteller und Seed-Erzeugung am Gerät. |
| **7. Zertifikate & Entropie** | Krypto-Schlüssel | Privater Schlüssel muss geheim bleiben; bei minimaler Entropie aus Public Key ableitbar; Truststores brauchen Wochen für Updates. |
| **8. Gegenmaßnahmen** | Best Practices | Exakte Version + SRI + `crossorigin` (oder Vendoring); fremde Testprogramme isolieren/melden; Vertrauen durch Prüfung ersetzen. |
| **9. Fehlbilder** | Trugschlüsse | **Alle 4 Aussagen sind FALSCH:** Weder Wallets, noch CAs, noch HTTPS noch Hashes bieten pauschalen Vertrauensschutz. |
