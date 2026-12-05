# Mesa, Arizona Parcels

City of Mesa parcels joined to county assessor data: owner, address, use code, exemption code and limited property value.

- **Category:** government
- **Website:** https://data.mesaaz.gov/
- **API:** https://gis.mesaaz.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find Mesa parcels

`government.us_mesa_az_parcels_property_tax.get` · `GET /mesaaz/rest/services/MCA/MesaParcels_with_MCAData/MapServer/0/query` · passed 3/3 live tests, ~156 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"APN='30463006M'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_mesa_az_parcels_property_tax.get",
  "inputs": {
    "where": "APN='30463006M'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://data.mesaaz.gov.
Forms found: 6 (6 search).
OpenSearch: https://data.mesaaz.gov/opensearch.xml

