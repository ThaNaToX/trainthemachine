# Train the Machine

Trainingsplan Athletik × Krav Maga als kleine Web-App fürs Handy. Kein Server, kein Login: Die App besteht nur aus statischen Dateien.

## Was die App kann

- **Woche:** alle Trainings der Woche mit Häkchen, das heutige Training gross
- **Training:** jede Einheit mit Übungen, Sätzen, Technik-Hinweisen und Video-Links
- **Skills:** die drei Skill-Leitern mit je zehn Stufen
- **Basics:** Schlaf, Essen und Trinken zum Nachlesen
- **Bericht:** Wochenbericht, der sich als fertige Nachricht in WhatsApp öffnen lässt

## Den Plan ändern

Der ganze Plan steht in `plan.js`. Übungen, Links, Zeiten und Stufen werden nur dort angepasst. 

Bei jeder Änderung zusätzlich in `sw.js` die Nummer in `CACHE` um eins erhöhen (zum Beispiel von `v4` auf `v5`). Die App holt ihre Dateien beim Öffnen frisch vom Server, die Änderung ist also beim nächsten Start da. Eine App, die im Hintergrund offen geblieben ist, prüft beim Zurückkehren auf eine neue Nummer und lädt sich dann selbst neu. Welche Fassung auf einem Gerät läuft, steht im Bericht unter «Einstellungen».

## Online stellen mit GitHub Pages

1. Im Repository auf **Settings** und dann auf **Pages** gehen.
2. Unter **Build and deployment** als Quelle **Deploy from a branch** wählen.
3. Branch `main` und Ordner `/ (root)` wählen und speichern.
4. Nach ein bis zwei Minuten steht dort der Link zur App.

Auf dem Handy den Link öffnen und die Seite zum Startbildschirm hinzufügen. Danach startet sie wie eine App und läuft auch ohne Internet. Nur die Videos brauchen eine Verbindung.

## Daten

- Häkchen, Stufen und Berichte liegen ausschliesslich im Browser-Speicher des Geräts.
- Es wird nichts an einen Server gesendet. Der Wochenbericht verlässt das Gerät erst, wenn er in WhatsApp abgeschickt wird.
- Wird der Browser-Speicher gelöscht oder das Gerät gewechselt, sind die Häkchen weg.
- Im Code stehen keine Namen der Trainierenden und keine Telefonnummern.

## Dateien

| Datei | Inhalt |
| --- | --- |
| `index.html` | Grundgerüst der Seite |
| `plan.js` | Der Trainingsplan als Daten |
| `app.js` | Logik und Ansichten |
| `styles.css` | Gestaltung |
| `sw.js` | Offline-Betrieb |
| `manifest.webmanifest`, `icons/` | App-Name und App-Symbol |
| `fonts/` | Schriften Barlow und Barlow Condensed (SIL Open Font License, siehe `fonts/LICENSE-Barlow.txt`) |
