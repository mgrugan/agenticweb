# Oregon Department of Geology and Mineral Industries

Public records and map data published by Oregon Department of Geology and Mineral Industries in the United States: Oregon Tsunami Data Compilation, Historically Active Landslide Points (1849-2011).

- **Category:** government
- **Website:** https://gis.dogami.oregon.gov/arcgis/rest/services
- **API:** https://gis.dogami.oregon.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Oregon Department of Geology and Mine…

`government.usgis_gis_dogami_ore_services.list` · `GET /services` · passed 3/3 live tests, ~78 ms

List the map data services published by Oregon Department of Geology and Mineral Industries

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_dogami_ore_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Oregon Tsunami Data Compilation (Oregon Department of Geology and Mineral Ind…

`government.usgis_gis_dogami_ore_top1.get` · `GET /services/Public/OTGC1/MapServer/2/query` · passed 3/3 live tests, ~93 ms

Details of 2013 study of tsunami hazards along the Oregon coast.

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
  "action": "government.usgis_gis_dogami_ore_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.dogami.oregon.gov.

## Not used

- `/services/Public/SLIDO42_HistoricPoints/MapServer/0/query`: failed live test: site returned an error

