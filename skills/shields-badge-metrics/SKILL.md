# Shields.io Quick Metrics

Get a single headline number for an open-source project in one call: GitHub stars, weekly npm downloads, monthly Python downloads or Docker pulls.

- **Category:** developer
- **Website:** https://shields.io/badges
- **API:** https://img.shields.io
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Weekly downloads of a JavaScript package

`developer.shields_badge_metric_metrics.get` · `GET /npm/dw/{package}.json` · passed 3/3 live tests, ~332 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `package` | yes | string | `"react"` |

Example:

```json
{
  "action": "developer.shields_badge_metric_metrics.get",
  "inputs": {
    "package": "react"
  }
}
```

### Monthly downloads of a Python package

`developer.shields_badge_metric_metrics2.get` · `GET /pypi/dm/{package}.json` · passed 3/3 live tests, ~594 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `package` | yes | string | `"django"` |

Example:

```json
{
  "action": "developer.shields_badge_metric_metrics2.get",
  "inputs": {
    "package": "django"
  }
}
```

### Number of GitHub stars of a project

`developer.shields_badge_metric_metrics3.get` · `GET /github/stars/{owner}/{repo}.json` · passed 3/3 live tests, ~960 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `owner` | yes | string | `"django"` |
| `repo` | yes | string | `"django"` |

Example:

```json
{
  "action": "developer.shields_badge_metric_metrics3.get",
  "inputs": {
    "owner": "django",
    "repo": "django"
  }
}
```

### Total pulls of a Docker image

`developer.shields_badge_metric_metrics4.get` · `GET /docker/pulls/{namespace}/{image}.json` · passed 3/3 live tests, ~1017 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `namespace` | yes | string | `"library"` |
| `image` | yes | string | `"nginx"` |

Example:

```json
{
  "action": "developer.shields_badge_metric_metrics4.get",
  "inputs": {
    "namespace": "library",
    "image": "nginx"
  }
}
```

## Site map

Crawled 3 page(s) on https://shields.io.
Publishes llms.txt.

