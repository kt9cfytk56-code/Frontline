# FRONTLINE 1939–1945

## Version 1.2.5 – Larger Forces & Tactical AI

### Neu in diesem Update
- Land- und Luftverbände: bis zu **10 Einheiten je strategischem Gebiet und je Gefechtsseite** (bisher 6), also bis zu 20 Einheiten in einem Landgefecht. Rekrutierung, Gruppenverlegungen, Aufstellung, Rückkehr aus Gefechten und Spielstandsicherung berücksichtigen das neue Limit. Bestehende Startarmeen werden nicht automatisch aufgefüllt.
- Taktische Land-KI: getrennte Zielaufträge für Kampfverbände, geländekostenbasierte Wegeplanung zu Missionszielen, Unterstützung durch Artillerie und Flak, gemeinsame Angriffe auf verwundbare Gegner, Schutz wichtiger Ziele in der Schlussphase und vorsichtigere Bewertung gegnerischen Gegenfeuers. Gleiche Kampfregeln für KI und Spieler.
- Zerstörte Fahrzeuge und Schiffe verschwinden nach der Animation. Keine dauerhaften Wracks, auch nicht aus alten Spielständen. Explosionen, Schadenszahlen, flüssige Bewegungen und rein optische Ortsschäden bleiben erhalten.
- Kartengröße bleibt bei 120 Hexfeldern an Land und 176 auf See. Alle 208 Landsektoren haben 102–120 begehbare Bodenfelder, mindestens 18 freie Randfelder pro Seite und eine geprüfte 10-gegen-10-Aufstellung. Bei 20 Bodeneinheiten sind maximal ca. 19,6 % der begehbaren Felder belegt. Engpässe und Spielbalance in vollständigen Gefechten bleiben weiter zu beobachten.
- 12 Land- und 16 Seerunden, Einheitenwerte, Flottenstärken, Grafiken und Kartenbibliotheken unverändert. Tutorial aktualisiert.

### Installation
`index.html`, `sw.js` und `README.md` im GitHub-Hauptverzeichnis ersetzen. `terrain.js`, `sectors.js`, Manifest und Icons bleiben unverändert. In der installierten App „Version prüfen“ wählen.

**Spielstände:** Bisherige Land- und Seespielstände bleiben kompatibel; alte Wrackmarkierungen werden bei der nächsten Darstellung entfernt. Die Land-Spielstandsvalidierung akzeptiert nun bis zu 10 Einheiten pro Gebiet und bis zu 20 Einheiten im Gefecht. Sicherung empfohlen.

**Teststatus:** JavaScript-Syntax; eingebetteter Chromium-Mobiltest mit simuliertem Speicher: alle 208 Aufstellungen, Rekrutierungslimit, Land-Spielstandsvalidierung vor und während eines 10-gegen-10-Gefechts, 3 getrennte KI-Zielaufträge, legale KI-Pläne und vollständiger Gegnerzug, Beseitigung alter Wracks sowie Land- und Seezerstörungseffekte ohne bleibende Wracks erfolgreich; keine JavaScript-Laufzeitfehler. Keine vollständige Siegquoten-/Langzeitprüfung, kein physischer Safari-, Offline- oder Performance-Test. Die taktische Marine-KI wurde nicht verändert.
