# ipwho.is IP Geolocation

Find where an IP address is located: country, region, city, timezone, currency and internet provider - handy for geo-targeting and checking visitor locations.

- **Category:** places
- **Website:** https://ipwhois.io/documentation
- **API:** https://ipwho.is
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Location, timezone and provider of an IP address

`places.ipwhois_geolocation_geolocation.get` · `GET /{ip}` · passed 3/3 live tests, ~179 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ip` | yes | string | `"8.8.8.8"` |
| `lang` | no | string |  |

Example:

```json
{
  "action": "places.ipwhois_geolocation_geolocation.get",
  "inputs": {
    "ip": "8.8.8.8"
  }
}
```

## Site map

Crawled 3 page(s) on https://ipwhois.io.

