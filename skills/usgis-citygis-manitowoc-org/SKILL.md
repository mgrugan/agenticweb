# citygis.manitowoc.org

Public records and map data published by citygis.manitowoc.org in the United States: Manitowoc County Parcels, Manitowoc City Boundary, Manitowoc Zoning Map.

- **Category:** government
- **Website:** https://citygis.manitowoc.org/arcgis/rest/services
- **API:** https://citygis.manitowoc.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by citygis.manitowoc.org

`government.usgis_citygis_manito_services.list` · `GET /services` · passed 3/3 live tests, ~50 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_citygis_manito_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Manitowoc County Parcels (citygis.manitowoc.org)

`government.usgis_citygis_manito_top1.get` · `GET /services/ParcelMaster/ParcelMaster/FeatureServer/0/query` · passed 3/3 live tests, ~1335 ms

Parcel boundary and assessment data for Manitowoc County, Wisconsin, including ownership, valuation, and district information.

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
  "action": "government.usgis_citygis_manito_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Manitowoc City Boundary (citygis.manitowoc.org)

`government.usgis_citygis_manito_top2.get` · `GET /services/ParcelData/CityLimits/FeatureServer/0/query` · passed 3/3 live tests, ~1584 ms

Boundary features defining Manitowoc city limits with supporting linework and GIS tracking attributes.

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
  "action": "government.usgis_citygis_manito_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Manitowoc Zoning Map (citygis.manitowoc.org)

`government.usgis_citygis_manito_top3.get` · `GET /services/Zoning/ManitowocZoning/FeatureServer/0/query` · passed 3/3 live tests, ~2710 ms

Zoning polygons for the City of Manitowoc with classification and descriptive attributes for mapped zoning areas.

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
  "action": "government.usgis_citygis_manito_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://citygis.manitowoc.org.

