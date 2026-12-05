# gis.auglaizecounty.org

Public records and map data published by gis.auglaizecounty.org in the United States: WaterDistributionNK, WapakonetaElectricCycleTrim.

- **Category:** government
- **Website:** https://gis.auglaizecounty.org/arcgis/rest/services
- **API:** https://gis.auglaizecounty.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.auglaizecounty.org

`government.usgis_gis_auglaizeco_services.list` · `GET /services` · passed 3/3 live tests, ~93 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_auglaizeco_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### WapakonetaElectricCycleTrim (gis.auglaizecounty.org)

`government.usgis_gis_auglaizeco_top2.get` · `GET /services/Wapakoneta/WapakonetaElectricCycleTrim/FeatureServer/0/query` · passed 3/3 live tests, ~176 ms

Electric Distribution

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
  "action": "government.usgis_gis_auglaizeco_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.auglaizecounty.org.

## Not used

- `/services/NewKnoxville/WaterDistributionNK/FeatureServer/0/query`: failed live test: timeout

