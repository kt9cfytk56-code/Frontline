# FRONTLINE 1939–1945

## Version 1.2.9 – Air Balance & Selection

- Bomber: Grundangriff 5 statt 6, weiterhin 4 Bomben, 36 Treibstoff und 6 BP. Bombenabwurf nur über einem gegnerischen Bodenziel auf demselben Hexfeld. Geländeabhängige Schadensgrenzen, bei voller Stärke z. B. Panzer im Freien 3–4, im Wald 1–2, Infanterie im Ort 0–1 (vor Abwehrfeuer und weiteren Modifikatoren).
- Flak schützt eigene Bodentruppen auf benachbarten Feldern, sofern das angreifende Flugzeug in Reichweite ist. Maximal eine Batterie feuert vor dem Luftangriff (1 Munition). Wird das Flugzeug abgeschossen, entfällt der Bodenschaden. Auch ein abgefangener Angriff verbraucht eine Bombenladung bzw. Munition.
- KI plant Bombenabwürfe über dem Ziel, bewertet Abwehrfeuer und positioniert Flak bevorzugt in der Nähe gefährdeter Verbände.
- Erneutes Antippen einer ausgewählten Land-, Luft- oder Marineeinheit hebt die Auswahl samt Bewegungs- und Angriffsmarkierungen auf. Auch ein Tipp auf die freie Fläche ihres eigenen Hexfeldes wählt ab. Beim Bomber auf die gegnerische Bodeneinheit tippen, um absichtlich anzugreifen.
- Tutorial und Offline-Cache angepasst. 31 Szenarien und 416 Landgefechtskarten aus 1.2.8 bleiben erhalten.

**Installation:** Bei bereits installierter 1.2.8 `index.html`, `sw.js` und `README.md` ersetzen. Übrige Dateien unverändert. Online öffnen und Update bestätigen. Spielstandstruktur unverändert; vorher Sicherung exportieren. Bei älteren Versionen das vollständige Paket verwenden.

**Tests:** JavaScript-Syntax; 42 Gelände-/Zielkombinationen; Überflug, Zielmarkierung, KI-Angriffsplanung, Munitionsverbrauch, Schutzradius, tödliches Abwehrfeuer, Auswahl/Abwahl an Land und auf See geprüft. Mobiler Chromium-Test (mit Platzhalterbildern und simuliertem Browserspeicher) für Land-/Luftauswahl, Überflug und Bombenabwurf unter Flak-Abwehr ohne Laufzeitfehler bestanden. Keine vollständigen Kampagnen-, Siegquoten-, iPhone- oder Offline-Installationstests durchgeführt. Die Kampagnenerweiterung 1.2.8 bleibt im Übrigen Teststand.
