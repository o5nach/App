# Vers & Vergleich

Lern-App für den **Gedichtvergleich zur Literatur um 1800** (Aufklärung, Sturm und Drang, Weimarer Klassik, Romantik) – für Schülerinnen und Schüler der Kursstufe 2 in Baden-Württemberg.

## Funktionen

- **Werkstatt** – Schritt für Schritt zum fertigen Gedichtvergleich (Aufgabe, Basissatz, Deutungshypothese, Analyse, Überleitung, Vergleichstabelle, Epochenbezug, Schluss). Basissatz-Vorschläge, Formulierungsbausteine zum Einfügen, automatisches Speichern und ein **Text-Check**, der typische Bewertungskriterien prüft (Präsens, Zitate mit Versangabe, Stilmittel mit Wirkung, Vergleichswörter, lyrisches Ich ≠ Autor, Fachsprache, Epochenbezug …).
- **Gedichte** – 22 gemeinfreie Originalgedichte von der Aufklärung bis zur Romantik (Lessing, Klopstock, Claudius, Goethe, Schiller, Hölderlin, Novalis, Brentano, Eichendorff) mit Verszählung, Form, Deutungsansatz und markierbaren Schlüsselstellen; eigenes Gedicht einfügen mit automatischer Versnummerierung und Reimschema.
- **Musteraufsatz** – kommentierter Schüleraufsatz (Goethe „An den Mond“ / Kunert „Mondnacht“) mit Randkommentaren, Versmarkierung und Text-Check.
- **Videos** – ausgewählte YouTube-Erklärvideos zu Gedichtvergleich, Epochen, Metrum, Stilmitteln und einzelnen Gedichten.
- **Vergleichspaare** – 12 typische Paare mit Beispielaufgabe, Gemeinsamkeiten, Unterschiedstabelle und Vergleichsthese; per Klick in die Werkstatt übernehmen.
- **Epochen** – Zeitleiste, Steckbriefe und Vergleichstabelle: Aufklärung, Sturm und Drang, Klassik, Romantik.
- **Stilmittel** – 33 Stilmittel mit echten Beispielen aus den Gedichten und ihrer Wirkung.
- **Metrum & Reim** – interaktives Metrum-Werkzeug (Silben antippen → Versfuß, Hebungen, Kadenz) und Reimschema-Werkzeug.
- **Formulieren**, **Training** (Epochen-, Stilmittel- und Verse-Quiz) und **Checkliste** vor der Abgabe.

## Starten

Reine Web-App ohne Build-Schritt und ohne Server-Abhängigkeiten:

```bash
# im Projektordner
python3 -m http.server 8000
# dann http://localhost:8000 öffnen
```

`index.html` lässt sich auch direkt im Browser öffnen. Über einen Webserver (z. B. GitHub Pages) ist die App als PWA installierbar und funktioniert offline. Eingaben werden nur lokal im Browser (localStorage) gespeichert.

## Aufbau

```
index.html            Grundgerüst
css/style.css         Gestaltung (hell/dunkel)
js/poems.js           Gedichttexte und Deutungen
js/muster.js          Kommentierter Musteraufsatz
js/content.js         Epochen, Stilmittel, Paare, Formulierungen, Quiz
js/app.js             Oberfläche, Werkstatt, Text-Check, Metrum/Reim-Analyse
sw.js, manifest.webmanifest, icon.svg   Offline-Modus / Installation
```
