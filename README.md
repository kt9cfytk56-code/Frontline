# FRONTLINE 1939–1945

## Version 1.2.4 – Battlefield Effects

### Neu in diesem Update
- Panzer feuern über zwei Hexfelder; auf Distanz 2 wird der berechnete Schaden um einen Punkt reduziert (mindestens 0), auch beim Gegenfeuer. KI, Zielmarkierung und Schadensprognose nutzen dieselben Regeln. Vorräte und übrige Kampfwerte unverändert.
- Flüssige Land-, Luft- und Seebewegungen entlang des berechneten legalen Weges, auch beim Gegnerzug. Die Kamera folgt gegnerischen Bewegungen bei aktivem Zoom.
- Mündungsfeuer, Geschoss- und Bombenspuren, Explosionen, Einschläge, Gegenfeuer, schwebende Schadenszahlen, Staub, Kielwasser und Torpedospuren.
- Ausgeschaltete Fahrzeuge und Schiffe hinterlassen stilisierte Wracks; schwere Treffer in Ortschaften hinterlassen bis zu drei optische Schadensstufen. Beides bleibt bis Gefechtsende sichtbar und beeinflusst weder Bewegung noch Deckung.
- Im Hauptmenü Grafikeffekte Niedrig / Hoch (Standard) / Ultra; reduzierte Bewegung des Betriebssystems wird respektiert. Vorhandene Sounds bleiben erhalten. Gegenfeuer wird passend zur zweiten Animationsphase angestoßen.
- Tutorial aktualisiert. Der letzte Treffer wird vor dem Wechsel zur Operationskarte bzw. zum Marine-Ergebnis animiert. Überspringen bleibt bestätigungspflichtig.

### Installation
`index.html`, `sw.js` und diese `README.md` auf GitHub im Hauptverzeichnis ersetzen. `terrain.js`, `sectors.js`, Manifest und Icons bleiben unverändert. In der installierten App „Version prüfen“ wählen.

**Spielstände:** Das bisherige Speicherformat bleibt kompatibel; neue rein optische Gefechtsspuren werden im laufenden Spielstand gespeichert. Sicherung empfohlen.

**Teststatus:** Syntaxprüfung, eingebettete Chromium-Mobiltests (Land- und Seebewegung, Reichweite/Distanzschaden, Wracks, Ortsmarkierungen, letzter Treffer, Grafikeinstellungen und bestätigtes KI-Überspringen) erfolgreich. Der direkte Webaufruf ist in der Testumgebung blockiert, daher wurden Dateien eingebettet und der Speicher simuliert. Ein kombinierter Test erreichte nach erfolgreichen Landtests das Zeitlimit; separate Marineprüfungen erfolgreich. Kein physischer iPhone-/Offline-/Audiotest, keine vollständige Performance- oder Siegquotenanalyse aller 208 Sektoren. Die Effekte sind stilisierte SVG-Animationen, keine neuen 3D-Modelle oder individuell animierten Fahrzeugteile.
