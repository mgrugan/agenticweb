# ARIN Registry (North American internet numbers)

Find which organisation holds a North American IP address block or network number.

- **Category:** developer
- **Website:** https://www.arin.net/resources/registry/whois/rdap/
- **API:** https://rdap.arin.net
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Registration of the network holding an IP address

`developer.us_arin_rdap_internet.get` · `GET /registry/ip/{ip}` · passed 3/3 live tests, ~59 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ip` | yes | string | `"8.8.8.8"` |

Example:

```json
{
  "action": "developer.us_arin_rdap_internet.get",
  "inputs": {
    "ip": "8.8.8.8"
  }
}
```

### Registration of an autonomous system number

`developer.us_arin_rdap_internet2.get` · `GET /registry/autnum/{asn}` · passed 3/3 live tests, ~695 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `asn` | yes | string | `"15169"` |

Example:

```json
{
  "action": "developer.us_arin_rdap_internet2.get",
  "inputs": {
    "asn": "15169"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.arin.net.

