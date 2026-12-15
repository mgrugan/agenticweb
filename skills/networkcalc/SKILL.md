# NetworkCalc Site Checks

Quick technical checks for a website: all its DNS records in one call, its domain registration dates, and details of its SSL certificate including expiry date.

- **Category:** web
- **Website:** https://networkcalc.com/api/docs/
- **API:** https://networkcalc.com
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### All DNS records (A, MX, NS, TXT...) of a domain in one call

`web.networkcalc_dns.get` · `GET /api/dns/lookup/{hostname}` · passed 3/3 live tests, ~112 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `hostname` | yes | string | `"example.com"` |

Example:

```json
{
  "action": "web.networkcalc_dns.get",
  "inputs": {
    "hostname": "example.com"
  }
}
```

### Domain registration and expiry dates

`web.networkcalc_domains.get` · `GET /api/dns/whois/{hostname}` · passed 3/3 live tests, ~238 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `hostname` | yes | string | `"example.com"` |

Example:

```json
{
  "action": "web.networkcalc_domains.get",
  "inputs": {
    "hostname": "example.com"
  }
}
```

### SSL certificate of a website: issuer, validity and expiry

`web.networkcalc_ssl.get` · `GET /api/security/certificate/{hostname}` · passed 3/3 live tests, ~123 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `hostname` | yes | string | `"example.com"` |

Example:

```json
{
  "action": "web.networkcalc_ssl.get",
  "inputs": {
    "hostname": "example.com"
  }
}
```

## Site map

Crawled 3 page(s) on https://networkcalc.com.
Forms found: 1 (0 search).
Publishes llms.txt.

