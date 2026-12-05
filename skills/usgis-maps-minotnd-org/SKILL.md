# maps.minotnd.org

Public records and map data published by maps.minotnd.org in the United States: Basemap Services 2, Minot Parcels with plat links, Airport.

- **Category:** government
- **Website:** https://maps.minotnd.org/server/rest/services
- **API:** https://maps.minotnd.org/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.minotnd.org

`government.usgis_maps_minotnd_services.list` · `GET /services` · passed 3/3 live tests, ~159 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_minotnd_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Basemap Services 2 (maps.minotnd.org)

`government.usgis_maps_minotnd_top1.get` · `GET /services/Basemap_Services_2/FeatureServer/0/query` · passed 3/3 live tests, ~766 ms

A basemap containing layers such as parcels, streets, addresses and boundary lines that can be used as a base to create other maps.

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
  "action": "government.usgis_maps_minotnd_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Minot Parcels with plat links (maps.minotnd.org)

`government.usgis_maps_minotnd_top2.get` · `GET /services/Minot_Parcels_with_plat_links/FeatureServer/14/query` · passed 3/3 live tests, ~157 ms

The parcel layer published from SDE and containing the table links for plats, tax statements and the assessor cards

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
  "action": "government.usgis_maps_minotnd_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Airport (maps.minotnd.org)

`government.usgis_maps_minotnd_top3.get` · `GET /services/Airport/FeatureServer/0/query` · passed 3/3 live tests, ~389 ms

The Minot International Airport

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
  "action": "government.usgis_maps_minotnd_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by maps.minotnd.org

`government.usgis_maps_minotnd_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~70 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Basemap_Services_2"` |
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
  "action": "government.usgis_maps_minotnd_rows.get",
  "inputs": {
    "service": "Basemap_Services_2",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.minotnd.org.

