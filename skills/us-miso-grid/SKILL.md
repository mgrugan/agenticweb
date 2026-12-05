# MISO Real-Time Grid Data (US Midwest)

Live figures from the Midcontinent grid operator covering 15 US states: fuel mix, load versus forecast and a system snapshot.

- **Category:** data
- **Website:** https://www.misoenergy.org/markets-and-operations/rtdataapis/
- **API:** https://public-api.misoenergy.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Current generation by fuel category

`data.us_miso_grid_electricity.get` · `GET /api/FuelMix` · passed 3/3 live tests, ~26 ms

Example:

```json
{
  "action": "data.us_miso_grid_electricity.get",
  "inputs": {}
}
```

### Cleared, forecast and actual load for today

`data.us_miso_grid_electricity2.get` · `GET /api/RealTimeTotalLoad` · passed 3/3 live tests, ~27 ms

Example:

```json
{
  "action": "data.us_miso_grid_electricity2.get",
  "inputs": {}
}
```

### Current system snapshot (demand, forecast, imports)

`data.us_miso_grid_electricity3.get` · `GET /api/Snapshot` · passed 3/3 live tests, ~627 ms

Example:

```json
{
  "action": "data.us_miso_grid_electricity3.get",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on https://www.misoenergy.org.

