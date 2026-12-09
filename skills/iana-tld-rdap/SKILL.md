# IANA Top-Level Domain Registry

Look up who runs a domain ending such as .com, .io or .shop, and find the official registration-data server for every domain ending.

- **Category:** web
- **Website:** https://www.iana.org/domains/root/db
- **API:** https://rdap.iana.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Who operates a domain ending (TLD) and its name servers

`web.iana_tld_rdap_domains.get` · `GET /domain/{tld}` · passed 3/3 live tests, ~251 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `tld` | yes | string | `"com"` |

Example:

```json
{
  "action": "web.iana_tld_rdap_domains.get",
  "inputs": {
    "tld": "com"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.iana.org.

