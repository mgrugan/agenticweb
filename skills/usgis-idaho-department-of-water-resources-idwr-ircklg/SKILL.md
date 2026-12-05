# Idaho Department of Water Resources (IDWR)

Public records and map data published by Idaho Department of Water Resources (IDWR) in the United States: Treasure Valley Rivers, Western Idaho Reservoirs, Telemetric Time Series Sites.

- **Category:** government
- **Website:** https://services1.arcgis.com/iRCkLgFRU45VAYn3/arcgis/rest/services
- **API:** https://services1.arcgis.com/iRCkLgFRU45VAYn3/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Idaho Department of Water Resources (…

`government.usgis_idaho_departme_services.list` · `GET /services` · passed 3/3 live tests, ~224 ms

List the map data services published by Idaho Department of Water Resources (IDWR)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_idaho_departme_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Telemetric Time Series Sites (Idaho Department of Water Resources (IDWR))

`government.usgis_idaho_departme_top3.get` · `GET /services/TelemetricTimeSeries/FeatureServer/17/query` · passed 3/3 live tests, ~124 ms

Locations where IDWR and other parties collect data and estimates flows in time-series intervals ranging from 15 minutes to daily. Data at most sites are transmitted daily via telemetry. All data are provisional and subject to change.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_idaho_departme_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/Treasure_Valley_Rivers/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Western_Idaho_Reservoirs/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

