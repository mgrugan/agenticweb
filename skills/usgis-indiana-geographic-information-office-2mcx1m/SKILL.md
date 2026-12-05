# Indiana Geographic Information Office

Public records and map data published by Indiana Geographic Information Office in the United States: DRZCorridors Parcels updatedApril2021, ISRA Basic, Indiana Townships.

- **Category:** government
- **Website:** https://services.arcgis.com/2Mcx1M1MORKfBNPM/arcgis/rest/services
- **API:** https://services.arcgis.com/2Mcx1M1MORKfBNPM/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Indiana Geographic Information Office

`government.usgis_indiana_geogra_services.list` · `GET /services` · passed 3/3 live tests, ~608 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_indiana_geogra_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ISRA Basic (Indiana Geographic Information Office)

`government.usgis_indiana_geogra_top2.get` · `GET /services/ISRA_Basic/FeatureServer/0/query` · passed 3/3 live tests, ~112 ms

This is the base feature layer used as a starting point for making the Interlake SRA Interactive Map, which can be viewed at https://bit.ly/2Kjs1kH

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
  "action": "government.usgis_indiana_geogra_top2.get",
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

- `/services/DRZCorridors_Parcels_updatedApril2021/FeatureServer/0/query`: failed live test: site returned an error
- `/services/township_boundaries/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

