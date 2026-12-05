# maps.nj.gov

Public records and map data published by maps.nj.gov in the United States: Parcels and MOD-IV Composite of New Jersey, New Jersey Urban Enterprise Zones, Municipal Boundaries of NJ.

- **Category:** government
- **Website:** https://maps.nj.gov/arcgis/rest/services
- **API:** https://maps.nj.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.nj.gov

`government.usgis_maps_nj_services.list` · `GET /services` · passed 3/3 live tests, ~803 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_nj_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels and MOD-IV Composite of New Jersey (maps.nj.gov)

`government.usgis_maps_nj_top1.get` · `GET /services/Framework/Cadastral/MapServer/0/query` · passed 3/3 live tests, ~75 ms

This layer was created to provide basic information regarding property location and taxation. The normalized parcels data were developed to be compatible with the NJ Department of the Treasury property tax management system. Attributes have been included from the property tax MOD-IV system where a m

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
  "action": "government.usgis_maps_nj_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### New Jersey Urban Enterprise Zones (maps.nj.gov)

`government.usgis_maps_nj_top2.get` · `GET /services/Applications/DCA_UEZ/MapServer/0/query` · passed 3/3 live tests, ~758 ms

The current UEZ boundary data were generated to provide digital spatial representation of New Jersey's Urban Enterprise Zones (UEZ), located statewide, for use in a Geographic Information System (GIS). These data are intended to help businesses and agencies and interested parties determine whether a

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
  "action": "government.usgis_maps_nj_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Municipal Boundaries of NJ (maps.nj.gov)

`government.usgis_maps_nj_top3.get` · `GET /services/Framework/Government_Boundaries/MapServer/0/query` · passed 3/3 live tests, ~78 ms

To provide basic jurisdictional information. This data set was developed to produce the most accurate delineation of municipal boundaries achievable from existing data sources. Any service user who would like to be notified of future layer definition changes or outages should register with the Ne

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
  "action": "government.usgis_maps_nj_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.nj.gov.

