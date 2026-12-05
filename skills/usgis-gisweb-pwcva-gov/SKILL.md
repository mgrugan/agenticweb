# gisweb.pwcva.gov

Public records and map data published by gisweb.pwcva.gov in the United States: Jurisdictions, Magisterial Districts, Parcels.

- **Category:** government
- **Website:** https://gisweb.pwcva.gov/arcgis/rest/services
- **API:** https://gisweb.pwcva.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gisweb.pwcva.gov

`government.usgis_gisweb_pwcva_services.list` · `GET /services` · passed 3/3 live tests, ~72 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisweb_pwcva_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Jurisdictions (gisweb.pwcva.gov)

`government.usgis_gisweb_pwcva_top1.get` · `GET /services/GTS/Boundary/MapServer/2/query` · passed 3/3 live tests, ~110 ms

The purpose of this dataset is to provide geographic representation of the location of boundary polygons that designate boundaries of Prince William County, and the adjoining jurisdictions of Cities of Manassas and Manassas Park, Towns of Haymarket, Occoquan, Dumfries, the Counties of Fairfax, Loudo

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
  "action": "government.usgis_gisweb_pwcva_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Magisterial Districts (gisweb.pwcva.gov)

`government.usgis_gisweb_pwcva_top2.get` · `GET /services/GTS/Election/MapServer/4/query` · passed 3/3 live tests, ~116 ms

Prince William County Election Districts (Magisterial) and Voting Precincts Boundaries. Representation of the Magisterial and Precinct Boundaries for Prince William County. For official boundaries see descriptions of boundaries with the Office of Elections.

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
  "action": "government.usgis_gisweb_pwcva_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcels (gisweb.pwcva.gov)

`government.usgis_gisweb_pwcva_top3.get` · `GET /services/GTS/Cadastral/MapServer/0/query` · passed 3/3 live tests, ~2035 ms

Note: this layer's data is continuously updated via map service connections to our enterprise geodatabase. This item's "date updated" attribute does not reflect the data within. This layer is intended to be used primarily for data analysis and cartographic overlay. This layer is used by multiple Pr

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
  "action": "government.usgis_gisweb_pwcva_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gisweb.pwcva.gov.

