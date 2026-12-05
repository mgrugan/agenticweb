# NASA Open Science Data Repository

Search NASA's space biology and physical science experiments, such as studies of plants, mice and microbes on the International Space Station.

- **Category:** science
- **Website:** https://osdr.nasa.gov/bio/help/api.html
- **API:** https://osdr.nasa.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search space biology studies by keyword

`science.us_nasa_open_science_biology.search` · `GET /osdr/data/search` · passed 3/3 live tests, ~105 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `term` | yes | string | `"arabidopsis"` |
| `size` | yes | integer | `5` |
| `from` | no | integer |  |

Example:

```json
{
  "action": "science.us_nasa_open_science_biology.search",
  "inputs": {
    "term": "arabidopsis",
    "size": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://osdr.nasa.gov.

