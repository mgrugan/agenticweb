# Putnam County IT/GIS

Public records and map data published by Putnam County IT/GIS in the United States: Legislative Election Districts, Wetlands, Soils.

- **Category:** government
- **Website:** https://services2.arcgis.com/dU6jdOIkCUj2UDe9/arcgis/rest/services
- **API:** https://services2.arcgis.com/dU6jdOIkCUj2UDe9/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Putnam County IT/GIS

`government.usgis_putnam_county_services.list` · `GET /services` · passed 3/3 live tests, ~307 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_putnam_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Wetlands (Putnam County IT/GIS)

`government.usgis_putnam_county_top2.get` · `GET /services/Env_Wetlands_nysdec/FeatureServer/0/query` · passed 3/3 live tests, ~970 ms

New York State Department of Environmental Conservation tidal and freshwater wetlands.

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
  "action": "government.usgis_putnam_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Soils (Putnam County IT/GIS)

`government.usgis_putnam_county_top3.get` · `GET /services/Env_Soils_2018/FeatureServer/0/query` · passed 3/3 live tests, ~346 ms

NRCS Soil Survey (2018)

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
  "action": "government.usgis_putnam_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/Dist_Elect_Leg_2020/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

