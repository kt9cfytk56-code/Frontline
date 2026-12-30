# FRONTLINE – 1939–1945 / Alpha 0.1

Eigenständiges, deutschsprachiges Browser-Strategiespiel für Touch und Maus. Keine Installation, keine Bibliotheken, kein Server und keine externen Grafikdateien erforderlich.

## GitHub Pages
1. Auf GitHub ein neues Repository erstellen, z. B. `frontline` (Public für GitHub Free).
2. ZIP entpacken und **alle Dateien im Stammverzeichnis** des Repositorys hochladen (nicht einen zusätzlichen Unterordner). `index.html`, `style.css`, `game.js` und `ui.js` müssen nebeneinander liegen.
3. Unter Settings → Pages → Build and deployment → Source: Deploy from a branch auswählen.
4. Branch `main`, Ordner `/(root)` auswählen und Save drücken.
5. GitHub zeigt nach erfolgreichem Deployment die URL unter Settings → Pages an (typisch `https://BENUTZERNAME.github.io/frontline/`).

Alternativ: `index.html` lokal im Browser öffnen; je nach Browser kann lokales Speichern bei `file://` eingeschränkt sein. Für den lokalen Test kann auch `python -m http.server 8000` im Projektordner verwendet werden.

## Spielregeln
- Wähle Polen (zł) oder Deutschland (RM). Die abstrakte Startkarte enthält acht Gebiete. Jeder Spielzug bietet zwei strategische Befehle; Geld wird zu Beginn der nächsten Runde durch kontrollierte Gebiete generiert.
- Eigenes Gebiet auswählen und einen verbundenen Nachbarn antippen: Eigene Verbände werden verlegt, leere gegnerische Regionen übernommen; besetzte gegnerische Regionen führen zu einem taktischen Gefecht. Maximal sechs Einheiten je Region.
- Rekrutieren kostet Geld, aber keinen strategischen Befehl. Verstärken kostet 50 Einheiten der Landeswährung und erhöht die Stärke aller Einheiten des Verbandes um bis zu 3.
- Im Gefecht auf 42 Hexfeldern hat jede Einheit pro Runde eine Bewegung und einen Angriff. Grüne Punkte zeigen erreichbare Felder, rote Umrandungen angreifbare Gegner. Gelände beeinflusst Bewegung und Schutz. Die KI führt anschließend ihre Aktionen aus.
- Gefechtssieg: gegnerische Einheiten ausschalten oder nach sieben Runden mehr Einheiten in der Zielzone (Mitte und Nachbarfelder) haben. Gleichstand: Verteidiger gewinnt. Überlebende und Schäden werden auf die strategische Karte übertragen. Keine freien Plätze beim Rückzug bedeuten, dass übrige Verbände aus der Kampagne ausscheiden.
- Deutschland muss am Ende von Runde 8 Warschau und Łódź kontrollieren. Polen muss Warschau und mindestens vier Gebiete halten. Vollständiger Verlust aller Gebiete beendet die Mission vorzeitig. Ein Verteidigungsgefecht gegen die strategische KI beendet nach seiner Auflösung die laufende strategische Runde.
- Lokaler automatischer Spielstand im Browser, auch mitten im Gefecht. Neues Spiel überschreibt ihn. Keine Cloud-Synchronisierung.

## Umfang / Grenzen
Historisch gerahmtes, spielerisch stark vereinfachtes Testszenario September 1939. Die acht Spielregionen, ihre Verbindungen, Einheitenausstattung, Preise und Missionsziele sind Spielentwürfe, keine Rekonstruktion historischer Grenzen, Truppen oder Gefechte. Die Karte ist schematisch; die vollständige Kampagne, die sowjetische Intervention, weitere Fraktionen, Treibstoff, Nachschub, Forschung, Flugzeuge und Multiplayer fehlen in 0.1. Die 2,5D-Darstellung nutzt gezeichnete SVG-Kacheln und Miniaturen statt 3D-Modelle. Keine NS-Symbole, keine Zivilziele. Historischer Kontext: https://encyclopedia.ushmm.org/content/de/article/invasion-of-poland-fall-1939

## Dateien
- `index.html` – Grundgerüst und Menü
- `style.css` – responsives Layout und Spieloberfläche
- `game.js` – Spielregeln, KI, Datenmodelle
- `ui.js` – Karte, Touch-Bedienung und Speicherung
- `tests/game.test.js` – automatisierte Regeltests, ausführbar mit `node --test tests/game.test.js`
- `.nojekyll` – statische Veröffentlichung ohne Jekyll-Verarbeitung

GitHub-Dokumentation: https://docs.github.com/de/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
