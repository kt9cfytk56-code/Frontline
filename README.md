# Frontline 1.1 – Mobile Edition

## Veröffentlichung auf GitHub Pages

Alle sechs App-Dateien (index.html, manifest.webmanifest, sw.js, icon-180.png, icon-192.png, icon-512.png) gemeinsam ins **Hauptverzeichnis des bestehenden Frontline-Repositories** hochladen. Die alte index.html ersetzen, die übrigen bisherigen Dateien können bleiben. Nicht das ZIP selbst hochladen. Commit changes bestätigen und das erfolgreiche Pages-Deployment abwarten. Die Seite muss über HTTPS ausgeliefert werden (GitHub Pages unterstützt das). Relative URLs erlauben auch die Nutzung als Projektseite unter /Frontline/.

## iPhone / iPad

1. Die veröffentlichte Spielseite in Safari online öffnen. Falls Spielstände vorhanden sind, nach dem Update im Hauptmenü unter Mobile Edition „Spielstand exportieren“ oder „Sicherung teilen“ wählen und die JSON-Datei in der Dateien-App sichern.
2. Teilen-Menü → Zum Home-Bildschirm → Als Web-App öffnen aktivieren (falls angeboten) → Hinzufügen.
3. Frontline über das neue Icon online öffnen. Den Startbildschirm antippen und warten, bis Mobile Edition „Offline bereit“ meldet. Der Offline-Cache enthält das Spiel mit den eingebetteten Grafiken, Briefings und Audiodaten. Historische externe Links benötigen weiterhin Internet.
4. Gegebenenfalls die JSON-Sicherung unter „Spielstand importieren“ auswählen. Safari und die Web-App können getrennte Speicher haben. Import ersetzt beide Spielstände und Toneinstellungen; vorher ggf. die aktuellen Daten sichern.
5. Flugmodus aktivieren, App vollständig schließen und erneut öffnen. Land- und Seemissionen sowie Spielstand prüfen.

## Updates

Der Service Worker verwendet eine versionierte App-Cache-Gruppe. Bei zukünftigen Releases muss VERSION in sw.js erhöht werden. Alle Dateien zusammen veröffentlichen. Im Hauptmenü „Version prüfen“ wählen; bei verfügbarer Version „Neue Version installieren & neu laden“ antippen. Vor Updates immer exportieren. Alte Caches der eigenen App werden nach Aktivierung gelöscht, Spielstände nicht. Ein bereits geöffneter anderer Tab kann noch die vorige Oberfläche enthalten; vor Updates andere Frontline-Tabs schließen.

## Grenzen & Tests

Standalone-PWA, keine native IPA/APK, keine App-Store-Veröffentlichung. Das Betriebssystem verwaltet die Statusleiste und kann Web-App-Daten bzw. Caches entfernen. Lokale Spielstände sind keine Cloud-Sicherung. Exportdateien selbst aufbewahren. Web-App-Installation, Cache und echtes Speichern auf Safari müssen praktisch getestet werden. Chromium-Navigation zum lokalen Testserver wurde durch die Testumgebung blockiert. Inline-JavaScript-Syntaxprüfung, Touch-Tests für Land- und Seemissionsstart, Export und Import mit simuliertem Browserspeicher sowie eine simulierte Service-Worker-Prüfung (Cache-Aufbau, Aktivierung, Offline-Navigation und Cache-Isolation) durchgeführt. Keine Änderung der Kampfregeln, Kampagnen, Miniaturen oder Sounds.

## Update 1.1.2
Panzer: maximal 10 Munition und 20 Treibstoff, fuer alle Nationen. Neue Panzer starten voll versorgt. Bestehende Einheiten behalten ihre aktuellen Vorräte und können regulär bis zu den neuen Grenzen versorgt werden. Für das Update einer bestehenden 1.1-Installation index.html und sw.js ersetzen.

## Balancing 1.1.2 (Testfassung)

- Land/Luft: Infanterie 8 Munition; Panzer unverändert 10/20; Artillerie 7/12; Aufklärer 7/25; Jäger 8/35; Bomber 6/30; Flugabwehr 8/12 (Munition/Treibstoff).
- See: Schlachtschiff 8/24, Kreuzer 8/28, Zerstörer 8/42, Flugzeugträger 5/28; U-Boot und Transport unverändert.
- Angriff, Verteidigung, Bewegungspunkte, Reichweite, Kosten, Nachschubregeln und Spielstandschlüssel bleiben unverändert. Vorhandene Einheiten behalten ihre aktuellen Vorräte und können durch Nachschub aufgefüllt werden.
- Dies ist eine neue Balance-Testfassung; keine abgeschlossene Kampagnen- oder Siegquotenmessung.
- Update von 1.1.1: index.html und sw.js gemeinsam im Repository ersetzen.

## Update 1.1.3
Landgefechte dauern bis zu 10 statt 9 Runden, auch beim Laden eines laufenden Gefechts. Strategische Rundenlimits, Seemissionen und Einheitenwerte bleiben unverändert. index.html und sw.js gemeinsam ersetzen.

## Update 1.1.4
- Jäger: Bodenangriffe mit festen Schadensgrenzen, Panzer nicht angreifbar.
- Taktische Land-KI bewertet legale Bewegungs- und Angriffskombinationen, Zielfelder, Gegenfeuer, Deckung und Nachschub.
- See-KI, strategische KI, Vorräte und Rundenlimits unverändert.
- Bei einem bestehenden GitHub-PWA-Stand index.html und sw.js gemeinsam ersetzen.
