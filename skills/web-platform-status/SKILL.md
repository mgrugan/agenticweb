# Web Platform Status (Baseline)

Find out whether a web feature (for example CSS grid) works in all major browsers and since when - helps decide if a design or site feature is safe to use.

- **Category:** web
- **Website:** https://webstatus.dev/
- **API:** https://api.webstatus.dev
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search web features and their browser support

`web.web_platform_status_browsers.search` · `GET /v1/features` · passed 3/3 live tests, ~248 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `page_size` | no | integer | `5` |

Example:

```json
{
  "action": "web.web_platform_status_browsers.search",
  "inputs": {
    "page_size": 5
  }
}
```

### Browser support of one web feature

`web.web_platform_status_browsers.get` · `GET /v1/features/{feature_id}` · passed 3/3 live tests, ~100 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `feature_id` | yes | string | `"grid"` |

Example:

```json
{
  "action": "web.web_platform_status_browsers.get",
  "inputs": {
    "feature_id": "grid"
  }
}
```

## Site map

Crawled 1 page(s) on https://webstatus.dev.

