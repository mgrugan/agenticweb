# Verisign Domain Registration (.com / .net)

Official registration record for any .com or .net domain: when it was registered, when it expires, which registrar holds it and its status.

- **Category:** web
- **Website:** https://www.verisign.com/en_US/domain-names/registration-data-access-protocol/index.xhtml
- **API:** https://rdap.verisign.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Registration details of a .com domain

`web.verisign_rdap_domains.get` · `GET /com/v1/domain/{domain}` · passed 3/3 live tests, ~157 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `domain` | yes | string | `"example.com"` |

Example:

```json
{
  "action": "web.verisign_rdap_domains.get",
  "inputs": {
    "domain": "example.com"
  }
}
```

### Registration details of a .net domain

`web.verisign_rdap_domains2.get` · `GET /net/v1/domain/{domain}` · passed 3/3 live tests, ~112 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `domain` | yes | string | `"example.net"` |

Example:

```json
{
  "action": "web.verisign_rdap_domains2.get",
  "inputs": {
    "domain": "example.net"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.verisign.com.
Forms found: 6 (6 search).

