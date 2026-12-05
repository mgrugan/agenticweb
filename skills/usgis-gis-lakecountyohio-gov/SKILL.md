# gis.lakecountyohio.gov

Public records and map data published by gis.lakecountyohio.gov in the United States: Lake County Parcels (Updated Nightly), Lake County Jurisdictions.

- **Category:** government
- **Website:** https://gis.lakecountyohio.gov/arcgis/rest/services
- **API:** https://gis.lakecountyohio.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.lakecountyohio.gov

`government.usgis_gis_lakecounty_services.list` · `GET /services` · passed 3/3 live tests, ~59 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_lakecounty_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Lake County Parcels (Updated Nightly) (gis.lakecountyohio.gov)

`government.usgis_gis_lakecounty_top1.get` · `GET /services/Sharing/LCGIS_SHARE_2023/FeatureServer/0/query` · passed 3/3 live tests, ~63 ms

Converted from paper maps to digital in 2000. Parcel boundaries have been updated by the Taxmap Department. Auditors Department updates the property data for each parcel. A scripted nightly update is ran by the GIS Department to bring the parcel layer up to date with the Auditor and Taxmap changes.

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
  "action": "government.usgis_gis_lakecounty_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Lake County Jurisdictions (gis.lakecountyohio.gov)

`government.usgis_gis_lakecounty_top2.get` · `GET /services/GIS/GIS_JURISDICTION_PUBLISH/MapServer/0/query` · passed 3/3 live tests, ~273 ms

Jurisdictions contains polygons showing the Incorporations boundaries for Municipalities in Lake County, Ohio. Corrections and updates done throughout 2022.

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
  "action": "government.usgis_gis_lakecounty_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.lakecountyohio.gov.

