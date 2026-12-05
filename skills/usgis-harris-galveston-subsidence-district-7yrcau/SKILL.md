# Harris-Galveston Subsidence District

Public records and map data published by Harris-Galveston Subsidence District in the United States: HGSD Reg Area GW Use view, Annual Subsidence Rate (cm/yr.) from 2018 to 2022, SubsidenceRate 1721.

- **Category:** government
- **Website:** https://services8.arcgis.com/7yRcAUzp7kyx5Z0i/arcgis/rest/services
- **API:** https://services8.arcgis.com/7yRcAUzp7kyx5Z0i/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Harris-Galveston Subsidence District

`government.usgis_harris_galvest_services.list` · `GET /services` · passed 3/3 live tests, ~143 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_harris_galvest_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### HGSD Reg Area GW Use view (Harris-Galveston Subsidence District)

`government.usgis_harris_galvest_top1.get` · `GET /services/HGSD_Reg_Area_GW_Use_view/FeatureServer/0/query` · passed 3/3 live tests, ~88 ms

Groundwater use reported in the Annual Groundwater Report for each Regulatory Area in million gallons per day (MGD).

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
  "action": "government.usgis_harris_galvest_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Harris-Galveston Subsidence District

`government.usgis_harris_galvest_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"HGSD_Reg_Area_GW_Use_view"` |
| `layer` | yes | integer | `0` |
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
  "action": "government.usgis_harris_galvest_rows.get",
  "inputs": {
    "service": "HGSD_Reg_Area_GW_Use_view",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

## Not used

- `/services/AGOL_SubsRate18_22_view/FeatureServer/0/query`: failed live test: site returned an error
- `/services/SubsidenceRate_1721/FeatureServer/0/query`: failed live test: site returned an error

