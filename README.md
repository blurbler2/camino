# Camino – Spanisch für Ecuador

Werbefreie statische Web-App. Öffne docs/index.html oder starte aus dem Projektordner einen lokalen Server mit Python 3.

    python3 -m http.server 8000 --bind 127.0.0.1 --directory docs

Öffne http://127.0.0.1:8000 im Browser. Kein Build, keine Paketinstallation und kein API-Key erforderlich.

## Git und erster Push

Im ZIP liegen die Quellen direkt lesbar und die Git-Historie separat als camino.bundle. Führe im entpackten Ordner vor eigenen Änderungen diese Befehle aus. Ersetze DEINNAME und lege zuerst ein leeres GitHub-Repository ohne README an.

    git clone camino.bundle camino-dev
    cd camino-dev
    git remote set-url origin git@github.com:DEINNAME/camino.git
    git push -u origin main
    git push origin v0.1.0

Alternativ kannst du als Remote https://github.com/DEINNAME/camino.git verwenden. Arbeite danach im Ordner camino-dev weiter. Der äußere Ordner ist nur eine Momentaufnahme. Das Bundle gehört nicht ins Repository.

## Hosting

Für GitHub Pages im öffentlichen Repository unter Settings → Pages → Deploy from a branch den Branch main und das Verzeichnis /docs wählen und speichern. Die Adresse lautet üblicherweise https://DEINNAME.github.io/camino/. Nur docs enthält öffentliche Webdateien. Für private Nutzung lokal bleiben.

## Inhalte und Entwicklung

- docs/index.html enthält Layout, SVG, Übungslogik und die Konstante data. Eine Zeile pro Gespräch. Trennzeichen | zwischen Feldern, ; zwischen Vokabeln und = zwischen den Sprachversionen. Die Reihenfolge ist Ort, Rolle, Grammatikthema, Erklärung, vier Vokabeln, Lückensatz, drei Dialogschritte und Abschluss. Pro Dialogschritt folgen Satz, Übersetzung, Aufgabe und Beispielantwort. Bei weiteren Lektionen die feste Anzahl 8 im Code und Test anpassen.
- docs/grammatik.html enthält chapters. Eine Leerzeile trennt Kapitel, die erste Zeile ist die Überschrift. Nur vertrauenswürdige redaktionelle Inhalte einfügen. Über Drucken kannst du einzelne Kapitel als PDF speichern.
- node test.mjs prüft mit Node.js 20+ die Übungen, gespeicherte Antworten, Kapitelwahl und Suche mit simulierten Browserobjekten. Sprachausgabe und Druck separat im Browser prüfen.

## Grenzen und Datenschutz

Die Dialoge sind geskriptet. Freie Antworten werden lokal zum Selbstvergleich angezeigt, nicht sprachlich beurteilt. Grammatik und Vokabeln erwarten die hinterlegte Lösung. Die Grammatik ist eine Übersicht mit ausgewählten Ausnahmen. Preise und Fahrzeiten sind Übungsbeispiele.
Fortschritt und Antworten liegen im localStorage unter camino. Zum Löschen die Websitedaten entfernen. Kein Sync zwischen Geräten oder Domains. Bei file:// kann die Speicherung je nach Browser abweichen. Die Vorlesefunktion nutzt die Web Speech API und verfügbare Systemstimmen. Je nach Gerät kann der Sprachdienst online arbeiten.
