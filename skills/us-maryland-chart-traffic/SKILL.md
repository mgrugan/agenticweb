# Maryland CHART Traffic Feeds

Live Maryland highway incidents and traffic camera locations from the state highway administration.

- **Category:** travel
- **Website:** https://chart.maryland.gov/DataFeeds/GetDataFeeds
- **API:** https://chart.maryland.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Active traffic incidents

`travel.us_maryland_chart_tr_traffic.get` · `GET /DataFeeds/GetIncidentJson` · passed 3/3 live tests, ~1026 ms

Example:

```json
{
  "action": "travel.us_maryland_chart_tr_traffic.get",
  "inputs": {}
}
```

### Traffic camera locations and feeds

`travel.us_maryland_chart_tr_traffic2.get` · `GET /DataFeeds/GetCamerasJson` · passed 3/3 live tests, ~1341 ms

Example:

```json
{
  "action": "travel.us_maryland_chart_tr_traffic2.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://chart.maryland.gov.
Forms found: 3 (3 search).

