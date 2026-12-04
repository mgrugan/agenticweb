# Flathub Linux App Store

See the most popular and trending desktop apps on Flathub, the Linux app store, and check any app's description and install numbers over time.

- **Category:** shopping
- **Website:** https://flathub.org/api/v2/docs
- **API:** https://flathub.org
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Store listing of one app: name, summary, description, categories, releases

`shopping.flathub_linux_apps_apps.get` · `GET /api/v2/appstream/{appId}` · passed 3/3 live tests, ~111 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `appId` | yes | string | `"org.mozilla.firefox"` |

Example:

```json
{
  "action": "shopping.flathub_linux_apps_apps.get",
  "inputs": {
    "appId": "org.mozilla.firefox"
  }
}
```

### Total installs and installs per day and per country for one app

`shopping.flathub_linux_apps_stats.get` · `GET /api/v2/stats/{appId}` · passed 3/3 live tests, ~112 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `appId` | yes | string | `"org.mozilla.firefox"` |

Example:

```json
{
  "action": "shopping.flathub_linux_apps_stats.get",
  "inputs": {
    "appId": "org.mozilla.firefox"
  }
}
```

### Most installed apps recently

`shopping.flathub_linux_apps_charts.get` · `GET /api/v2/collection/popular` · passed 3/3 live tests, ~140 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page` | yes | integer | `1` |
| `per_page` | yes | integer | `5` |
| `locale` | no | string |  |

Example:

```json
{
  "action": "shopping.flathub_linux_apps_charts.get",
  "inputs": {
    "page": 1,
    "per_page": 5
  }
}
```

### Apps growing fastest in installs

`shopping.flathub_linux_apps_charts2.get` · `GET /api/v2/collection/trending` · passed 3/3 live tests, ~140 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page` | yes | integer | `1` |
| `per_page` | yes | integer | `5` |
| `locale` | no | string |  |

Example:

```json
{
  "action": "shopping.flathub_linux_apps_charts2.get",
  "inputs": {
    "page": 1,
    "per_page": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://flathub.org.

