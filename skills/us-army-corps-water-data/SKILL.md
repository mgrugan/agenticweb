# US Army Corps of Engineers Water Data (CWMS)

List Army Corps districts and look up their dams, locks and gauges on US inland waterways.

- **Category:** data
- **Website:** https://cwms-data.usace.army.mil/cwms-data/swagger-ui.html
- **API:** https://cwms-data.usace.army.mil
- **robots.txt:** 6 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List Army Corps offices and districts

`data.us_army_corps_water_waterways.list` · `GET /cwms-data/offices` · passed 3/3 live tests, ~147 ms

Example:

```json
{
  "action": "data.us_army_corps_water_waterways.list",
  "inputs": {}
}
```

### Look up a dam, lock or gauge location by name

`data.us_army_corps_water_waterways2.list` · `GET /cwms-data/locations` · passed 3/3 live tests, ~175 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `office` | yes | string | `"NWDP"` |
| `names` | yes | string | `"BON"` |

Example:

```json
{
  "action": "data.us_army_corps_water_waterways2.list",
  "inputs": {
    "office": "NWDP",
    "names": "BON"
  }
}
```

## Site map

Crawled 1 page(s) on https://cwms-data.usace.army.mil.

