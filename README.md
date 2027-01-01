# FRONTLINE 1939–1945

## Version 1.2.8 – Campaign Expansion (Testversion)

- 26 statt 13 Landkapitel, insgesamt 31 Szenarien einschließlich der fünf unveränderten Seemissionen.
- 13 neue Kapitel: Mława, Tomaszów Lubelski, Gembloux, Abbeville, Smolensk, Moskau, Operation Bagration, Weichsel–Oder, Operation Cobra, Operation Market Garden, Aachen, Hürtgenwald und Ruhrkessel.
- Hürtgenwald (Herbst 1944) für Deutschland und USA; Ziele Vossenack und Schmidt. Dichte Wälder, Höhen, kleine Orte und Kalltal als regional inspirierte Landschaft.
- 13 zusätzliche Operationskarten mit je 16 Gebieten und 208 neue, dauerhaft zugeordnete Gefechtslayouts mit je 120 Hexfeldern und drei Zielen. Insgesamt 416 Landgefechtskarten. Grafiken aus vorhandenen gemalten Assets neu zusammengesetzt; geografisch schematisch, keine exakten historischen Rekonstruktionen.
- Schriftliche Einsatzbesprechungen für beide Seiten der neuen Kapitel; Tutorial, Menü, Importvalidierung und Offline-Cache angepasst. Balancing und KI-Regeln aus 1.2.7 bleiben erhalten.

**Installation:** `index.html`, `sectors.js`, `sw.js` und `README.md` gemeinsam ersetzen. Die `terrain.js`, Icons und das Manifest bleiben unverändert. Online öffnen, Version prüfen, Update bestätigen. Vorher sichern. Alte Kapitel-IDs und Speicherstruktur bleiben erhalten; ein alter Spielstand setzt am aktuellen Kapitel fort und kann neu eingefügte frühere Kapitel überspringen. Für den vollständigen neuen Verlauf eine neue Kampagne starten. Import und Kampagnenübergänge noch nicht im Browser verifiziert.

**Tests:** JavaScript-Syntax aller eingebetteten Skripte und aktualisierten JS-Dateien bestanden. 416 unterschiedliche Layouts, alle 208 neuen Karten mit verbundenen begehbaren Feldern, drei erreichbaren Zielen und mindestens zehn Startfeldern je Seite geprüft. Alle 208 neuen SVG-Karten aus der echten Kartenbibliothek erfolgreich erzeugt. Routen und Grafikanordnung geprüft. Mobile Browsertests erreichten ein Zeitlimit; vollständige Kampagnen, Sieg-/Niederlagenübergänge, Import, statistisches Balancing, iPhone-Performance und Offline-Aktualisierung sind noch nicht verifiziert.

Historischer Hintergrund: [US Army – Hürtgen Forest](https://achh.army.mil/history/book-wwii-huertgenforest-battleforgermany/), [Army Historical Foundation – Aachen](https://armyhistory.org/aachen-the-battle-for-charlemagnes-city-september-october-1944/), [Cambridge – Operation Bagration](https://www.cambridge.org/core/books/abs/cambridge-companion-to-nazi-soviet-war/operation-bagration-1944/EB2BE416E95A0722E625140C9FBD0F27).
