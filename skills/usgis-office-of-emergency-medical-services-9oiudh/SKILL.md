# Office of Emergency Medical Services

Public records and map data published by Office of Emergency Medical Services in the United States: City, Township, and Unorganized Territory in Minnesota, Prod MAARC ViewLayer, County Boundaries in Minnesota.

- **Category:** government
- **Website:** https://services.arcgis.com/9OIuDHbyhmH91RfZ/arcgis/rest/services
- **API:** https://services.arcgis.com/9OIuDHbyhmH91RfZ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Office of Emergency Medical Services

`government.usgis_office_of_emer_services.list` · `GET /services` · passed 3/3 live tests, ~307 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_office_of_emer_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City, Township, and Unorganized Territory in Minnesota (Office of Emergency M…

`government.usgis_office_of_emer_top1.get` · `GET /services/City_Township_UnorganizedTerritory_MN/FeatureServer/0/query` · passed 3/3 live tests, ~158 ms

Please replace use of this static layer with DOT Hosted servnice: https://webgis.dot.state.mn.us/65agsf1/rest/services/sdw_govnt/CITY_TOWNSHIP_UNORG_TERR/FeatureServer. Cities, townships, and unorganized territories (CTUs) in Minnesota.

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
  "action": "government.usgis_office_of_emer_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Prod MAARC ViewLayer (Office of Emergency Medical Services)

`government.usgis_office_of_emer_top2.get` · `GET /services/Prod_MAARC_ViewLayer/FeatureServer/0/query` · passed 3/3 live tests, ~105 ms

This is non editable view layer that shows Minnesota county, PSAP, emergency service, and law enforcement boundaries, with corresponding contact information. This layer feeds a public-facing view of the data and app.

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
  "action": "government.usgis_office_of_emer_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### County Boundaries in Minnesota (Office of Emergency Medical Services)

`government.usgis_office_of_emer_top3.get` · `GET /services/County_Boundaries_in_Minnesota/FeatureServer/0/query` · passed 3/3 live tests, ~201 ms

Please replace this static layer with DOT-Hosted service: Please replace use of this static layer with DOT-hosted services: https://webgis.dot.state.mn.us/65agsf1/rest/services/sdw_govnt/TRIBAL_GOVERNMEN. County Boundaries in Minnesota. There are 87 counties in Minnesota.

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
  "action": "government.usgis_office_of_emer_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Office of Emergency Medical Services

`government.usgis_office_of_emer_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~584 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"City_Township_UnorganizedTerritory_MN"` |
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
  "action": "government.usgis_office_of_emer_rows.get",
  "inputs": {
    "service": "City_Township_UnorganizedTerritory_MN",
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

