# Wright County GIS

Public records and map data published by Wright County GIS in the United States: Parcels Wright County, Subdivisions, Wright County MN Address Points.

- **Category:** government
- **Website:** https://services2.arcgis.com/CiQCvRGImIxsaFnM/arcgis/rest/services
- **API:** https://services2.arcgis.com/CiQCvRGImIxsaFnM/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Wright County GIS

`government.usgis_wright_county_services.list` · `GET /services` · passed 3/3 live tests, ~731 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_wright_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels Wright County (Wright County GIS)

`government.usgis_wright_county_top1.get` · `GET /services/Parcels_Wright_County/FeatureServer/0/query` · passed 3/3 live tests, ~131 ms

Parcel dataset containing property boundaries and associated tax assessment information for mapping, analysis, and public reference.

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
  "action": "government.usgis_wright_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Wright County MN Address Points (Wright County GIS)

`government.usgis_wright_county_top3.get` · `GET /services/Wright_County_MN_Address_Points/FeatureServer/0/query` · passed 3/3 live tests, ~153 ms

Data shows all physical address points in Wright County.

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
  "action": "government.usgis_wright_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Wright County GIS

`government.usgis_wright_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~29 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcels_Wright_County"` |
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
  "action": "government.usgis_wright_county_rows.get",
  "inputs": {
    "service": "Parcels_Wright_County",
    "layer": 0,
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

- `/services/Plat_Infro/FeatureServer/0/query`: failed live test: site returned an error

