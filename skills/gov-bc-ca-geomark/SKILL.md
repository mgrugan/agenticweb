# GeoMark Web Service REST

The Geomark Web Service allows you to create and share geographic areas of interest over the web in a variety of formats and coordinate systems. This service is especially helpful when you need to share an area of interest with people who require that the data be in a different format, or they use d

- **Category:** data
- **Website:** https://dpdd.atlassian.net/servicedesk/customer/portal/1/group/7/
- **API:** https://apps.gov.bc.ca/pub/geomark
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get information about a particular geomark

`data.gov_bc_ca_geomark_info.get` · `GET /geomarks/{geomarkId}.{fileFormatExtension}` · passed 3/3 live tests, ~1572 ms

The attribution can be downloaded as a info file format. The download files can then be processed by a client application to access the geomark info fields and to get the URLs to the geometry download resources.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `geomarkId` | yes | string | `"gm-abcdefghijklmnopqrstuv0bcislands"` |
| `fileFormatExtension` | yes | string (json, xml, kml, kmz, shp, …) | `"json"` |
| `srid` | no | integer (4326, 3005, 3857, 26907, 26908, …) |  |

Example:

```json
{
  "action": "data.gov_bc_ca_geomark_info.get",
  "inputs": {
    "geomarkId": "gm-abcdefghijklmnopqrstuv0bcislands",
    "fileFormatExtension": "json"
  }
}
```

### Gets the bounding box of the geomark

`data.gov_bc_ca_geomark_boundingbox.get` · `GET /geomarks/{geomarkId}/boundingBox.{fileFormatExtension}` · passed 3/3 live tests, ~998 ms

The source geomarks can be specified by with the geomarkUrl parameter. Repeat the parameter if sourcing from multiple geomarks

| Input | Required | Type | Tested with |
|---|---|---|---|
| `geomarkId` | yes | string | `"gm-abcdefghijklmnopqrstuv0bcislands"` |
| `fileFormatExtension` | yes | string (json, xml, kml, kmz, shp, …) | `"json"` |
| `srid` | no | integer (4326, 3005, 3857, 26907, 26908, …) |  |

Example:

```json
{
  "action": "data.gov_bc_ca_geomark_boundingbox.get",
  "inputs": {
    "geomarkId": "gm-abcdefghijklmnopqrstuv0bcislands",
    "fileFormatExtension": "json"
  }
}
```

### Get the feature and attribution of the geomark

`data.gov_bc_ca_geomark_feature.get` · `GET /geomarks/{geomarkId}/feature.{fileFormatExtension}` · passed 3/3 live tests, ~1438 ms

The geomark feature resource returns a single spatial feature with either a single (Point, LineString, Polygon) or multi-part geometry (MultiPoint, MultiLineString, MultiPolygon) and the geomark attribution. The geometry and attribution can be downloaded as a spatial download file format in a supported coordinate system. The download files can then be used in a desktop GIS application (e.g. ArcMap

| Input | Required | Type | Tested with |
|---|---|---|---|
| `geomarkId` | yes | string | `"gm-abcdefghijklmnopqrstuv0bcislands"` |
| `fileFormatExtension` | yes | string (json, xml, kml, kmz, shp, …) | `"json"` |
| `srid` | no | integer (4326, 3005, 3857, 26907, 26908, …) |  |

Example:

```json
{
  "action": "data.gov_bc_ca_geomark_feature.get",
  "inputs": {
    "geomarkId": "gm-abcdefghijklmnopqrstuv0bcislands",
    "fileFormatExtension": "json"
  }
}
```

### Get the individual geometries within a multi-part geometry

`data.gov_bc_ca_geomark_parts.get` · `GET /geomarks/{geomarkId}/parts.{fileFormatExtension}` · passed 3/3 live tests, ~131 ms

The geomark parts resource returns a one or more spatial features. One for each part of the Geomark's geomerty. Each part contains a single (Point, LineString, Polygon) geometry and the geomark attribution.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `geomarkId` | yes | string | `"gm-abcdefghijklmnopqrstuv0bcislands"` |
| `fileFormatExtension` | yes | string (json, xml, kml, kmz, shp, …) | `"json"` |
| `srid` | no | integer (4326, 3005, 3857, 26907, 26908, …) |  |

Example:

```json
{
  "action": "data.gov_bc_ca_geomark_parts.get",
  "inputs": {
    "geomarkId": "gm-abcdefghijklmnopqrstuv0bcislands",
    "fileFormatExtension": "json"
  }
}
```

### Gets a single spatial point representative of the geomark

`data.gov_bc_ca_geomark_point.get` · `GET /geomarks/{geomarkId}/point.{fileFormatExtension}` · passed 3/3 live tests, ~257 ms

The geomark point resource returns a single spatial feature with a single Point and the geomark attribution. The point geometry will be created from the first geometry part of the Geomark. Point geomarks will return the first Point part in the geomark. LineString geomarks will return the first coordinate of the first LineString part in the geomark. Polygon geomarks will return the centroid or anot

| Input | Required | Type | Tested with |
|---|---|---|---|
| `geomarkId` | yes | string | `"gm-abcdefghijklmnopqrstuv0bcislands"` |
| `fileFormatExtension` | yes | string (json, xml, kml, kmz, shp, …) | `"json"` |
| `srid` | no | integer (4326, 3005, 3857, 26907, 26908, …) |  |

Example:

```json
{
  "action": "data.gov_bc_ca_geomark_point.get",
  "inputs": {
    "geomarkId": "gm-abcdefghijklmnopqrstuv0bcislands",
    "fileFormatExtension": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://dpdd.atlassian.net.

