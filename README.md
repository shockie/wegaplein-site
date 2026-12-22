# Koningsdag op het Wegaplein

Eenpagina-site voor het Koningsdagfeest op het Wegaplein in Hilversum. Gemaakt met [Astro](https://astro.build), mobiel eerst, zonder client-side JavaScript. De build levert een map met kale HTML, CSS en afbeeldingen die je overal kunt hosten.

## Starten

```bash
npm install
npm run dev      # lokaal bekijken op http://localhost:4321
npm run build    # maakt de map dist/ die je host
npm run preview  # dist/ lokaal controleren
```

Nodig: Node 22 of nieuwer.

## Teksten en links aanpassen

Alles staat in één bestand: `src/content/site.json`. Dat is een Astro content collection. Het schema in `src/content.config.ts` controleert het bestand bij elke start en build, dus een typfout of een ontbrekend veld geeft meteen een duidelijke foutmelding.

| Onderdeel | Wat je aanpast |
| --- | --- |
| `header` | Naam en korte datum in de vaste balk bovenaan |
| `hero` | Datum, de twee delen van de titel, de tekst eronder en de optionele achtergrondfoto |
| `activities` | Kop en een lijst met activiteiten. Voeg een regel toe of haal er een weg |
| `food` | Kop, intro en per foodtruck of kraam: naam, omschrijving, foto en optionele link |
| `sponsors` | Per sponsor: naam, logo en optionele link |
| `donation` | Kop, uitleg, QR-code, onderschrift en de link achter de knop |
| `footer` | Organisatienaam en de Instagram-link |

Een regeleinde in een tekst schrijf je als `\n`, bijvoorbeeld bij `hero.lead`.

## Foto's toevoegen

1. Zet het bestand in `src/assets/`, bijvoorbeeld `src/assets/foodtruck-friet.jpg`.
2. Verwijs ernaar in `site.json`, relatief ten opzichte van dat bestand:

```json
{
  "name": "Friet van Piet",
  "description": "Verse friet en broodjes.",
  "photo": "../assets/foodtruck-friet.jpg"
}
```

Astro maakt er tijdens de build automatisch kleinere WebP-versies van voor telefoons en grote schermen. Dat geldt voor alle foto's, logo's en de QR-code.

Zonder `photo`, `logo` of `qr` valt dat onderdeel weg of terug op tekst. De pagina blijft dus altijd compleet, ook zolang je nog niet alle foto's hebt.

- **Achtergrondfoto** (`hero.photo`): kies een foto met rustige lucht of een open plein bovenin, want daar staat de titel overheen. Met `hero.photoPosition` (bijvoorbeeld `"60% 40%"`) bepaal je welk deel zichtbaar blijft op een smal scherm.
- **QR-code** (`donation.qr`): een vierkante PNG, minstens 352 × 352 pixels.
- **Logo's** (`sponsors.items[].logo`): liefst een PNG of SVG met transparante achtergrond.

## Kleuren en lettertype

Kleuren staan bovenin `src/styles/global.css` als variabelen (`--navy`, `--cream`, `--orange` en de rest). Het lettertype, Bricolage Grotesque, wordt meegeleverd via het pakket `@fontsource-variable/bricolage-grotesque`. Er worden dus geen verzoeken naar Google Fonts gedaan.

## Hosten

Upload de map `dist/` na `npm run build`, of laat een host de build zelf draaien:

Het is een volledig statische site, dus je hebt geen aparte dienst nodig.

- **GitHub Pages:** de workflow staat al in `.github/workflows/deploy.yml`. Zet in de repository bij Settings, Pages de bron op **GitHub Actions** en push naar `main`.
- **GitLab Pages:** `.gitlab-ci.yml` staat klaar en draait bij elke push naar de standaardbranch.
- **Cloudflare Pages of Netlify:** koppel de repository, build command `npm run build`, output directory `dist`.
- **Eigen server:** kopieer `dist/` naar de webroot van nginx of Caddy.

In `astro.config.mjs` staat `site` al op `https://wegaplein.nl`. Het bestand `public/CNAME` is alleen nodig voor GitHub Pages en doet bij andere hosts niets. Bij een subpad (zonder eigen domein) zet je `site` en `base` zo:

| Situatie | `site` | `base` |
| --- | --- | --- |
| Eigen domein, bijvoorbeeld `koningsdag-hilversum.nl` | `https://koningsdag-hilversum.nl` | weglaten |
| GitHub-projectpagina | `https://<gebruiker>.github.io` | `/<repo>` |
| GitLab-projectpagina | `https://<gebruiker>.gitlab.io` | `/<repo>` |

Bij een eigen domein op GitHub Pages hoort ook een bestand `public/CNAME` met alleen de domeinnaam erin. De versies van de acties in de workflow kunnen in de loop van de tijd verouderen, dus controleer ze zo nu en dan in de [Astro-documentatie](https://docs.astro.build/en/guides/deploy/github/).

## Structuur

```
src/
  content/site.json      alle teksten en links
  content.config.ts      schema dat site.json controleert
  assets/                foto's, logo's en de QR-code
  components/            Header, Hero, Activities, Food, Sponsors, Donation, Footer
  layouts/Layout.astro   head, metadata en lettertype
  pages/index.astro      zet de onderdelen op volgorde
  styles/global.css      kleuren en basisstijl
public/favicon.svg
```

De volgorde van de secties wijzig je in `src/pages/index.astro`.
