# City of Medford

Public records and map data published by City of Medford in the United States: MLI Taxlots TRAKiT with SiteAddressPoint Service, EvacuationMap service, LawEnforcementServiceAreas service.

- **Category:** government
- **Website:** https://maps.medfordmaps.org/arcgis/rest/services
- **API:** https://maps.medfordmaps.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Medford

`government.usgis_maps_medfordma_services.list` · `GET /services` · passed 3/3 live tests, ~87 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_medfordma_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### MLI Taxlots TRAKiT with SiteAddressPoint Service (City of Medford)

`government.usgis_maps_medfordma_top1.get` · `GET /services/MLI2/MLI_Taxlots_TRAKiT_with_SiteAddressPoint_Service/FeatureServer/0/query` · passed 3/3 live tests, ~151 ms

Medford Land Information Taxlots and Site Address Points consistent with the TRAKiT database.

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
  "action": "government.usgis_maps_medfordma_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### EvacuationMap service (City of Medford)

`government.usgis_maps_medfordma_top2.get` · `GET /services/Fire/EvacuationMap_service/FeatureServer/0/query` · passed 3/3 live tests, ~115 ms

Service contains the City or Medford Evacuation Zones and Evacuation Routes.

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
  "action": "government.usgis_maps_medfordma_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### LawEnforcementServiceAreas service (City of Medford)

`government.usgis_maps_medfordma_top3.get` · `GET /services/Police/LawEnforcementServiceAreas_service/FeatureServer/0/query` · passed 3/3 live tests, ~110 ms

Law enforcement service areas for Jackson and Josephine Counties, Oregon.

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
  "action": "government.usgis_maps_medfordma_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.medfordmaps.org.

