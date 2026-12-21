# joining.de – Verkaufsseite

Statische „Domain zu verkaufen“-Landingpage für **joining.de** (Deutsch + Englisch).
Kein Build-Schritt, keine Abhängigkeiten, keine Cookies, keine externen Fonts oder Tracker.

```
index.html          Deutsche Hauptseite
en/index.html       Englische Version
impressum.html      Impressum (Platzhalter ausfüllen!)
datenschutz.html    Datenschutzerklärung (Platzhalter ausfüllen!)
assets/style.css    Gestaltung
assets/main.js      Kontaktformular + Konfiguration
assets/og-image.png Vorschaubild für Social Media / Messenger
assets/favicon.svg  Favicon
robots.txt, sitemap.xml
```

## Vor dem Livegang anpassen

| Was | Wo |
| --- | --- |
| Kontakt-E-Mail | `assets/main.js` → `emailUser` / `emailHost` (Standard: `verkauf@joining.de`) |
| Formular-Dienst | `assets/main.js` → `formEndpoint`: Formspree-URL eintragen (formspree.io → New Form → URL wie `https://formspree.io/f/xxxxxxx`). Leer = Formular öffnet das E-Mail-Programm |
| Preisangabe | Aktuell 2.500 €, Vorschläge ab 2.000 € (wie bei Sedo). `index.html` und `en/index.html`: Block `price-box`, FAQ, JSON-LD `price` und Formularfeld `min` |
| Marktplatz-Links | Abschnitt `MARKTPLÄTZE` in beiden Seiten. Erst stehen lassen, wenn die Domain bei Sedo/Afternic gelistet ist, sonst entfernen |
| Impressum / Datenschutz | Gelb markierte Platzhalter in `impressum.html` und `datenschutz.html` |

Die Rechtstexte sind eine Vorlage, keine Rechtsberatung.

## Lokal ansehen

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Hosting

Die Seite läuft über **GitHub Pages** (Repo öffentlich, Branch `main`, Ordner `/`). Die Datei `CNAME` legt die Domain fest.

DNS bei IONOS (Domain → DNS), alte A-/AAAA-Einträge für `@` und `www` vorher löschen:

| Typ | Host | Wert |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | nilsgiesselmann.github.io |

Danach in GitHub unter Settings → Pages „Enforce HTTPS“ aktivieren, sobald das Zertifikat ausgestellt ist.
Die Domain bleibt bis zum Verkauf bei IONOS registriert.

## Verkaufskanäle

- **Sedo** (größter Marktplatz im deutschsprachigen Raum, Treuhandservice)
- **Afternic** (GoDaddy-Netzwerk; Dan.com wurde 2025 eingestellt und in Afternic überführt)
- Direktansprache von Firmen mit „Joining“ im Namen oder Produkt
