# FRONTLINE 1939–1945

## Version 1.2.3 – Gefechtsanimationen & Sektorauswertung

Basierend auf der vollständigen Mobile Edition 1.2.2.

### Neu
- Visuelle Effekte für tatsächliche Kampfaktionen zu Land, in der Luft und auf See: Mündungsfeuer, Projektilspuren, Einschläge, Rauch, Wasserpartikel, Bombereffekte und animierte Schadenszahlen. Gegenfeuer wird zeitversetzt dargestellt; ausgeschaltete Verbände erhalten eine kurze Zerstörungsanzeige.
- Bewegungs- und Nachschubeffekte. Gegnerische Aktionen behalten die in 1.2.2 eingeführten Pausen (1,5 s für Bewegung, 2,5 s für Beschuss). Bei bestätigtem Überspringen werden keine neuen Effekte abgespielt.
- Automatische Gefechtsauswertung mit tatsächlichem Sektornamen: erobert, verteidigt, verloren oder Angriff gescheitert. Angezeigt werden Runden und im taktischen Gefecht ausgeschaltete eigene und gegnerische Verbände. Bei Seegefechten wird das Missionsergebnis (einschließlich Unentschieden) angezeigt; angekommene Konvoischiffe zählen nicht als Verluste. Die Kampagnenkarte wird gemäß den bisherigen Regeln aktualisiert. Unbestätigte Ergebnisanzeigen bleiben im Spielstand erhalten.
- Im Hauptmenü unter Mobile Edition: Effektqualität vollständig, reduziert oder aus; lokal gespeichert. Das Systemmerkmal „Bewegung reduzieren“ wird berücksichtigt.
- Tutorial um Gefechtsfeedback erweitert. Bestehende Tutorials müssen nicht erneut absolviert werden.
- Versionskennzeichnung und Service-Worker-Cache auf 1.2.3 angehoben; das neue Effektmodul ist Teil des Offline-Pakets.

### Installation auf GitHub Pages
Die ZIP-Datei entpacken und alle Dateien auf der bisherigen Verzeichnisebene hochladen. Bei einer bestehenden Installation genügen `index.html`, `battle-fx.js` (neu), `sw.js` und `README.md`. `terrain.js`, Manifest und Icons sind identisch zur Version 1.2.2.

Auf dem iPhone die installierte Web-App mit Internetverbindung öffnen. Im Hauptmenü „Version prüfen“, anschließend bei verfügbarer Version „Neue Version installieren & neu laden“ wählen. Vor dem Update eine Spielstandsicherung exportieren.

### Kompatibilität
Die bisherigen Spielstandsschlüssel, das Backup-Format und die Kampfregeln bleiben erhalten. Effektqualität wird lokal separat gespeichert und nicht mit den Spielständen exportiert. Die 12 Landgefechtsrunden, 16 Seerunden, Bombermunition und KI aus 1.2.2 wurden nicht verändert. Karten, Szenarien und Einheiten bleiben erhalten.

### Tests
JavaScript-Syntaxprüfung für alle eingebetteten Skripte und neue/geänderte externe Skripte. Mobiler Chromium-Test (390 × 844) mit eingebetteten Originalressourcen und simuliertem Browserspeicher: Start, Tutorial, Landangriff und Gegenfeuer, vier Sektorergebnisvarianten mit Bestätigung, Seeangriff und Missionsauswertung, Abschalten der Effekte; keine JavaScript-Laufzeitfehler in diesen Testfällen. Die Ergebnisvarianten wurden mit gezielt vorbereiteten Gefechtszuständen geprüft, nicht durch vollständiges Durchspielen aller Kampagnen. Direkte lokale Browser-Navigation war in der Testumgebung blockiert; tatsächliche GitHub-Pages-Aktualisierung, Service-Worker-Offline-Installation und iPhone-/Safari-Test stehen aus.

## Vorherige Version: 1.2.2 – Tactical Balance & Enemy Playback
- Landgefechte: 12 statt 14 Runden; Seegefechte und strategische Rundenlimits unverändert.
- Verbesserte taktische Land-KI, Nachschubplanung, Zielwahl und Gefahrenbewertung.
- Gegnerbewegung/Nachschub 1,5 s, Angriffe 2,5 s. Überspringen nach Bestätigung.
- Bombermunition 4 statt 6; Angriffskraft und 30 Treibstoff unverändert.
