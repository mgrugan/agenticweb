# Cert Spotter Certificate Search

See the SSL certificates that have been issued for a domain and its subdomains - useful for site audits and for discovering a brand's subdomains.

- **Category:** web
- **Website:** https://sslmate.com/help/reference/ct_search_api_v1
- **API:** https://api.certspotter.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### SSL certificates issued for a domain

`web.cert_spotter_ssl.list` · `GET /v1/issuances` · passed 3/3 live tests, ~48 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `domain` | yes | string | `"example.com"` |
| `include_subdomains` | no | boolean |  |
| `expand` | no | string |  |

Example:

```json
{
  "action": "web.cert_spotter_ssl.list",
  "inputs": {
    "domain": "example.com"
  }
}
```

## Site map

Crawled 3 page(s) on https://sslmate.com.
Forms found: 1 (0 search).

