# What Was There Before / Was vorher da war

Ein interaktives Kunstwerk, das den Schreibprozess als Palimpsest sichtbar macht: Tempo, Pausen,
Streichungen, Ergänzungen und die Spur der Maus.
*An interactive artwork that makes the writing process visible as a palimpsest.*

**Werk / Work:** https://whatwastherebefore.com  
**Beispiel / Example:** https://whatwastherebefore.com/example.html  
**Repositorium / Repository:** https://github.com/AdiRegez/whatwastherebefore  
**Idee, Konzept, Gestaltung und Programmierung:** Adrian Regez · contact@whatwastherebefore.com  
**Unterstützen / Support:** https://github.com/sponsors/AdiRegez

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.23191900.svg)](https://doi.org/10.5281/zenodo.23191900)

## Zitieren / How to cite

Regez, A. (2026). *What Was There Before / Was vorher da war* (Version 1.2.0) [Interaktive Webanwendung]. https://doi.org/10.5281/zenodo.23191900

Maschinenlesbare Angaben: [`CITATION.cff`](CITATION.cff) (GitHub zeigt dazu «Cite this repository»).

## Aufbau / Structure

| Datei | Inhalt |
| --- | --- |
| `index.html` | das Werk |
| `example.html`, `example.js` | Beispiel: ein kurzer Text über die Giraffe; sein Schreibverlauf ist als «Partitur» notiert und wird vom Werk gezeichnet |
| `about.html` | Idee, verwandte Arbeiten, Literatur |
| `research.html` | für Forschende, Zitieren, Quellcode, Lizenz, Versionen |
| `privacy.html`, `legal.html` | Datenschutz, Impressum und Kontakt |
| `support.html` | Unterstützen (GitHub Sponsors) |
| `info.html` | Weiterleitung für alte Links |
| `site.js` | Werkangaben (Name, Version, DOI, Repositorium), Sprachumschaltung, Metadaten – **nur hier pflegen** |
| `script.js` | Aufzeichnung und Darstellung des Schreibprozesses; Wiedergabe der Partitur |
| `style.css` | Gestaltung |
| `robots.txt`, `sitemap.xml` | Suchmaschinen |
| `d98eb1a4c1a79c9c66d4fdb1bb64356b.txt` | Schlüsseldatei für [IndexNow](https://www.indexnow.org); enthält nur den Schlüssel und muss auch auf dem Webserver liegen |
| `.github/workflows/indexnow.yml` | meldet die Adressen aus `sitemap.xml` an IndexNow (von Hand starten) |
| `.github/workflows/reuse.yml` | prüft die Urheber- und Lizenzvermerke (REUSE) |
| `.github/FUNDING.yml` | «Sponsor»-Knopf auf GitHub |

Das Werk läuft vollständig im Browser, ohne Build-Schritt, ohne Abhängigkeiten, ohne Datenübertragung.
Zum lokalen Ausprobieren genügt es, `index.html` im Browser zu öffnen.

## Neue Version veröffentlichen / Releasing a new version

1. Version und Datum überall gleich setzen: `site.js` (`version`, `versionDate`), `CITATION.cff`
   (`version`, `date-released`), `.zenodo.json` (`version`, `publication_date`), `README.md`
   (Zitiervorschlag), `research.html` (neuer Eintrag unter «Versionen»), `sitemap.xml` (`lastmod`
   der geänderten Seiten). Die Versionsangaben, die fest in den HTML-Seiten stehen (Fusszeilen,
   `privacy.html`, `research.html`), sind Rückfallwerte für Browser ohne JavaScript und werden
   mit angepasst. Ebenso das Anhängsel `?v=…` hinter `style.css`, `site.js`, `script.js` und
   `example.js` in allen HTML-Seiten: Es sorgt dafür, dass Browser nach einer neuen Version nicht
   die alten Dateien aus ihrem Zwischenspeicher verwenden (Suchen und Ersetzen über alle Seiten).
2. Alles nach GitHub laden und erst **danach** das Release `vX.Y.Z` anlegen: Zenodo archiviert
   den Stand des Release und liest die Angaben aus `.zenodo.json`.
3. Die Website auf den Webserver laden.
4. Suchmaschinen benachrichtigen: GitHub › Actions › IndexNow › «Run workflow».

*In short: set version and date everywhere, push, then create the release (Zenodo archives it),
upload the site, and run the IndexNow workflow.*

## Lizenz / Licence

Programmcode: MIT. Texte und Abbildungen (inkl. Logo): CC BY 4.0. Was Nutzende mit dem Werk schreiben und
exportieren, gehört ihnen. Details: [`LICENSE.txt`](LICENSE.txt).

Jede Datei trägt maschinenlesbare Urheber- und Lizenzvermerke nach dem [REUSE-Standard](https://reuse.software) (SPDX); die Lizenztexte liegen im Ordner [`LICENSES/`](LICENSES/).
*Every file carries machine-readable copyright and licence notices following the REUSE standard; licence texts are in `LICENSES/`.*
