# Ottawa County Geospatial Insights & Solutions

Public records and map data published by Ottawa County Geospatial Insights & Solutions in the United States: Parcel Boundaries & Property Information, Historical Parcel Assessment Data, Addresses.

- **Category:** government
- **Website:** https://gis.miottawa.org/arcgis/rest/services
- **API:** https://gis.miottawa.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Ottawa County Geospatial Insights & S…

`government.usgis_gis_miottawa_services.list` · `GET /services` · passed 3/3 live tests, ~62 ms

List the map data services published by Ottawa County Geospatial Insights & Solutions

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_miottawa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcel Boundaries & Property Information (Ottawa County Geospatial Insights &…

`government.usgis_gis_miottawa_top1.get` · `GET /services/HostedServices/ParcelsPublic/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

Detailed parcel boundaries and property information for Ottawa County, Michigan, including ownership, valuation, and classification data.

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
  "action": "government.usgis_gis_miottawa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Historical Parcel Assessment Data (Ottawa County Geospatial Insights & Soluti…

`government.usgis_gis_miottawa_top2.get` · `GET /services/HostedServices/HistoricParcels/FeatureServer/0/query` · passed 3/3 live tests, ~62 ms

Comprehensive parcel assessment data for Ottawa County, Michigan, covering finalized March assessment rolls from 2004 to 2026.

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
  "action": "government.usgis_gis_miottawa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Addresses (Ottawa County Geospatial Insights & Solutions)

`government.usgis_gis_miottawa_top3.get` · `GET /services/HostedServices/Addresses/FeatureServer/0/query` · passed 3/3 live tests, ~74 ms

Detailed address points and community points of interest for Ottawa County, Michigan, including buildings, parcels, and local amenities.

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
  "action": "government.usgis_gis_miottawa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.miottawa.org.

