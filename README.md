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
| Preisangabe | Aktuell Sofortkauf 4.900 €, Vorschläge ab 2.500 €. `index.html` und `en/index.html`: Block `price-box`, FAQ, JSON-LD `price` und Formularfeld `min` |
| Marktplatz-Links | Abschnitt `MARKTPLÄTZE` in beiden Seiten. Erst stehen lassen, wenn die Domain bei Sedo/Afternic gelistet ist, sonst entfernen |
| Impressum / Datenschutz | Gelb markierte Platzhalter in `impressum.html` und `datenschutz.html` |

Die Rechtstexte sind eine Vorlage, keine Rechtsberatung.

## Lokal ansehen

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Hosting

Jeder statische Hoster funktioniert. Kostenlos und mit privatem Repo:

- **Netlify** (empfohlen, kostenlos): „Add new site → Import from GitHub“, Repo wählen, Build-Befehl leer lassen, Publish-Ordner `/`.
  Dann unter „Domain management“ `joining.de` hinzufügen. Bei IONOS (Domain → DNS) den A-Eintrag für `@` auf die von Netlify angezeigte IP setzen
  und für `www` einen CNAME auf `<seitenname>.netlify.app`. HTTPS stellt Netlify automatisch aus.
- **Cloudflare Pages** geht auch, verlangt für die Hauptdomain aber den Umzug der Nameserver zu Cloudflare.
- **GitHub Pages** geht bei privaten Repos nur mit kostenpflichtigem GitHub-Plan.

Wichtig: Die Domain muss bis zum Verkauf beim aktuellen Registrar bleiben. Nur die DNS-Einträge zeigen auf den Hoster.

## Verkaufskanäle

- **Sedo** (größter Marktplatz im deutschsprachigen Raum, Treuhandservice)
- **Afternic** (GoDaddy-Netzwerk; Dan.com wurde 2025 eingestellt und in Afternic überführt)
- Direktansprache von Firmen mit „Joining“ im Namen oder Produkt
