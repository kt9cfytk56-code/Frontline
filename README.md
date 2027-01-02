# FRONTLINE 1939–1945

## Version 1.3.3 – Fighter Balance

- Aktive Jägerangriffe gegen Infanterie in Ortschaften verursachen ab 6 eigener Stärke 0–2 Schaden: 50 % für 0, 25 % für 1, 25 % für 2. Die beiden unabhängigen binären Kampfwürfe bestimmen das Ergebnis. Unter 6 Stärke bleibt die bisherige Ortsregel (0 Schaden) bestehen. Die Eingrabungsbehandlung im Ort bleibt wie bisher unverändert.
- Andere Bodenziele im Ort behalten die bisherige Regel (75 % kein Schaden, 25 % ein Schaden ab 6 Stärke; Panzer immun). Jägerangriffe außerhalb von Ortschaften, Luftkampf und Gegenfeuer unverändert.
- Automatische Flak-Abwehr bleibt garantiert bei erfüllten Bedingungen und kostet Munition. Abwehrfeuer erfolgt vor dem Angriff, sodass die verbleibende Jägerstärke maßgeblich ist. Beide Seiten und die KI-Schadensprognose nutzen dieselbe Kampfformel.
- Aufklärer-Mindestschaden gegen Flak aus 1.3.2 und sämtliche bisherigen Regeln, Karten und Spielstandstrukturen bleiben erhalten. Einheitenhinweis, Tutorial und Offline-Cache aktualisiert.

**Installation:** Bei Version 1.3.2 `index.html`, `sw.js` und `README.md` ersetzen. Online neu öffnen; vorher Spielstand exportieren. Bei älteren Versionen vollständiges Paket verwenden.

**Tests:** JavaScript-Syntax; 16.128 Jäger-Schadensfälle einschließlich Vergleich unveränderter Profile, beider Seiten, Stärke, Gelände, Eingrabung und Gegenfeuer. Acht tatsächliche Aufrufe der Angriffslogik mit kontrollierten Würfen prüfen Schaden 0/1/2 und Munitionsverbrauch. Bestehende Regeltests einschließlich Aufklärer-Mindestschaden, Panzerimmunität und automatischer Flugabwehr erneut bestanden. Kein neuer Browser-, iPhone-, Offline- oder vollständiger Gefechtstest.
