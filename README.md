# Rückmeldung (Spektron)

Formular, in dem Mitarbeiter Fehler, Auffälligkeiten, Verbesserungswünsche und Fragen zu den Büro-Apps der Suite **Spektron** (Projektzentrale, LabelKit, FotoKit, ResultKit, PlanKit, BerichtKit, LexiKit, LektorKit, GlasKit, BelegKit, SpesenKit, BüroKit, TeamKit) aufschreiben – und eine Auswertung für den Betreuer, die sich leicht mit einer KI weiterverarbeiten lässt.

**App öffnen:** https://kaspersebastian83-dot.github.io/rueckmeldung/ · aktuelle Version **1.6.1**
(Der Reiter „Auswertung“ ist für alle sichtbar. Direkt dorthin: `…/rueckmeldung/#auswertung`.)

Übersicht der Suite: [README der Projektzentrale](https://github.com/kaspersebastian83-dot/Projektzentrale#readme).

## Datenschutz in einem Satz

Die App läuft vollständig im Browser. **Rückmeldungen und Bilder werden nicht hochgeladen** – GitHub liefert nur den Programmcode (Content Security Policy mit `connect-src 'self'`). Gespeichert wird in einem Ordner auf dem Büro-Laufwerk.

## Neu in 1.6.1 (05.12.2026)

- **RundgangKit** (360°-Rundgang, Repo `rundgangkit`) steht in der Programmliste und mit Repository in der KI-Übergabe; `?app=rundgangkit` wählt es vor (so verlinkt RundgangKit 0.1.0 oben rechts).

## Neu in 1.6.0 (04.12.2026, einfacheres Layout)

Nur die Anordnung ist neu – Dateiformat, Speicherort, Dateinamen und Exporte sind unverändert.

**Rückmeldung schreiben**
- Ist das Programm gewählt (meist schon aus dem Link der App), steht statt der 18 Knöpfe eine Zeile „① LabelKit · Version … · Projekt …“ mit „anderes Programm“.
- Oben nur noch das Nötige: Programm, Was ist es, ein Satz, Was ist passiert, Bild, Wie sehr stört es. Alles Freiwillige (was du tun wolltest, Wunsch, wie oft, Projekt, Version) steht zugeklappt unter „Mehr dazu sagen“ – ein Entwurf mit Eingaben dort klappt es wieder auf.
- Kürzel steht direkt neben „Rückmeldung abschicken“; der Speicherort ist eine ruhige Zeile darunter (gelb nur, wenn etwas fehlt).
- Anrede „du“ wie in der übrigen Suite.

**Auswertung**
- Lädt beim Öffnen von selbst, wenn der Browser den Speicherort schon lesen darf (der Knopf heißt danach „Neu laden“).
- Liste links (Titel, Programm · Art · Kürzel · Datum, Status farbig, „kommt nicht weiter“ rot), der angeklickte Eintrag rechts daneben – kein Scrollen mehr unter die Tabelle.
- **Bearbeitung** (Status, Notiz, Priorität, Gruppe, Speichern) steht in einem eigenen Kasten rechts neben dem Text, auf schmalen Fenstern direkt unter dem Titel. Der Status ist ein Klick auf einen Knopf statt eine Auswahlliste.
- Bilder im Eintrag werden mit einem Klick groß.
- „Export und Auswertung mit einer KI“ (auch CSV) ist zugeklappt, bis man es braucht.

## Neu in 1.5.3 (04.12.2026, Fehlersuche Dezember, Lauf 2, G5)

- **Übung:** Während der Übung der Projektzentrale (Handbuch „Lernen durch Machen“, „Abrechnung mit BelegKit“) steht oben im Formular und in der Auswertung gelb: „Du bist gerade in der Übung – diese Rückmeldung landet im Übungsordner und kommt nicht an. Bitte erst in der Projektzentrale „Übung beenden“, dann hier schreiben.“ Erkannt wie in BüroKit 1.13.1: Es gibt im Browser den Eintrag `archiv-echt` (setzt nur die Projektzentrale) und der Archivordner liegt genau in `_Spektron-Uebung\Übung <Kürzel>`. Nur wenn die Rückmeldung wirklich dorthin ginge – mit einem selbst gewählten Ordner kommt kein Hinweis. Geprüft beim Öffnen, nach der Wahl eines Ordners, nach dem Abschicken, beim Laden der Auswertung und beim Zurückkommen ins Fenster. Gespeichert wird weiter nur dort, wo bisher; nichts wird ins echte Archiv umgeleitet. Ohne Übung ist alles wie in 1.5.2.

## Neu in 1.5.2 (02.12.2026, nach dem Sweep)

- Kürzel in Büro-Schreibweise: Nad, Ben, Ric, Ste, Dr. Ka, Luc werden unabhängig von Groß/klein, Punkt und Leerzeichen erkannt („BEN“, „dr ka“ → „Ben“, „Dr. Ka“); andere bleiben wie getippt. Ältere Dateien behalten „BEN“ – die Suche unterscheidet nicht nach Groß/klein. Ein gemerktes „BEN“ wird beim Öffnen zu „Ben“.
- Bei „Hat gut geklappt“ heißt das Pflichtfeld „Was hat gut geklappt?“ (Platzhalter, Fehlermeldung und Auswertung passend).

## Neu in 1.5.1 (02.12.2026, Sweep)

- „Weitere Rückmeldung schreiben“ belegt Programm, Version und Projekt wieder aus dem Link der App vor (vorher leer) und zeigt den Speicherort neu an.
- Hat der Browser den Zugriff auf den Speicherort nicht bekommen, sagt die Bestätigung das (vorher: „noch kein Speicherort eingerichtet“).
- „Antwort der KI übernehmen“ nimmt den ```json-Block, auch wenn die Übersicht davor [eckige Klammern] enthält; Lesefehler auf Deutsch, „Eintrag ohne ID“ statt „null“.
- „In Zwischenablage“ bestätigt sichtbar neben dem Knopf (vorher stand die Meldung im zugeklappten Bereich „Antwort der KI übernehmen“).
- Beispiel-Kürzel „Ben“ statt „SK“.

## Neu in 1.5.0 (20.11.2026, Audit Lauf 3, C15)

TeamKit, LexiKit, LektorKit und GlasKit stehen in der Programmliste (und mit Repository in der KI-Übergabe); `?app=teamkit` usw. wählt sie vor. Vorher landeten Rückmeldungen zu diesen Apps unter „Weiß ich nicht“.

## Für Mitarbeiter („Rückmeldung schreiben“)

Verlinkt aus der Projektzentrale („Weitere Apps“), dem Handbuch und SpesenKit. Die Apps übergeben, was sie wissen: `…/rueckmeldung/?app=fotokit&version=1.17.1&projekt=26.0123` belegt Programm, Version und Projekt vor (nur leere Felder; ein gespeicherter Entwurf mit eigenen Eingaben geht vor, ein Entwurf nur aus Programm/Version/Projekt nicht; unbekannte Programme werden ignoriert). Programme: `projektzentrale`, `labelkit`, `fotokit`, `resultkit`, `plankit`, `berichtkit`, `lexikit`, `lektorkit`, `glaskit`, `belegkit`, `spesenkit`, `datenarchiv`, `buerokit`, `teamkit`, `buero`, `handbuch`, `suite`, `unbekannt`. FinanzKit verlinkt bewusst **nicht** hierher: Rückmeldungen liegen im Archivordner und sind für alle im Büro lesbar – Probleme in FinanzKit gehen direkt an Basti, ohne Zahlen und Screenshots (Audit Lauf 3, C14).

1. Programm wählen, dann „Was ist es?“ (Fehler / Auffälligkeit / Verbesserungswunsch / Unklar / Hat gut geklappt).
2. Ein Satz, worum es geht, und was passiert ist oder stört. Optional: wie sehr es stört; unter „Mehr dazu sagen“: was man tun wollte, was man erwartet hat, wie oft, Projekt, Version.
3. Optional ein Screenshot (Strg+V, hineinziehen oder Datei wählen; höchstens 3, werden auf 1800 px Breite verkleinert).
4. Pflicht: Programm, Art, Titel, „Was ist passiert“ (bei Lob „Was hat gut geklappt?“), Kürzel. Der Entwurf bleibt erhalten, wenn der Tab geschlossen wird; das Kürzel wird gemerkt.

Gespeichert wird ein Eintrag als `R-<JJJJMMTT>-<HHMMSS>-<Kürzel>.json` (plus `…_bild1.png`). Jeder Eintrag ist eine eigene Datei – so überschreibt niemand einen anderen. Ist kein Ordner erreichbar, wird der Eintrag als Datei heruntergeladen, damit nichts verloren geht.

## Speicherort

1. Ein in der App gewählter Ordner („Ordner wählen …“), sonst
2. der Archivordner der Projektzentrale (gemeinsamer Browser-Speicher `mosaik-suite`, Schlüssel `archiv`) → Unterordner **`_Rückmeldungen`**. Das funktioniert ohne Einrichtung, weil alle Apps unter `kaspersebastian83-dot.github.io` denselben Speicher teilen. Die Projektzentrale erkennt Projektordner nur nach dem Muster `JJ.Nummer …` und ignoriert `_Rückmeldungen`.

Nach einem Browserneustart fragt der Browser einmal nach „Zugriff erlauben“.

## Auswertung

Reiter „Auswertung“ – lädt von selbst, sonst „Rückmeldungen laden“. Filter nach Status, Programm, Art und Stichwort; ein Klick auf eine Zeile zeigt rechts alle Angaben samt Bildern und daneben den Kasten „Bearbeitung“. Status, Priorität, Gruppe und Notiz werden direkt an der Datei gespeichert (frisch lesen → nur `bearbeitung` ändern → schreiben; die Angaben der Mitarbeiter bleiben unberührt).

Status: `neu`, `rueckfrage` (Rückfrage an den Mitarbeiter), `in-arbeit`, `erledigt`, `abgelehnt`.

### Zusammenarbeit mit einer KI

1. **Für KI exportieren (.md)** (oder „In Zwischenablage“): Datei mit Hintergrund zur Suite, Repository-Tabelle, Randbedingungen, Aufgabe, Antwortformat und allen offenen Einträgen (auf Wunsch auch erledigte).
2. Die KI antwortet mit einer kurzen Übersicht und **einem JSON-Block**:
   ```json
   [{"id":"R-20261020-212700-SK","status":"in-arbeit","prioritaet":"hoch","gruppe":"Speichern","hinweis":"Vermutlich …"}]
   ```
   Erlaubte Felder: `id` (Pflicht), `status`, `prioritaet` (`hoch`/`mittel`/`niedrig`), `gruppe`, `hinweis`.
3. „Antwort der KI übernehmen“ → einfügen → **Prüfen** (zeigt unbekannte IDs und ungültige Werte) → **Übernehmen**. Der Hinweis der KI landet in `bearbeitung.ki_hinweis`, die eigene Notiz bleibt unberührt.
4. **Als CSV (Excel)** exportiert die gefilterte Liste (Semikolon, UTF-8 mit BOM).

## Dateiformat

`format: "spektron-rueckmeldung"`, `version: 1`. Felder: `id`, `erstellt`, `von`, `app`, `art`, `dringlichkeit`, `haeufigkeit`, `titel`, `was_getan`, `was_passiert`, `erwartet_oder_wunsch`, `projekt`, `app_version`, `bilder`, `umgebung` (`browser`, `fenster`, `formular`), `bearbeitung` (`status`, `prioritaet`, `gruppe`, `notiz`, `ki_hinweis`, `geaendert`). Unbekannte Dateien im Ordner werden übersprungen und gemeldet.

## Voraussetzungen

Google Chrome oder Microsoft Edge (Ordnerzugriff). Die App ist eine einzelne Datei `index.html` ohne externe Bibliotheken; sie läuft auch lokal, dann mit eigenem Ordner statt Archivordner.

## Neue Version veröffentlichen

1. In `index.html` `APP_VERSION` erhöhen (und hier die Versionsnummer anpassen).
2. Pull Request mergen; GitHub Pages veröffentlicht `main` (Settings → Pages → Branch `main`, Ordner `/`).

## Tests

```sh
npm install --no-save playwright && npx playwright install chromium
node tests/rueckmeldung-browser.cjs chromium
```

Der Browsertest bildet den Ordner im Origin Private File System nach und prüft Pflichtfelder, Entwurf, Download-Ersatz ohne Ordner, Speichern mit Bild, Auswertung, Filter, Statusänderung, KI-Export, KI-Antwort-Übernahme und CSV. GitHub führt ihn bei jedem Pull Request und Push auf `main` aus (`.github/workflows/tests.yml`, Chromium). Echte Ordnerdialoge und die Rechteabfrage nach einem Browserneustart müssen zusätzlich am Büro-Terminal einmal praktisch geprüft werden.

## Dateien

- `index.html` – die komplette App
- `tests/rueckmeldung-browser.cjs` – Browsertest
