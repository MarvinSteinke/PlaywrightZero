# Projektziel
Dieses Projekt soll in erster Linie zum lernen von Playwright dienen. Zusätzlich soll dieses Projekt auch als Basis meines eigenen Portfolios für Playwright dienen.

# Projektaufbau
Das Projekt ist nach POM für die Seite https://playground.bondaracademy.com/pages/iot-dashboard. Die erstellten Pages werden über einen Pagemanager initaliziert. Zusätzlich wurde die Standard Page Fixture von Playwright erweiter so das der Pagemanager in der Fixture initaliziert wird und alle seiten dann über die Fixture den Tests bereitstellt. Die Pages selber beinhalten auch ihre eigenen Test Steps definition so das in den Tests selbst nur minimal selber drin stehen muss. 

# Installation des Projekts und Ausführung der Tests

## Voraussetzungen

- Node.js und npm

## Installation

```bash
npm ci
npm install
npx playwright install
```

## Tests ausführen

```bash
npm test
npm run test:chrome
npm run test:firefox
npm run test:webkit
```

Weitere verfügbare Testbefehle:

```bash
npm run test:headed
npm run test:ui
npm run test:debug
```
### Tests reports
Die Tests verwenden Playwright und laufen gegen die in der Konfiguration hinterlegte Bondar Academy Playground-URL. Testberichte und Ergebnisse werden unter `Playwright-Runs` gespeichert. für den Aufruf muss der showreport command auf das Datum angepasst werden:
```bash
npx playwright show-report Playwright-Runs\20261201_09-17-45\html 
```
oder im Filebrowser unter dem path Playwright-Runs\YearMonthDay_Time aufrufen

# Next Steps: API-Tests und CI/CD

- API-Tests ergänzen. 
- Eine CI/CD-Pipeline für die automatisierte Testausführung einrichten.
