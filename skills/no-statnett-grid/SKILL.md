# Statnett Nordic Power Flow

Live Nordic electricity production, consumption and exchange by country from Norway's grid operator.

- **Category:** data
- **Website:** https://driftsdata.statnett.no/
- **API:** https://driftsdata.statnett.no
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Current production, consumption and flows by country

`data.no_statnett_grid_electricity.get` · `GET /restapi/ProductionConsumption/GetLatestDetailedOverview` · passed 3/3 live tests, ~586 ms

Example:

```json
{
  "action": "data.no_statnett_grid_electricity.get",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on https://driftsdata.statnett.no.

