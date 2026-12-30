# Frontline – 1939–1945 / Alpha 0.2

Browserbasiertes Strategiespiel für GitHub Pages. Version 0.2 überarbeitet vor allem die **visuelle Darstellung**:

- sichtbare Hexfelder,
- klar erkennbare Geländearten,
- visualisierte Einheiten mit Symbolen und Stärkeanzeige,
- Bewegungs- und Angriffsmarkierungen,
- überarbeitete strategische Karte.

## Dateien
- `index.html` – Spielfläche und Menüs
- `style.css` – Layout, Kartenoptik, Hexfelder, Einheiten-UI
- `game.js` – Spielregeln, Strategie- und Gefechtslogik, KI, Speichern
- `ui.js` – UI-Helfer und Startlogik

## GitHub Pages
1. Repository `Frontline` öffnen.
2. Alle Dateien aus diesem Ordner ins Hauptverzeichnis des Repositories hochladen.
3. Unter **Settings → Pages** die Quelle auf **Deploy from a branch** stellen.
4. Branch **main** und Ordner **/(root)** wählen.
5. Speichern und die angezeigte URL öffnen.

## Hinweise zu Alpha 0.2
- Die Einheiten werden absichtlich als stilisierte Token mit Symbolen gerendert. Es werden keine externen Grafikdateien benötigt.
- Die taktische Karte ist stärker visualisiert als 0.1, aber noch kein vollständiger Art-Asset-Build.
- Die strategische KI ist einfach gehalten und vor allem für frühe Spieltests gedacht.
- Der Spielstand wird lokal im Browser gespeichert (`localStorage`).

## Nächste sinnvolle Ausbaustufe
- echte Sprite-Grafiken statt Symbol-Token,
- mehrere Gefechtskarten je Region,
- Nachschub und Treibstoff,
- Erfahrung / Beförderungen,
- zusätzliche Fraktionen und Kampagnen.
