# Public Interest Registry (.org domains)

Official registration record for any .org domain: registration and expiry dates, registrar and status.

- **Category:** web
- **Website:** https://thenew.org/org-people/domain-products/rdap/
- **API:** https://rdap.publicinterestregistry.org
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Registration details of a .org domain

`web.pir_rdap_domains.get` · `GET /rdap/domain/{domain}` · passed 3/3 live tests, ~139 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `domain` | yes | string | `"wikipedia.org"` |

Example:

```json
{
  "action": "web.pir_rdap_domains.get",
  "inputs": {
    "domain": "wikipedia.org"
  }
}
```

## Site map

Crawled 0 page(s) on https://thenew.org.

