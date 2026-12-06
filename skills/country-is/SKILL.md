# country.is IP to Country

The simplest way to find which country an IP address belongs to.

- **Category:** places
- **Website:** https://country.is/
- **API:** https://api.country.is
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Country of an IP address

`places.country_is_geolocation.get` · `GET /{ip}` · passed 3/3 live tests, ~65 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ip` | yes | string | `"8.8.8.8"` |

Example:

```json
{
  "action": "places.country_is_geolocation.get",
  "inputs": {
    "ip": "8.8.8.8"
  }
}
```

## Site map

Crawled 1 page(s) on https://country.is.
Publishes llms.txt.

