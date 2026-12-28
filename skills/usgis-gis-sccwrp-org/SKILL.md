# gis.sccwrp.org

Public records and map data published by gis.sccwrp.org in the United States: LA River Eflows 2021 Spatial Data, Bight 03 Fish Abundance, Bight 03 Invertebrate Biomass.

- **Category:** government
- **Website:** https://gis.sccwrp.org/arcgis/rest/services
- **API:** https://gis.sccwrp.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.sccwrp.org

`government.usgis_gis_sccwrp_services.list` · `GET /services` · passed 3/3 live tests, ~224 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_sccwrp_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### LA River Eflows 2021 Spatial Data (gis.sccwrp.org)

`government.usgis_gis_sccwrp_top1.get` · `GET /services/LARiverEnvironmentalFlows2021/FeatureServer/0/query` · passed 3/3 live tests, ~98 ms

The shapefiles were collected to create the hydrologic, hydraulic, and water quality models of the watershed. They were also aggregated to standardize the way information from the project is reported.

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
  "action": "government.usgis_gis_sccwrp_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by gis.sccwrp.org

`government.usgis_gis_sccwrp_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~95 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"LARiverEnvironmentalFlows2021"` |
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
  "action": "government.usgis_gis_sccwrp_rows.get",
  "inputs": {
    "service": "LARiverEnvironmentalFlows2021",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.sccwrp.org.

## Not used

- `/services/Bight03FishAbundance/FeatureServer/0/query`: failed live test: timeout
- `/services/Bight03InvertBiomass/FeatureServer/0/query`: failed live test: timeout

