# FRONTLINE 1939–1945

## Version 1.2.14 – Victory Deployment

- Nach einem gewonnenen eigenen Landangriff zeigt die animierte Ergebnisanzeige eine Truppenaufteilung mit allen überlebenden Angreifern, nationalen Einheitenminiaturen und aktueller Stärke.
- Standard: alle Überlebenden rücken vor. Jeden Verband antippen, um ihn zwischen dem eroberten Sektor und der Ausgangsgarnison zu wechseln. Schnellwahl „Alle vorrücken“ bzw. „Nur Mindestbesatzung“. Die Belegung beider Sektoren wird live angezeigt.
- Mindestens ein Boden-Kampfverband muss im eroberten Sektor bleiben; Flugzeuge und Nachschubfahrzeuge allein genügen nicht. Maximal zehn Verbände je Sektor einschließlich vorhandener Reserven. Ungültige Aufteilungen können nicht bestätigt werden.
- Die Bestätigung kostet keinen zusätzlichen Befehl und verändert weder Stärke, Munition, Treibstoff, Nachschubladung noch Erfahrung. Die offene Auswahl wird automatisch gespeichert und beim Fortsetzen wieder angezeigt. Alte Spielstände ohne Aufteilungsdaten bleiben akzeptiert.
- Verteidigungssiege, Niederlagen, KI-Angriffe, kampflose Einnahmen und Marinegefechte behalten ihren bisherigen Ablauf. Die Auswahl erscheint auch dann, wenn der gewonnene Angriff das Kapitel beendet.
- Spionage (1 Befehl, Bericht nach einer Runde), Kampfregeln, 31 Szenarien, 416 Landgefechtskarten und 15 Einheitentypen bleiben unverändert. Tutorial und Offline-Cache aktualisiert.

**Installation:** Bei Version 1.2.13 `index.html`, `sw.js` und `README.md` ersetzen. Online neu öffnen; vorher Spielstand exportieren. Ältere Versionen: vollständiges Paket verwenden.

**Tests:** JavaScript-Syntax; Regeltests für Mindestbesatzung, Kapazität, vorhandene Reserven und Verhinderung doppelter Verbände. Mobiler Chromium-Funktionstest mit Platzhaltergrafiken und simuliertem Browserspeicher: Sieganzeige, fünf überlebende Verbände, Sperre ungültiger Auswahl, Fortsetzen der gespeicherten Auswahl, korrekte Verteilung einschließlich Stärke/Munition/Treibstoff, unveränderte Befehlszahl, Spielstandvalidierung und Niederlagenanzeige. Gefechtsergebnisse wurden im Test gezielt ausgelöst; keine vollständige Kampagnensimulation, kein realer iPhone- oder Offline-Installationstest.
