# RIPEstat Internet Statistics

How much internet infrastructure a country has: number of networks, address space and routed prefixes over time, from the RIPE NCC.

- **Category:** data
- **Website:** https://stat.ripe.net/docs/02.data-api/
- **API:** https://stat.ripe.net
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get a country's count of networks and IP address space over time

`data.ripestat_country_int_internet.get` · `GET /data/country-resource-stats/data.json` · passed 3/3 live tests, ~1892 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `resource` | yes | string | `"de"` |
| `starttime` | no | string |  |

Example:

```json
{
  "action": "data.ripestat_country_int_internet.get",
  "inputs": {
    "resource": "de"
  }
}
```

### Get how many registered and routed networks a country has

`data.ripestat_country_int_internet2.get` · `GET /data/country-asns/data.json` · passed 3/3 live tests, ~2997 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `resource` | yes | string | `"de"` |
| `lod` | no | integer |  |

Example:

```json
{
  "action": "data.ripestat_country_int_internet2.get",
  "inputs": {
    "resource": "de"
  }
}
```

## Site map

Crawled 3 page(s) on https://stat.ripe.net.

