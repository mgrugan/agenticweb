# PyPI Download Stats

See how many times a Python package was downloaded in the last day, week and month, and its daily downloads over the past six months.

- **Category:** developer
- **Website:** https://pypistats.org/api/
- **API:** https://pypistats.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Downloads in the last day, week and month

`developer.pypi_stats_downloads.get` · `GET /api/packages/{package}/recent` · passed 3/3 live tests, ~320 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `package` | yes | string | `"django"` |

Example:

```json
{
  "action": "developer.pypi_stats_downloads.get",
  "inputs": {
    "package": "django"
  }
}
```

### Daily downloads for the past 180 days

`developer.pypi_stats_downloads2.get` · `GET /api/packages/{package}/overall` · passed 3/3 live tests, ~173 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `package` | yes | string | `"django"` |
| `mirrors` | no | boolean |  |

Example:

```json
{
  "action": "developer.pypi_stats_downloads2.get",
  "inputs": {
    "package": "django"
  }
}
```

### Daily downloads split by operating system (Windows, Linux, Mac)

`developer.pypi_stats_downloads3.get` · `GET /api/packages/{package}/system` · passed 3/3 live tests, ~296 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `package` | yes | string | `"django"` |

Example:

```json
{
  "action": "developer.pypi_stats_downloads3.get",
  "inputs": {
    "package": "django"
  }
}
```

## Site map

Crawled 3 page(s) on https://pypistats.org.
Forms found: 1 (0 search).

