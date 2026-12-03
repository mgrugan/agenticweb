# bng2latlong

Convert an OSGB36 easting and northing (British National Grid) to WGS84 latitude and longitude.

- **Category:** places
- **Website:** https://www.getthedata.com/bng2latlong
- **API:** https://api.getthedata.com
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Returns latitude and longitude for the given easting and northing

`places.getthedata_bng2latlo_bng2latlong.get` · `GET /bng2latlong/{easting}/{northing}` · passed 3/3 live tests, ~2094 ms

Takes an OSGB36 easting and northing (British National Grid) and returns the geographically equivalent WGS84 latitude and longitude. #### A successful request returns the following fields: * status - this will be `ok` * easting - the easting provided in the request * northing - the northing provided in the request * latitude - the latitude of the converted coordinates * longitude - the longitude o

| Input | Required | Type | Tested with |
|---|---|---|---|
| `easting` | yes | integer | `326897` |
| `northing` | yes | integer | `673919` |

Example:

```json
{
  "action": "places.getthedata_bng2latlo_bng2latlong.get",
  "inputs": {
    "easting": 326897,
    "northing": 673919
  }
}
```

## Site map

Crawled 3 page(s) on https://www.getthedata.com.

