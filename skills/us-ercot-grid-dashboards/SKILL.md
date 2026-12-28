# ERCOT Grid Dashboards (Texas)

Live Texas power grid figures from the grid operator: fuel mix, supply and demand, wholesale prices and operating reserves.

- **Category:** data
- **Website:** https://www.ercot.com/gridmktinfo/dashboards
- **API:** https://www.ercot.com
- **robots.txt:** 27 rules apply
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Generation by fuel type in 5-minute steps

`data.us_ercot_grid_dashbo_electricity.get` · `GET /api/1/services/read/dashboards/fuel-mix.json` · passed 3/3 live tests, ~355 ms

Example:

```json
{
  "action": "data.us_ercot_grid_dashbo_electricity.get",
  "inputs": {}
}
```

### Hourly demand, capacity and forecast

`data.us_ercot_grid_dashbo_electricity2.get` · `GET /api/1/services/read/dashboards/supply-demand.json` · passed 3/3 live tests, ~110 ms

Example:

```json
{
  "action": "data.us_ercot_grid_dashbo_electricity2.get",
  "inputs": {}
}
```

### Real-time and day-ahead settlement point prices by hub and zone

`data.us_ercot_grid_dashbo_electricity3.get` · `GET /api/1/services/read/dashboards/system-wide-prices.json` · passed 3/3 live tests, ~26 ms

Example:

```json
{
  "action": "data.us_ercot_grid_dashbo_electricity3.get",
  "inputs": {}
}
```

### Grid condition and physical responsive capability

`data.us_ercot_grid_dashbo_electricity4.get` · `GET /api/1/services/read/dashboards/daily-prc.json` · passed 3/3 live tests, ~37 ms

Example:

```json
{
  "action": "data.us_ercot_grid_dashbo_electricity4.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://www.ercot.com.
Forms found: 3 (0 search).

