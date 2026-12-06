# USGS Volcano Hazards (HANS)

See the alert level and aviation colour code for every monitored US volcano and read the details for one volcano.

- **Category:** science
- **Website:** https://volcanoes.usgs.gov/hans-public/api/
- **API:** https://volcanoes.usgs.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### All monitored US volcanoes with current alert levels

`science.us_usgs_volcano_haza_volcano.list` · `GET /hans-public/api/volcano/getMonitoredVolcanoes` · passed 3/3 live tests, ~202 ms

Example:

```json
{
  "action": "science.us_usgs_volcano_haza_volcano.list",
  "inputs": {}
}
```

### Details and status for one volcano

`science.us_usgs_volcano_haza_volcano.get` · `GET /hans-public/api/volcano/getVolcano/{vnum}` · passed 3/3 live tests, ~170 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `vnum` | yes | string | `"332010"` |

Example:

```json
{
  "action": "science.us_usgs_volcano_haza_volcano.get",
  "inputs": {
    "vnum": "332010"
  }
}
```

## Site map

Crawled 3 page(s) on https://volcanoes.usgs.gov.

