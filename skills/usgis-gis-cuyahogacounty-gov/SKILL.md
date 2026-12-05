# CuyahogaGIS

Public records and map data published by CuyahogaGIS in the United States: Municipal Boundaries of Cuyahoga County, Oldest Structure on Parcel in Cuyahoga County.

- **Category:** government
- **Website:** https://gis.cuyahogacounty.gov/server/rest/services
- **API:** https://gis.cuyahogacounty.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by CuyahogaGIS

`government.usgis_gis_cuyahogaco_services.list` · `GET /services` · passed 3/3 live tests, ~429 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_cuyahogaco_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Municipal Boundaries of Cuyahoga County (CuyahogaGIS)

`government.usgis_gis_cuyahogaco_top1.get` · `GET /services/CCGIS/Municipalities/MapServer/0/query` · passed 3/3 live tests, ~86 ms

Municipal boundary polygons for Cuyahoga County, Ohio, provided by Cuyahoga County GIS for administrative reference and mapping.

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
  "action": "government.usgis_gis_cuyahogaco_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Oldest Structure on Parcel in Cuyahoga County (CuyahogaGIS)

`government.usgis_gis_cuyahogaco_top2.get` · `GET /services/CCFO/Parcel_Fabric_Taxparcels/FeatureServer/0/query` · passed 3/3 live tests, ~80 ms

Parcel-level property and assessment information for Cuyahoga County, Ohio, used to display the construction year of the oldest structure on each parcel.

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
  "action": "government.usgis_gis_cuyahogaco_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.cuyahogacounty.gov.

