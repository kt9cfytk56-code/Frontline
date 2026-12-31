# Frontline 1.2 – Landscape & City Detail

13 Operationskarten (1600 × 1220) und 13 Landgefechtskarten (1848 × 1320) neu gerendert. 12 neue Gebäudemotive; kleinere strategische Siedlungen, feinere Landschaftstexturen und optisch verbundene Stadtviertel. Fünf Seekarten unverändert. Geländetypen, Ziele, Kampfregeln, Kartengrößen und Spielstandschlüssel bleiben unverändert. Die Karten sind künstlerische, schematische 2,5D-Darstellungen und keine vollständige Nachbildung des Referenzbilds.

## Update von 1.1.9
Alle drei Dateien `terrain.js`, `index.html`, `sw.js` in dasselbe GitHub-Verzeichnis hochladen (terrain.js ist neu). Die übrigen PWA-Dateien bleiben unverändert. Nach Veröffentlichung in der App auf „Version prüfen“ und Update bestätigen; Spielstand vorsorglich exportieren. Die App speichert die neue Grafikdatei für Offline-Betrieb mit im Service Worker.

Tests: Syntaxprüfung aller Skripte und Service Worker; 13 strategische, 13 taktische und fünf Seekarten in Chromium mit eingebettetem Gelände-Skript und simuliertem localStorage geöffnet, alle Feldanzahlen korrekt; keine JavaScript-Laufzeitfehler. Alle 26 Bilddateien und ihre Auflösungen geprüft. Physischer iPhone-Test, echte Service-Worker-Installation und vollständige Kampagnentests stehen aus.
