# United States Postal Service

Public records and map data published by United States Postal Service in the United States: CSCC Campuses 2022 VIEW, Spotted Lanternfly Investigation WFL1, Vandal Paths.

- **Category:** government
- **Website:** https://services.arcgis.com/Kky1VmxJleu73HxO/arcgis/rest/services
- **API:** https://services.arcgis.com/Kky1VmxJleu73HxO/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by United States Postal Service

`government.usgis_united_states_services.list` · `GET /services` · passed 3/3 live tests, ~6161 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_united_states_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CSCC Campuses 2022 VIEW (United States Postal Service)

`government.usgis_united_states_top1.get` · `GET /services/CSCC_Campuses_2022_VIEW/FeatureServer/0/query` · passed 3/3 live tests, ~99 ms

Campus Faciliities Basemap used in Facilities mapping at Columbus State Community College.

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
  "action": "government.usgis_united_states_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Spotted Lanternfly Investigation WFL1 (United States Postal Service)

`government.usgis_united_states_top2.get` · `GET /services/Spotted_Lanternfly_Investigation_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~127 ms

An investigation into the spread of the invasive species -the Spotted Lanternfly (Lycorma delicatula)- across the United States east of the Mississippi River. This web map includes layers that depict the range of preferred hosts (Native to US, Native Host for SLF, Cropland), sightings from iNaturali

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
  "action": "government.usgis_united_states_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Vandal Paths (United States Postal Service)

`government.usgis_united_states_top3.get` · `GET /services/Vandal_Paths/FeatureServer/0/query` · passed 3/3 live tests, ~128 ms

Greenlawn Cemetery GIS Volunteer Project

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
  "action": "government.usgis_united_states_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by United States Postal Service

`government.usgis_united_states_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~99 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CSCC_Campuses_2022_VIEW"` |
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
  "action": "government.usgis_united_states_rows.get",
  "inputs": {
    "service": "CSCC_Campuses_2022_VIEW",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

