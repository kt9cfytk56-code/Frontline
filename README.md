# FRONTLINE 1939–1945

## Version 1.2.2 – Tactical Balance & Enemy Playback

### Neu in diesem Update
- Landgefechte: 12 statt 14 Runden. Seegefechte (16) und strategische Rundenlimits unverändert.
- Taktische Land-KI: berücksichtigt mögliche gegnerische Bewegungen und Angriffe, priorisiert Missionsziele und verteilt Bodeneinheiten auf noch nicht besetzte Ziele. Verbesserte Zielwahl, Gefahrenbewertung und Nachschubplanung ohne Zusatzressourcen.
- Sichtbare Gegnerzüge auf allen Karten: Bewegungen und Nachschub 1,5 s statt 0,75 s; Angriffe 2,5 s statt 1,05 s. Überspringen weiterhin nur nach Bestätigung.
- Bomber: maximal 4 statt 6 Munition; Angriffskraft und 30 Treibstoff unverändert.
- Tutorial, Missionshinweise und Offline-Version aktualisiert. Grafiken und Gestensteuerung unverändert.

### Installation
`index.html`, `sw.js` und diese `README.md` auf GitHub ersetzen. `terrain.js`, Manifest und Icons bleiben unverändert. In der installierten App „Version prüfen“ wählen.

**Spielstände:** kompatibel; Bombervorräte werden auf maximal 4 begrenzt. Bereits laufende Landgefechte in Runde 13 oder 14 dürfen die aktuelle Runde noch abschließen. Sicherung empfohlen.

**Teststatus:** JavaScript-Syntaxprüfung; 26 taktische KI-Vergleichsgefechte (14 Siege neue KI, 12 alte; identische Kampfregeln, standardisierte Startaufstellungen); eingebetteter Chromium-Mobiltest für Tutorial, Kampagnenstart, Landgefecht und bestätigtes Überspringen bestanden. Der direkte Datei-Aufruf war in der Testumgebung blockiert; Grafiken und Browserspeicher wurden für den Browsertest eingebettet bzw. simuliert. Verteidigervorteil bleibt zu beobachten. iPhone-/Safari-Test und tatsächliche Offline-Aktualisierung stehen aus.
