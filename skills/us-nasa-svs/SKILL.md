# NASA Scientific Visualization Studio

Find NASA's science visualisations and animations of Earth, the Sun, planets and the universe, with titles, descriptions and links.

- **Category:** science
- **Website:** https://svs.gsfc.nasa.gov/help/#apis
- **API:** https://svs.gsfc.nasa.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search NASA visualisations by keyword

`science.us_nasa_svs_visualisations.search` · `GET /api/search/` · passed 3/3 live tests, ~105 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"eclipse"` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "science.us_nasa_svs_visualisations.search",
  "inputs": {
    "search": "eclipse",
    "limit": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://svs.gsfc.nasa.gov.
Forms found: 6 (3 search).

