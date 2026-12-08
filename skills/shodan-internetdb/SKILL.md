# Shodan InternetDB

Fast free lookup of what is publicly known about a server's IP address: open ports, host names and known vulnerabilities.

- **Category:** web
- **Website:** https://internetdb.shodan.io/
- **API:** https://internetdb.shodan.io
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Open ports, host names and known vulnerabilities for an IP address

`web.shodan_internetdb_security.get` · `GET /{ip}` · passed 3/3 live tests, ~17 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ip` | yes | string | `"8.8.8.8"` |

Example:

```json
{
  "action": "web.shodan_internetdb_security.get",
  "inputs": {
    "ip": "8.8.8.8"
  }
}
```

## Site map

Crawled 3 page(s) on https://internetdb.shodan.io.

