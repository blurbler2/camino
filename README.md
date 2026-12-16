# Camino · Spanisch für Ecuador

v0.4.0 · Ein selbstständiger Reisekurs mit deutscher Erklärungssprache. Ohne Anzeigen, Tracker, Konto, API-Schlüssel, externe Skripte oder kostenpflichtige Funktionen. Die App ist für eine Lernende in Wien mit Vorkenntnissen in Französisch, Albanisch und Englisch geschrieben.

## Direkt starten

Öffne docs/index.html in einem aktuellen Browser. Die Datei enthält die komplette App mit allen Daten und Grafiken. Auf Smartphones kann die Dateivorschau JavaScript blockieren. Öffne die Datei im Browser oder nutze eine HTTPS-Seite. Für die Entwicklung eignet sich ein lokaler Server.

    python3 -m http.server 8000 --bind 127.0.0.1 --directory docs

Öffne dann http://127.0.0.1:8000. Der Lernstand bleibt pro Browser und Ursprung gespeichert. Bei lokal geöffneten Dateien kann sich das Speicherverhalten unterscheiden. Für eine stabile Installation behalte die Adresse bei und exportiere regelmäßig eine Sicherung.

## Kurs

- 16.12.2026 bis einschließlich 01.02.2027, eine Lektion täglich. 48 Lektionen in acht Modulen. Das Datum ist ein Lernziel, keine Zugangsbeschränkung.
- Unter Einstellungen 25, 60 oder 90 Minuten wählen. Die Angaben sind Zeitbudgets, keine Sperren. Bei 60 Minuten zuerst fällige Karten im Zeitfenster für Wörter wiederholen. Danach neue Wörter aussprechen, eine Regel anwenden, drei Sätze zusammensetzen, eine Nachricht verstehen, den Dialog nachspielen und frei sprechen.
- Wiederhole jedes Gespräch mit eigenen Details. Nimm dich auf, höre dich an, verbessere eine Stelle und versuche es erneut. Nach je sechs Tagen die Modulprüfung ohne Vorlage versuchen. Ziel sind zwei verstandene Fragen von drei, eine Gegenfrage und ein eigener zusammenhängender Beitrag. Das ist eine Selbsteinschätzung.
- In Schritt 6 jeder Lektion gibt es einen spanischen Auftrag für einen Sprachpartner oder einen selbst gewählten Sprachchat. Er basiert auf den aktuellen Fragen. Plane zweimal pro Woche Zeit für einen spontanen Austausch ein. Die App verbindet sich nicht mit anderen Personen oder Diensten für Gespräche.
- Vom 2. bis 28. Februar täglich eine der 27 freien Sprechaufgaben. Beginne mit drei Minuten und steigere bis neun Minuten. Erste Frage anhören, spontan antworten, eigene Frage stellen, dann erst die zweite Frage öffnen.
- Unter Sprechen finden sich auch sechs Dialoge mit Verzweigungen und acht ergänzende Rollenspiele. Im verzweigten Modus entscheiden Schlüsselwörter über die Antwort. Verneinungen, Mehrdeutigkeiten und neue Formulierungen können zu unpassenden Reaktionen führen. In den geführten Dialogen vergleichst du dich selbst mit Beispielen.
- Unter Karten findest du 906 Kurskarten, 208 zusätzliche Pressebegriffe und 48 Begriffe aus dem Hörlabor, insgesamt 1.162 Karten aus Wörtern, Wendungen, Fragen und Antworten. Wörter werden nach Schritt 1 und Dialoge nach Schritt 5 vorgemerkt. Wähle weitere Themen selbst aus. Nochmal zeigt eine Karte am Ende der Runde. Schwer bringt sie am nächsten Tag zurück. Gewusst erhöht den Abstand über 1, 3, 7, 14, 30 und 60 Tage. Neue Runden umfassen bis zu 15 fällige Karten. Die Einstufung ist manuell.
- Wissen enthält drei Spickzettel und 17 weitere Kapitel mit Suchfunktion, acht Aussprachehilfen, Sprachvergleiche und einen Trainer für 29 Verben in drei Zeiten. Zum Drucken die gewünschten Kapitel öffnen und Auswahl drucken wählen.
- Im Hörlabor unter Hören warten 24 kurze Hörstücke, je drei pro Modul. Du hörst zuerst auf den Sinn, beantwortest zwei Fragen, schreibst danach einen Satz als Diktat und sprichst den Text zuletzt im Schatten nach. Die Diktatprüfung vergleicht Wörter und Akzente und zeigt fehlende oder abweichende Stellen an.
- Die Übungen sind didaktische Beispiele. Preise, Fahrpläne und Orte sind keine aktuellen Reiseauskünfte. Der Kurs garantiert keine Sprachstufe. Vor allem spontanes Sprechen braucht Rückmeldung von außen.

## Audio und Daten

Die Vorlesefunktion nutzt Web Speech mit Priorität für es-EC, dann weitere spanische Stimmen. Die Stimme ist synthetisch und hängt vom Gerät ab. Stelle eine spanische Stimme im Betriebssystem bereit und teste sie in den Einstellungen. Systemstimmen können online arbeiten. Alle Hörtexte haben eine Lesealternative. Eigene Aufnahmen benötigen Mikrofonfreigabe, getUserMedia und MediaRecorder, in der Regel auf HTTPS oder localhost. Sie bleiben im Arbeitsspeicher, bis du die Ansicht wechselst. Vorher über Speichern herunterladen. Es gibt keine automatische Aussprachebewertung.

Einstellungen → Stand exportieren speichert Lernstand, Notizen und Karten als JSON ohne Audio. Import ersetzt nach Bestätigung den lokalen Stand. Export vor Gerätewechsel oder Update empfohlen. Speichername camino.ec.v2. Alte v0.1.0-Daten werden weder gelöscht noch übernommen. Texteingaben im Rollenspiel sind flüchtig. Keine Synchronisierung zwischen Geräten.

## Hörlabor

Unter **Hören** findest du 24 Hörstücke aus acht Modulen, jeweils passend zum Wortschatz und zur Grammatik des Kurses. Jedes Hörstück hat drei Schritte:

1. **Verstehen**: Höre den Text ganz oder langsam und beantworte zwei Fragen. Das Skript und die Übersetzung bleiben eingeklappt, bis du sie öffnen möchtest.
2. **Diktat**: Höre einen Satz und schreibe ihn auf. Die Prüfung vergleicht Wort für Wort. Sie unterscheidet richtige Wörter, fehlende oder zusätzliche Wörter und reine Akzentfehler, zeigt den besten Prozentwert und speichert ihn. Satzzeichen werden ignoriert.
3. **Nachsprechen**: Höre den Text noch einmal, sprich rhythmisch mit, nimm dich im Sprechstudio auf und notiere eine Stelle für das nächste Mal. Die Wörter des Hörstücks werden als Lernkarten in den Stapel aufgenommen.

Die Texte werden über die spanische Systemstimme vorgelesen. Die langsame Wiedergabe senkt das Tempo zusätzlich. Es gibt keine automatische Aussprachebewertung. Auf „Heute“, in der Kursübersicht und im Hörverständnis-Schritt jeder Lektion findest du Verweise auf das Hörlabor. Der Fortschritt wird zusammen mit dem Lernstand gespeichert; ältere Exporte ohne Hörlabor-Daten bleiben importierbar.

## GitHub Pages und tägliche Nachrichten

1. Erstelle ein leeres GitHub-Repository mit dem Standardbranch `main`. Falls du die App öffentlich machst, beachte die persönlichen Beispiele mit Vornamen, Wohnort und Sprachen im Kurs und in der Historie. Lernstände und Aufnahmen sind nicht Teil des Projekts.
2. Lade das Projekt mit dem Git-Bundle hoch, wie im nächsten Abschnitt beschrieben. Die versteckte Datei `.github/workflows/pages.yml` gehört ins Repository.
3. Wähle im Repository unter **Settings → Pages → Build and deployment → Source** die Option **GitHub Actions**. Die alte Einstellung „Deploy from a branch“ würde nur die eingecheckte Ausgabe anzeigen.
4. Öffne **Actions → Camino Pages → Run workflow**, wähle `main` und starte den Lauf. Falls beim ersten Push Pages noch deaktiviert war, ist dieser Schritt besonders wichtig. Im Job `deploy` erscheint die URL der Site. Öffne dort **Heute → Zur Ausgabe** oder hänge `#noticias` an die Startadresse an.

Der Workflow läuft außerdem täglich um 05:17 UTC und nach einem Push auf main. Pull Requests prüfen den lokalen Stand ohne Netzwerkabruf der Feeds und ohne Deployment. Nur der Deploy-Job erhält Schreibzugriff auf Pages. Keine eigenen Secrets, keine Git-Schreibrechte und keine Datenbank erforderlich. Der Workflow lädt den geprüften Ordner docs als Pages-Artefakt hoch. Es gibt keine täglichen Git-Commits. Die ZIP-Datei, die heruntergeladene HTML-Datei und die Quellen im Repository behalten deshalb ihren jeweiligen Stand.

### So funktioniert Noticias

Öffne in den Modulen 6 bis 8 die Nachrichtenübung. Alternativ kannst du jede Ausgabe auf allen drei Stufen über Heute oder Karten aufrufen.

| Modul | Übung |
| --- | --- |
| 6 · Lektionen 31–36 | Bedeutung im Kontext wählen und die Nachricht in einem Satz wiedergeben |
| 7 · Lektionen 37–42 | Tatsächliche Wortform in die Überschrift einsetzen und den Inhalt wiedergeben |
| 8 · Lektionen 43–48 | Grundform mit Artikel bzw. Infinitiv nennen, Quelle lesen und Stellung beziehen |

Die Ausgabe enthält kurze Titelausschnitte und Links zu [El Universo](https://www.eluniverso.com/rss/) und [EL PAÍS](https://elpais.com/info/rss/). Einzelne Artikel können kostenpflichtig sein. Die Feeds umfassen Ecuador, Mexiko, Kolumbien, Chile, Argentinien, Spanien und überregionale Themen. Die Regionalausgabe kann auch über andere Länder berichten.

`scripts/news.py` liest RSS mit Python 3.11+ und filtert Artikel der letzten fünf Tage. Pro Feed werden bis zu zwei Meldungen mit jeweils bis zu drei unterschiedlichen Lernbegriffen ausgewählt. Die Auswahl bevorzugt junge und regionale Beiträge. Doppelte URLs, Titel und bereits verwendete Begriffe werden übersprungen. Nur kurze Ausschnitte mit maximal zwölf Wörtern werden übernommen. `src/edition.json` ist der lokale Stand. `node build.mjs` bettet ihn in die statische App ein. Die App ruft selbst keine Feeds ab.

Die Übersetzungen stammen aus `src/news-words.txt`. Nur dort erfasste Wörter und Varianten werden erkannt. Das System übersetzt keine unbekannten Wörter und kann Mehrdeutigkeiten übersehen. Neue Einträge unten anfügen, damit Karten-IDs stabil bleiben. Das Format ist Thema|Grundform|Deutsch|Variante1,Variante2. Bei Änderungen der Gesamtzahl die Tests anpassen. Die 906 bisherigen Karten behalten ihre IDs. Die Auswahl unter **Karten → Noticias · Aktuelle Ausgabe** wechselt automatisch. Persönlich gespeicherte Karten und Lernintervalle bleiben bestehen.

Bei Ausfall einzelner Feeds meldet die CI eine Warnung. Sind weniger als drei passende Meldungen aus mindestens zwei Ausgaben verfügbar, schlägt der manuelle oder zeitgesteuerte Lauf vor dem Deployment fehl. Die bisherige Site bleibt online. Beim Code-Push darf in diesem Fall die mitgelieferte Ausgabe verwendet werden. Die App markiert Ausgaben nach 48 Stunden als Archivstand.

Nachrichten lokal aktualisieren und testen, im Projektordner mit Python und Node.js ohne zusätzliche Pakete:

    python3 scripts/news.py
    python3 -m unittest discover -s scripts -p 'test_*.py'
    node build.mjs
    node test.mjs

[GitHub-Dokumentation zu Pages mit Actions](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

## Git und erster Push

Im ZIP sind sowohl die fertigen Dateien als auch ein vollständiges Git-Bundle mit Historie, Branch main und allen drei Tags. Vor Änderungen im entpackten Verzeichnis ausführen.

    git clone camino.bundle camino-dev
    cd camino-dev
    git log --oneline --decorate
    git tag --list

Arbeite im neuen Ordner camino-dev weiter. Die Dateien daneben sind eine Momentaufnahme. Erstelle für den ersten Push ein leeres Remote ohne initiale README. Ersetze DEINNAME durch deinen GitHub-Namen.

    git remote set-url origin git@github.com:DEINNAME/camino.git
    git push -u origin main
    git push origin --tags

Alternativ HTTPS mit https://github.com/DEINNAME/camino.git verwenden. Falls v0.1.0, v0.2.0 oder v0.3.0 bereits in deinem Repository liegt, im vorhandenen Projekt mit sauberem Arbeitsbaum die Historie aus dem Bundle holen.

    git fetch /absoluter/pfad/camino.bundle main --tags
    git merge --ff-only v0.4.0

## Entwicklung und Tests

Node.js 20 oder neuer. Keine npm-Installation nötig.

    node build.mjs
    node test.mjs
    git diff --stat

- src/template.html, src/style.css, src/quito.svg für Layout und Illustration
- src/app.js für Navigation, Übungen, Audio, Karten und Datenexport
- src/scenes.js für Gesprächsverzweigungen mit Schlüsselwörtern
- src/lessons.txt je Lektion acht Zeilen mit einer Leerzeile zwischen Lektionen. Zeile 1 Titel, Thema und Regel. Zeilen 2 bis 4 Frage und Antwort jeweils mit Übersetzung. Zeile 5 Wortpaare. Zeile 6 Lückensatz, korrekte Antwort, zwei Ablenker. Zeile 7 Hörtext, Übersetzung, Frage, korrekte Antwort und zwei Ablenker. Zeile 8 Sprechauftrag. Felder mit | trennen, Wortpaare mit Semikolon und Gleichheitszeichen.
- src/field.txt für die 27 Zusatzaufgaben, src/words.txt für Themenwortschatz, src/extra.txt für Zusatzdialoge, src/reference.txt für das Handbuch
- src/listening.txt für die 24 Hörstücke. Jeder Block hat sechs Zeilen und wird durch eine Leerzeile getrennt: Titel|Modul|Hörfokus, spanischer Text, deutsche Übersetzung, Diktatsatz, zwei Fragen als Frage|richtige Antwort|zwei Ablenker mit Semikolon getrennt, Wortpaare als es=de mit Semikolon getrennt. Die Wörter werden nach dem Presseglossar angehängt, damit bestehende Karten-IDs stabil bleiben.
- src/listening.js für Hörlabor, Verständnisfragen, Diktatvergleich und Fortschritt. Nach Änderungen an der Gesamtzahl die Tests anpassen; der Stand enthält derzeit 1.162 Karten.
- build.mjs liest die Quellen und erzeugt docs/index.html sowie einen Verweis unter docs/grammatik.html. Nach Änderungen stets neu bauen. Nur vertrauenswürdige redaktionelle Inhalte einfügen. Für eine andere Kurslänge die festen Datumsgrenzen, Modulgröße und Tests anpassen. Karten-IDs beruhen auf der Reihenfolge. Bei Umsortierung oder Einfügungen eine Datenmigration einplanen.
- test.mjs führt die gebaute Anwendung mit Node und simulierten Browserobjekten aus. Es prüft Daten, Ansichten, Verzweigungen, Wiederholungslogik, Hörlabor und Diktatvergleich, Eingabeprüfung und Speicherung. Mikrofon, Druck und tatsächliche Sprachwiedergabe separat auf dem Zielgerät prüfen.

## KI-Hinweis

Code, Lektionen, Dialoge, Übungen, Übersetzungen und Hörtexte dieses Projekts wurden überwiegend mit Unterstützung generativer KI erstellt. Solche Inhalte können sachlich falsch, unvollständig oder sprachlich unnatürlich sein. Prüfe sie vor dem Lernen; für Prüfungen und verbindliche Auskünfte gilt die Rückmeldung einer Lehrkraft. Die App enthält zur Laufzeit keine KI-Funktionen und sendet keine Eingaben an KI-Dienste. Die Vorlesefunktion nutzt synthetische Systemstimmen des Geräts, siehe Audio und Daten. Nachrichtenübersetzungen stammen aus dem lokalen Glossar, Titelausschnitte aus den verlinkten RSS-Quellen. Derselbe Hinweis steht in der App unter Einstellungen.

## Lizenz

- Quellcode: MIT, siehe `LICENSE`.
- Lerninhalte (Lektionen, Dialoge, Übungen, Hörtexte, Übersetzungen, Handbuch, Grafiken): CC BY-SA 4.0, siehe `LICENSE-CONTENT` und <https://creativecommons.org/licenses/by-sa/4.0/deed.de>.
- Nachrichtenausschnitte und Links aus den RSS-Feeds (`src/edition.json`, `docs/index.html`) sind nicht Teil der Lizenz und verbleiben bei den jeweiligen Verlagen.
- Die Lizenzen berühren keine Persönlichkeitsrechte oder Datenschutzpflichten. Vor einem öffentlichen Repository persönliche Beispiele mit Vornamen, Wohnort und Sprachen im Kurs und in der Historie anonymisieren.
