# Legistar Web API (US city councils)

List council bodies and legislation types for US cities and counties that publish their records through Legistar.

- **Category:** government
- **Website:** https://webapi.legistar.com/Help
- **API:** https://webapi.legistar.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Council bodies and committees

`government.us_legistar_web_api_council.get` · `GET /v1/{client}/bodies` · passed 3/3 live tests, ~113 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `client` | yes | string | `"seattle"` |

Example:

```json
{
  "action": "government.us_legistar_web_api_council.get",
  "inputs": {
    "client": "seattle"
  }
}
```

### Types of legislation

`government.us_legistar_web_api_council2.get` · `GET /v1/{client}/mattertypes` · passed 3/3 live tests, ~76 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `client` | yes | string | `"seattle"` |

Example:

```json
{
  "action": "government.us_legistar_web_api_council2.get",
  "inputs": {
    "client": "seattle"
  }
}
```

### Legislation status values

`government.us_legistar_web_api_council3.get` · `GET /v1/{client}/matterstatuses` · passed 3/3 live tests, ~79 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `client` | yes | string | `"seattle"` |

Example:

```json
{
  "action": "government.us_legistar_web_api_council3.get",
  "inputs": {
    "client": "seattle"
  }
}
```

## Site map

Crawled 3 page(s) on https://webapi.legistar.com.

