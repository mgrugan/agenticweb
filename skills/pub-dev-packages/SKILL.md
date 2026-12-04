# pub.dev Dart and Flutter Packages

Research packages for Flutter and Dart apps: search by keyword and see likes, 30-day downloads and quality score.

- **Category:** developer
- **Website:** https://pub.dev/help/api
- **API:** https://pub.dev
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search packages by keyword (names only, best match first)

`developer.pub_packages_packages.search` · `GET /api/search` · passed 3/3 live tests, ~84 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"http"` |

Example:

```json
{
  "action": "developer.pub_packages_packages.search",
  "inputs": {
    "q": "http"
  }
}
```

### Likes, 30-day downloads and quality points for a package

`developer.pub_packages_stats.get` · `GET /api/packages/{name}/score` · passed 3/3 live tests, ~26 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `name` | yes | string | `"http"` |

Example:

```json
{
  "action": "developer.pub_packages_stats.get",
  "inputs": {
    "name": "http"
  }
}
```

### Latest version, description and release history of a package

`developer.pub_packages_packages.get` · `GET /api/packages/{name}` · passed 3/3 live tests, ~34 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `name` | yes | string | `"http"` |

Example:

```json
{
  "action": "developer.pub_packages_packages.get",
  "inputs": {
    "name": "http"
  }
}
```

## Site map

Crawled 3 page(s) on https://pub.dev.
Forms found: 3 (3 search).
OpenSearch: https://pub.dev/osd.xml

