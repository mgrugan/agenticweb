# NatureServe and USGS

Public records and map data published by NatureServe and USGS in the United States: Wild & Scenic Rivers, IVCGroupRangeMaps 343, Colorado Plateau and Partner Regions.

- **Category:** government
- **Website:** https://services.arcgis.com/EVsTT4nNRCwmHNyb/arcgis/rest/services
- **API:** https://services.arcgis.com/EVsTT4nNRCwmHNyb/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NatureServe and USGS

`government.usgis_natureserve_an_services.list` · `GET /services` · passed 3/3 live tests, ~1142 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_natureserve_an_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### IVCGroupRangeMaps 343 (NatureServe and USGS)

`government.usgis_natureserve_an_top2.get` · `GET /services/IVCGroupRangeMaps_343_27c28/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

Ecosystem range maps for IVC Groups in North America (343 square mile resolution) based on Ecosystems of the Conterminous US and Adjacent Areas map.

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
  "action": "government.usgis_natureserve_an_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/WildandScenicRivers/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Colorado_Plateau_and_Partner_Regions/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

