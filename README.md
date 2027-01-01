# FRONTLINE 1939–1945

## Version 1.2.7 – Gefechtsergebnisse (Hotfix)

- Animierte Sieg-/Niederlagenanzeige nach Landgefechten mit Sektor, Gebietsstatus, Zielfeldstand und überlebenden eigenen Verbänden.
- Anzeige auch beim Kapitelabschluss sowie nach Seegefechten (inkl. Unentschieden).
- Letzter Treffer bleibt sichtbar; Ergebnis wird erst mit „Weiter“ bestätigt. Unbestätigte Ergebnisse werden gespeichert.
- Tutorial angepasst. Pak, mobile Versorgung, KI, Kampfwerte, Karten und Effekte aus 1.2.6 bleiben erhalten.

**Installation:** `index.html`, `sw.js`, `README.md` ersetzen. Andere Dateien bleiben gleich. App online öffnen, Version prüfen und Aktualisierung bestätigen. Alte Spielstände bleiben strukturell kompatibel; Sicherung empfohlen.

**Tests:** JavaScript-Syntax; vorbereitete Land- und Seegefechte mit Sieg/Niederlage; Land-Endtreffer mit Animationsabschluss vor Ergebnisdialog; Bestätigung und Rückkehr zur Karte im mobilen Chromium-Test ohne Laufzeitfehler. Testumgebung mit eingebetteten Skripten und simuliertem Speicher (lokale Navigation blockiert). Kapitelabschluss, Unentschieden, Wiederaufnahme unbestätigter Ergebnisse und echtes iPhone-/Offline-Update noch nicht separat praktisch geprüft.
