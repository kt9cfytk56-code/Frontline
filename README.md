# Frontline 1.1.6 – Visible Enemy Turns

- Strategische Gegneraktionen und taktische Land-/Seeaktionen werden einzeln mit Markierungen und kurzen Pausen dargestellt. Bewegung goldfarben, Angriff rot. Statusleiste nennt die Aktion; bei Landangriffen auch Gegenfeuer.
- Überspringen ist optional und erfordert Bestätigung. Nur die Darstellung wird beschleunigt, nicht die Spielregeln. Das nächste Gefecht bzw. der nächste Gegnerzug wird wieder normal angezeigt.
- Boden und Luft sind getrennte Belegungsebenen. Pro Hexfeld darf eine Boden- und eine Lufteinheit stehen; Flugzeuge blockieren Bodentruppen nicht. Zielfelder zählen nur für Bodeneinheiten. Bei gemeinsamem Feld werden die Miniaturen versetzt verkleinert. Freie Feldfläche zum Bewegen antippen, Miniatur zur Auswahl bzw. zum Angriff.
- Speicherformat der erweiterten Karten (1.1.5) bleibt erhalten. Der Fortschritt eines laufenden Gegnerzuges wird gespeichert. Frühere Kartenstände (vor 1.1.5) sind weiterhin nicht kompatibel.
- GitHub-Update: index.html und sw.js gemeinsam ersetzen. In der installierten App im Hauptmenü die Aktualisierung prüfen. Bei Neuinstallation alle sechs App-Dateien hochladen.

Prüfung: JavaScript-Syntax; Chromium-Touch-Test für Luft-/Bodenbelegung, sichtbare Gegneraktionen in drei Modi sowie Abbruch und Bestätigung des Überspringens. Kein physischer iPhone-Test oder vollständiger Kampagnen-Balancetest.
