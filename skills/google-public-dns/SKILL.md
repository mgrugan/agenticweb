# Google Public DNS Lookup

Look up the public DNS records of any domain: which mail servers it uses, and whether its email sender rules (SPF and DMARC) are set up, which matters for getting campaign emails delivered.

- **Category:** web
- **Website:** https://developers.google.com/speed/public-dns/docs/doh/json
- **API:** https://dns.google
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### IP addresses a website points to (A records)

`web.google_public_dns_dns.get` · `GET /resolve` · passed 3/3 live tests, ~9 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `name` | yes | string | `"example.com"` |
| `type` | yes | string | `"A"` |

Example:

```json
{
  "action": "web.google_public_dns_dns.get",
  "inputs": {
    "name": "example.com",
    "type": "A"
  }
}
```

### Name servers (DNS hosting provider) for a domain

`web.google_public_dns_dns2.get` · `GET /resolve` · passed 3/3 live tests, ~9 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `name` | yes | string | `"example.com"` |
| `type` | yes | string | `"NS"` |

Example:

```json
{
  "action": "web.google_public_dns_dns2.get",
  "inputs": {
    "name": "example.com",
    "type": "NS"
  }
}
```

## Site map

Crawled 3 page(s) on https://developers.google.com.
Forms found: 3 (3 search).
OpenSearch: https://developers.google.com/s/opensearch.xml, https://developers.google.com/s/opensearch.xml?hl=he

## Not used

- `/resolve`: failed live test: unstable response shape
- `/resolve`: failed live test: unstable response shape
- `/resolve`: failed live test: unstable response shape

