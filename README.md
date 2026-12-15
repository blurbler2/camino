# Camino · Spanisch für Ecuador

v0.2.0 · Ein selbstständiger Reisekurs mit deutscher Erklärungssprache. Ohne Anzeigen, Tracker, Konto, API-Schlüssel, externe Skripte oder kostenpflichtige Funktionen. Die App ist für eine Lernende in Wien mit Vorkenntnissen in Französisch, Albanisch und Englisch geschrieben.

## Direkt starten

Öffne docs/index.html in einem aktuellen Browser. Die Datei enthält die komplette App mit allen Daten und Grafiken. Die separate Ausgabe Camino-v0.2.0.html ist eine identische Kopie. Auf Smartphones kann die Dateivorschau JavaScript blockieren. Öffne die Datei im Browser oder nutze eine HTTPS-Seite. Für die Entwicklung eignet sich ein lokaler Server.

    python3 -m http.server 8000 --bind 127.0.0.1 --directory docs

Öffne dann http://127.0.0.1:8000. Der Lernstand bleibt pro Browser und Ursprung gespeichert. Bei lokal geöffneten Dateien kann sich das Speicherverhalten unterscheiden. Für eine stabile Installation behalte die Adresse bei und exportiere regelmäßig eine Sicherung.

## Kurs

- 16.12.2026 bis einschließlich 01.02.2027, eine Lektion täglich. 48 Lektionen in acht Modulen. Das Datum ist ein Lernziel, keine Zugangsbeschränkung.
- Unter Einstellungen 25, 60 oder 90 Minuten wählen. Die Angaben sind Zeitbudgets, keine Sperren. Bei 60 Minuten zuerst fällige Karten im Zeitfenster für Wörter wiederholen. Danach neue Wörter aussprechen, eine Regel anwenden, drei Sätze zusammensetzen, eine Nachricht verstehen, den Dialog nachspielen und frei sprechen.
- Wiederhole jedes Gespräch mit eigenen Details. Nimm dich auf, höre dich an, verbessere eine Stelle und versuche es erneut. Nach je sechs Tagen die Modulprüfung ohne Vorlage versuchen. Ziel sind zwei verstandene Fragen von drei, eine Gegenfrage und ein eigener zusammenhängender Beitrag. Das ist eine Selbsteinschätzung.
- In Schritt 6 jeder Lektion gibt es einen spanischen Auftrag für einen Sprachpartner oder einen selbst gewählten Sprachchat. Er basiert auf den aktuellen Fragen. Plane zweimal pro Woche Zeit für einen spontanen Austausch ein. Die App verbindet sich nicht mit anderen Personen oder Diensten für Gespräche.
- Vom 2. bis 28. Februar täglich eine der 27 freien Sprechaufgaben. Beginne mit drei Minuten und steigere bis neun Minuten. Erste Frage anhören, spontan antworten, eigene Frage stellen, dann erst die zweite Frage öffnen.
- Unter Sprechen finden sich auch sechs Dialoge mit Verzweigungen und acht ergänzende Rollenspiele. Im verzweigten Modus entscheiden Schlüsselwörter über die Antwort. Verneinungen, Mehrdeutigkeiten und neue Formulierungen können zu unpassenden Reaktionen führen. In den geführten Dialogen vergleichst du dich selbst mit Beispielen.
- Unter Karten findest du 906 deutsch-spanische Paare aus Wörtern, Wendungen, Fragen und Antworten. Wörter werden nach Schritt 1 und Dialoge nach Schritt 5 vorgemerkt. Wähle weitere Themen selbst aus. Nochmal zeigt eine Karte am Ende der Runde. Schwer bringt sie am nächsten Tag zurück. Gewusst erhöht den Abstand über 1, 3, 7, 14, 30 und 60 Tage. Neue Runden umfassen bis zu 15 fällige Karten. Die Einstufung ist manuell.
- Wissen enthält drei Spickzettel und 17 weitere Kapitel mit Suchfunktion, acht Aussprachehilfen, Sprachvergleiche und einen Trainer für 29 Verben in drei Zeiten. Zum Drucken die gewünschten Kapitel öffnen und Auswahl drucken wählen.
- Die Übungen sind didaktische Beispiele. Preise, Fahrpläne und Orte sind keine aktuellen Reiseauskünfte. Der Kurs garantiert keine Sprachstufe. Vor allem spontanes Sprechen braucht Rückmeldung von außen.

## Audio und Daten

Die Vorlesefunktion nutzt Web Speech mit Priorität für es-EC, dann weitere spanische Stimmen. Die Stimme ist synthetisch und hängt vom Gerät ab. Stelle eine spanische Stimme im Betriebssystem bereit und teste sie in den Einstellungen. Systemstimmen können online arbeiten. Alle Hörtexte haben eine Lesealternative. Eigene Aufnahmen benötigen Mikrofonfreigabe, getUserMedia und MediaRecorder, in der Regel auf HTTPS oder localhost. Sie bleiben im Arbeitsspeicher, bis du die Ansicht wechselst. Vorher über Speichern herunterladen. Es gibt keine automatische Aussprachebewertung.

Einstellungen → Stand exportieren speichert Lernstand, Notizen und Karten als JSON ohne Audio. Import ersetzt nach Bestätigung den lokalen Stand. Export vor Gerätewechsel oder Update empfohlen. Speichername camino.ec.v2. Alte v0.1.0-Daten werden weder gelöscht noch übernommen. Texteingaben im Rollenspiel sind flüchtig. Keine Synchronisierung zwischen Geräten.

## Git und erster Push

Im ZIP sind sowohl die fertigen Dateien als auch ein vollständiges Git-Bundle mit Historie, Branch main und beiden Tags. Vor Änderungen im entpackten Verzeichnis ausführen.

    git clone camino.bundle camino-dev
    cd camino-dev
    git log --oneline --decorate
    git tag --list

Arbeite im neuen Ordner camino-dev weiter. Die Dateien daneben sind eine Momentaufnahme. Erstelle für den ersten Push ein leeres Remote ohne initiale README. Ersetze DEINNAME durch deinen GitHub-Namen.

    git remote set-url origin git@github.com:DEINNAME/camino.git
    git push -u origin main
    git push origin --tags

Alternativ HTTPS mit https://github.com/DEINNAME/camino.git verwenden. Falls v0.1.0 bereits in deinem Repository liegt, im vorhandenen Projekt mit sauberem Arbeitsbaum die Historie aus dem Bundle holen.

    git fetch /absoluter/pfad/camino.bundle main --tags
    git merge --ff-only v0.2.0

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
- build.mjs liest die Quellen und erzeugt docs/index.html sowie einen Verweis unter docs/grammatik.html. Nach Änderungen stets neu bauen. Nur vertrauenswürdige redaktionelle Inhalte einfügen. Für eine andere Kurslänge die festen Datumsgrenzen, Modulgröße und Tests anpassen. Karten-IDs beruhen auf der Reihenfolge. Bei Umsortierung oder Einfügungen eine Datenmigration einplanen.
- test.mjs führt die gebaute Anwendung mit Node und simulierten Browserobjekten aus. Es prüft Daten, Ansichten, Verzweigungen, Wiederholungslogik, Eingabeprüfung und Speicherung. Mikrofon, Druck und tatsächliche Sprachwiedergabe separat auf dem Zielgerät prüfen.

## Optional veröffentlichen

Für GitHub Pages im Repository unter Settings → Pages → Deploy from a branch den Branch main und /docs wählen. Veröffentliche nur, wenn du den Inhalt einschließlich der persönlichen Beispiele und gegebenenfalls die Repository-Historie teilen möchtest. Die App ist als lokale Datei nutzbar. Es wurde bei dieser Auslieferung kein externer Push ausgeführt.
