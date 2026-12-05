# NASA Exoplanet Archive (Caltech)

Query the catalogue of confirmed planets outside the solar system with discovery year, size and orbit.

- **Category:** science
- **Website:** https://exoplanetarchive.ipac.caltech.edu/docs/TAP/usingTAP.html
- **API:** https://exoplanetarchive.ipac.caltech.edu
- **robots.txt:** 6 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Run an ADQL query on the planet tables

`science.us_nasa_exoplanet_ar_astronomy.search` · `GET /TAP/sync` · passed 3/3 live tests, ~1015 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"select top 3 pl_name,hostname,disc_year,pl_rade from pscomppars where disc_year=2023"` |
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "science.us_nasa_exoplanet_ar_astronomy.search",
  "inputs": {
    "query": "select top 3 pl_name,hostname,disc_year,pl_rade from pscomppars where disc_year=2023",
    "format": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://exoplanetarchive.ipac.caltech.edu.

