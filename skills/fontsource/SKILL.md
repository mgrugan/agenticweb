# Fontsource Open-Source Fonts

Browse more than 1,500 free open-source fonts (including all Google Fonts): find fonts by style, and get weights, supported languages, licence and download links.

- **Category:** media
- **Website:** https://fontsource.org/docs/api/introduction
- **API:** https://api.fontsource.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find a font by its family name

`media.fontsource_fonts.list` · `GET /v1/fonts` · passed 3/3 live tests, ~123 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `family` | yes | string | `"Roboto"` |

Example:

```json
{
  "action": "media.fontsource_fonts.list",
  "inputs": {
    "family": "Roboto"
  }
}
```

### Weights, styles, licence and file links for a font

`media.fontsource_fonts.get` · `GET /v1/fonts/{id}` · passed 3/3 live tests, ~32 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"roboto"` |

Example:

```json
{
  "action": "media.fontsource_fonts.get",
  "inputs": {
    "id": "roboto"
  }
}
```

## Site map

Crawled 3 page(s) on https://fontsource.org.
OpenSearch: https://fontsource.org/opensearch.xml
Publishes llms.txt.

