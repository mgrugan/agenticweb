# Green Web Foundation

Check whether a website is hosted on green (renewable-powered) servers, and how carbon-intensive the electricity grid is where a server is located.

- **Category:** web
- **Website:** https://developers.thegreenwebfoundation.org/api/greencheck/v3/check-single-domain/
- **API:** https://api.thegreenwebfoundation.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Is a website hosted on green energy?

`web.green_web_check_sustainability.get` · `GET /api/v3/greencheck/{domain}` · passed 3/3 live tests, ~1863 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `domain` | yes | string | `"wikipedia.org"` |

Example:

```json
{
  "action": "web.green_web_check_sustainability.get",
  "inputs": {
    "domain": "wikipedia.org"
  }
}
```

### Carbon intensity of the electricity grid at a server's location

`web.green_web_check_sustainability2.get` · `GET /api/v3/ip-to-co2intensity/{ip}` · passed 3/3 live tests, ~2168 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ip` | yes | string | `"8.8.8.8"` |

Example:

```json
{
  "action": "web.green_web_check_sustainability2.get",
  "inputs": {
    "ip": "8.8.8.8"
  }
}
```

## Site map

Crawled 3 page(s) on https://developers.thegreenwebfoundation.org.

