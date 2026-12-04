# DB-IP Free Geolocation

Find the country, region and city of an IP address.

- **Category:** places
- **Website:** https://db-ip.com/api/doc.php
- **API:** https://api.db-ip.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Country, region and city of an IP address

`places.db_ip_free_geolocation.get` · `GET /v2/free/{ip}` · passed 3/3 live tests, ~55 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ip` | yes | string | `"8.8.8.8"` |

Example:

```json
{
  "action": "places.db_ip_free_geolocation.get",
  "inputs": {
    "ip": "8.8.8.8"
  }
}
```

## Site map

Crawled 3 page(s) on https://db-ip.com.
Forms found: 4 (0 search).
OpenSearch: https://db-ip.com/search.xml

