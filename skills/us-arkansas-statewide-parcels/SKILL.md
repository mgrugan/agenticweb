# Arkansas Statewide Parcels

Arkansas county assessor parcels gathered by the state GIS office: owner, address, assessed, land, improvement and total value, and tax code.

- **Category:** government
- **Website:** https://gis.arkansas.gov/
- **API:** https://gis.arkansas.gov
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find Arkansas parcels

`government.us_arkansas_statewid_property_tax.get` · `GET /arcgis/rest/services/FEATURESERVICES/Planning_Cadastre/FeatureServer/6/query` · passed 3/3 live tests, ~354 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"parcelid='001-00352-008'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_arkansas_statewid_property_tax.get",
  "inputs": {
    "where": "parcelid='001-00352-008'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://gis.arkansas.gov.

