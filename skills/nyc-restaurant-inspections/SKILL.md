# NYC Restaurant Inspections (NYC Open Data)

Health inspection results and letter grades for New York City restaurants.

- **Category:** food
- **Website:** https://data.cityofnewyork.us/Health/DOHMH-New-York-City-Restaurant-Inspection-Results/43nn-pn8j
- **API:** https://data.cityofnewyork.us
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Inspection results for a NYC restaurant or cuisine

`food.nyc_restaurant_inspe_inspections.get` · `GET /resource/43nn-pn8j.json` · passed 3/3 live tests, ~3014 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dba` | no | string |  |
| `boro` | no | string |  |
| `cuisine_description` | no | string |  |

Example:

```json
{
  "action": "food.nyc_restaurant_inspe_inspections.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://data.cityofnewyork.us.
Forms found: 4 (4 search).
OpenSearch: https://data.cityofnewyork.us/opensearch.xml

