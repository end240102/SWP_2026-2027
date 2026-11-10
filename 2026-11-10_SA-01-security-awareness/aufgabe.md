# Aufgabe — SA-01: Fünf Hacks, ein Muster

**Mitarbeit:** Die drei Beispiele sind Teil deiner Mitarbeitsnote. Die
Reihenfolge ist aufsteigend: Beispiel 1 ist Kernübung, Beispiel 2 ein
Selbsttest, Beispiel 3 Transfer auf eine neue Situation. Abgabe nach
Vorgabe deiner Lehrperson.

---

## Beispiel 1: Kernübung — eine CDN-Einbindung härten

Gegeben ist diese (bewusst verwundbare) Seite:

```html
<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title>Werkzeugkasten</title>
</head>
<body>
  <h1>Werkzeugkasten</h1>
  <!-- lädt den neuesten Stand von einem fremden Host -->
  <script src="https://cdn.example.com/werkzeug/latest.js"></script>
</body>
</html>
```

**1a)** Erkläre in zwei Sätzen, warum diese Zeile dieselbe Schwachstelle
reproduziert, die Polymarket zum Verhängnis wurde. Nenne dabei das Wort,
das der Video-Autor dafür benutzt.

**Antwort:**  
Das Skript lädt mit `latest.js` unkontrolliert den aktuellen Stand eines externen Servers nach, wodurch bei einer Übernahme der fremden Domain oder des CDN sofort manipulierte Bytes im Kontext der eigenen Seite ausgeführt werden. Der Autor nennt diesen Angriffsvektor eine **Supply-Chain-Attack** (Lieferkettenangriff).

**1b)** Erstelle lokal eine Datei `werkzeug.js` mit genau diesem Inhalt:

```js
console.log("werkzeug 1.0.0 geladen");
```

Berechne den SRI-Hash und notiere ihn:

```sh
openssl dgst -sha384 -binary werkzeug.js | openssl base64 -A
```

**Antwort:**  
```text
sha384-BNJpYWlfOzAoLKfafJIivKKpGb15JEcniAc49xsbAw46VBvw0ly1S1JtoHdwWif0
```

**1c)** Ändere die Seite so, dass sie gehärtet ist: exakte Version im Pfad
(`werkzeug-1.0.0.js`), `integrity`-Attribut mit deinem Hash aus 1b),
`crossorigin="anonymous"`.

**Antwort:**  
```html
<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title>Werkzeugkasten</title>
</head>
<body>
  <h1>Werkzeugkasten</h1>
  <script src="https://cdn.example.com/werkzeug-1.0.0.js"
          integrity="sha384-BNJpYWlfOzAoLKfafJIivKKpGb15JEcniAc49xsbAw46VBvw0ly1S1JtoHdwWif0"
          crossorigin="anonymous"></script>
</body>
</html>
```

**1d)** Ändere danach in `werkzeug.js` ein einziges Zeichen (z. B. den
Punkt) und lade die Seite. Beschreibe, was der Browser macht, und notiere
die Meldung aus der Konsole, die den Block begründet.

**Antwort:**  
Der Browser berechnet beim Laden den Hash der ankommenden Datei, stellt eine Abweichung fest und verweigert die Ausführung des Skripts vollständig.  
Konsolenmeldung:  
```text
Failed to find a valid digest in the 'integrity' attribute for resource 'https://cdn.example.com/werkzeug-1.0.0.js' with computed SHA-384 integrity '...'. The resource has been blocked.
```

**1e)** Deno-Anteil: Schreibe ein Skript `lesen.ts`, das

```ts
const text = await Deno.readTextFile("lesen.ts");
console.log(text.length, "Zeichen gelesen");
```

enthält. Führe es dreimal aus — ohne Flag, mit `--allow-read`, mit
`--allow-all` — und notiere für jeden Lauf die Ausgabe bzw. Fehlermeldung.
Erkläre in einem Satz, warum `--allow-all` die protective Grenze aufhebt.

**Antwort:**  
1. Lauf (`deno run lesen.ts`):  
```text
error: Uncaught (in promise) NotCapable: Requires read access to "lesen.ts", run again with the --allow-read flag
```
2. Lauf (`deno run --allow-read lesen.ts`):  
```text
95 Zeichen gelesen
```
3. Lauf (`deno run --allow-all lesen.ts`):  
```text
95 Zeichen gelesen
```
Erklärung: Das Flag `--allow-all` deaktiviert Denos Sandbox vollständig und gewährt dem Code uneingeschränkten Zugriff auf Dateisystem, Netzwerk und Umgebungsvariablen.

---

## Beispiel 2: Selbsttest im Wissensüberprüfungs-Format

**Anleitung:** Zu jeder Aussage: zutreffend ankreuzen oder leer lassen.
**0 bis 4 Aussagen können richtig sein.** Falsch angekreuzte kosten Punkte,
korrekt leere bringen Punkte. Die Musterlösung steht am Ende — zuerst
selbst lösen.

Aussagen zur Lektion:

1. [X] SRI verhindert, dass eine nachgeladene Datei mit geänderten Bytes ausgeführt wird.
2. [ ] SRI schützt auch die HTML-Seite selbst vor Manipulation.
3. [ ] Ein Hash ist eine Verschlüsselung, die man zurückrechnen kann.
4. [X] `curl -fsSL URL | bash` führt fremden Text ohne Prüfschritt als Code aus.
5. [ ] HTTPS hätte den Polymarket-Angriff verhindert, weil die Verbindung verschlüsselt war.
6. [X] Ein Deployment-Token ist eine Fähigkeit, meist ohne zweiten Faktor.
7. [ ] Ein 4-Augen-Prinzip bei großen Beträgen wäre bei Binance laut Video Bürokratie gewesen, die nichts gebracht hätte.
8. [ ] Hardware-Wallets machen den Lieferweg zum Kunden trustworthy.

---

## Beispiel 3: Transfer — eine neue Angriffskette rekonstruieren

Lies den fiktiven Vorfall:

> Eine Firma für Lagerlogistik nutzt eine Open-Source-Bibliothek „packline"
> zur Routenplanung. Eine Mitarbeiterin sucht im Web nach „packline
> documentation" und klickt auf die erste Anzeige; die Seite sieht der
> offiziellen täuschend ähnlich und bietet ein „Setup-Tool" an, das sie auf
> ihrem Arbeitslaptop ausführt. Das Tool liest `~/.config/packline/token`
> — ein CI-Deploy-Token mit Schreibrecht auf das Produktions-Repository —
> und lädt ihn zu einem externen Server. Drei Tage später erscheint im
> Produktions-Repository ein Commit, der eine kleine Bibliothek nachlädt;
> sie läuft in allen Lager-Containern und schickt Bestelldaten an eine
> fremde Adresse. Es gibt keine Regel, dass Deploy-Commits von einer zweiten
> Person freigegeben werden.

**3a)** Trage die Kette in eine Tabelle ein (Zeilen: Schritt 1 bis 5):
Was passierte, und welche Kontrolle fehlte an dieser Stelle? Orientiere
dich am Muster der Lektion (Tabelle „vom Laptop zu sechs Milliarden").

**Antwort:**  

| Schritt | Was passierte? | Welche Kontrolle fehlte? |
| :---: | :--- | :--- |
| **1** | Klick auf eine gefälschte Werbeanzeige (Malvertising) | Domain-Prüfung / Truststore (kein Ad-Blocker, keine Prüfung der echten URL) |
| **2** | Ausführung des heruntergeladenen Setup-Tools auf dem Laptop | Least Privilege & Sandbox (ungeprüfte Binary läuft nativ mit Benutzerrechten) |
| **3** | Tool stiehlt den lokalen CI-Deploy-Token aus `~/.config/` | Least Privilege & Secret Storage (Produktions-Token unverschlüsselt lokal gespeichert) |
| **4** | Angreifer pusht Schadcode direkt ins Produktions-Repository | 4-Augen-Prinzip (keine Branch Protection, keine Review-Pflicht für Deploys) |
| **5** | Container laden externe Bibliothek ungesichert nach und exfiltrieren Daten | Pinnen / SRI & Egress-Filter (kein Hash-Pinning, unbeschränkter Container-Netzwerkverkehr) |

**3b)** Benenne für **jeden** der fünf Schritte die fehlende Kontrolle in
einem Satz — verwende dabei die Begriffe aus der Gegenmaßnahmen-Tabelle
(pinnen/SRI, Prüfschritt, Least Privilege, 4-Augen-Prinzip, Truststore).

**Antwort:**  
- **Schritt 1:** Es fehlte ein **Prüfschritt / Truststore**, um die Herkunft der Domain vor dem Download abzugleichen.  
- **Schritt 2:** Es fehlte das Prinzip des **Least Privilege**, da das Tool unbeschränkten Zugriff auf das System erhielt.  
- **Schritt 3:** Es fehlte das **Least Privilege** beim Schlüsselmanagement, wodurch langlebige Produktionsrechte lokal im Klartext lagen.  
- **Schritt 4:** Es fehlte das **4-Augen-Prinzip**, um direkte Commits nach Produktion durch eine zweite Person gegenprüfen zu lassen.  
- **Schritt 5:** Es fehlte das **Pinnen / SRI**, um dynamisch nachgeladene Bibliotheken kryptographisch an feste Hashes zu binden.

**3c)** Deine Firma bittet dich um **drei konkrete Maßnahmen**, die diese
Kette brechen würden. Je Maßnahme: eine Zeile *was* und eine Zeile
*warum sie genau an dieser Stelle greift*. Eine der drei Maßnahmen muss
das 4-Augen-Prinzip sein.

**Antwort:**  
1. **4-Augen-Prinzip für Produktions-Commits:**  
   *Was:* Geschützte Branches (`main`) mit verpflichtender Freigabe durch eine zweite Person vor jedem Merge/Deploy.  
   *Warum:* Verhindert, dass ein einzelner gestohlener Token unbemerkt manipulierten Code ausrollen kann.  
2. **Least Privilege bei Deploy-Tokens:**  
   *Was:* Abschaffung lokaler langlebiger CI-Token zugunsten kurzlebiger OIDC-Pipeline-Token mit Hardware-2FA.  
   *Warum:* Angreifer können auf kompromittierten Entwickler-Laptops keine gültigen Produktionsschlüssel abgreifen.  
3. **Pinnen und SRI / Vendoring von Abhängigkeiten:**  
   *Was:* Alle Bibliotheken mit fester Version und SHA-Hash einbinden oder direkt im Repository festlegen (Vendoring).  
   *Warum:* Blockiert das unbemerkte Nachladen fremder oder nachträglich veränderter Pakete in Containern.

**3d)** Beurteilung in zwei Sätzen: Wäre in diesem Szenario ein KI-Werkzeug
als Prüfer („scan this: does it send anything off my computer?") eine
hinreichende Kontrolle? Begründe mit der Grenze aus der Lektion.

**Antwort:**  
Nein, ein KI-Werkzeug ist keine hinreichende Kontrolle, da LLMs probabilistisch arbeiten und durch Code-Verschleierung (Obfuskation) oder Prompt Injection leicht getäuscht werden können. Wirkliche Sicherheit erfordert deterministische Schranken wie kryptographische Hashes (SRI), strikte Sandbox-Rechte und das 4-Augen-Prinzip.
