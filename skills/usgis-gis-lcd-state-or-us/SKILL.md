# None

Public records and map data published by None in the United States: Coastal Zone Boundary, King Tides Photo Locations, 2010-Present.

- **Category:** government
- **Website:** https://gis.lcd.state.or.us/server/rest/services
- **API:** https://gis.lcd.state.or.us/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by None

`government.usgis_gis_lcd_state_services.list` · `GET /services` · passed 3/3 live tests, ~67 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_lcd_state_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Coastal Zone Boundary (None)

`government.usgis_gis_lcd_state_top1.get` · `GET /services/Framework/AdminBounds_CoastalZone/FeatureServer/0/query` · passed 3/3 live tests, ~257 ms

Depicts the landward and seaward bounding lines of the Oregon Coastal Zone.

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
  "action": "government.usgis_gis_lcd_state_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### King Tides Photo Locations, 2010-Present (None)

`government.usgis_gis_lcd_state_top2.get` · `GET /services/Projects/OCMP_KingTides/FeatureServer/0/query` · passed 3/3 live tests, ~304 ms

Compilation of photo locations for all seasons of the Oregon King Tides Photo Project, from 2010 to the present.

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
  "action": "government.usgis_gis_lcd_state_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.lcd.state.or.us.

