# GeoJS IP Lookup

Free IP address lookup: country, city, coordinates, timezone and network owner.

- **Category:** places
- **Website:** https://www.geojs.io/docs/v1/endpoints/geo/
- **API:** https://get.geojs.io
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### City, region, country, timezone and network of an IP address

`places.geojs_ip_geolocation.get` · `GET /v1/ip/geo/{ip}.json` · passed 3/3 live tests, ~16 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ip` | yes | string | `"8.8.8.8"` |

Example:

```json
{
  "action": "places.geojs_ip_geolocation.get",
  "inputs": {
    "ip": "8.8.8.8"
  }
}
```

### Country of an IP address

`places.geojs_ip_geolocation2.get` · `GET /v1/ip/country/{ip}.json` · passed 3/3 live tests, ~16 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ip` | yes | string | `"8.8.8.8"` |

Example:

```json
{
  "action": "places.geojs_ip_geolocation2.get",
  "inputs": {
    "ip": "8.8.8.8"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.geojs.io.
Forms found: 3 (0 search).

