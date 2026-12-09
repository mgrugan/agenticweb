# Packagist PHP Packages

Research PHP packages: search by keyword, see the most popular packages this week, and get total, monthly and daily install counts for any package.

- **Category:** developer
- **Website:** https://packagist.org/apidoc
- **API:** https://packagist.org
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Most installed packages of the past week

`developer.packagist_php_packag_charts.get` · `GET /explore/popular.json` · passed 3/3 live tests, ~170 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `per_page` | no | integer | `10` |

Example:

```json
{
  "action": "developer.packagist_php_packag_charts.get",
  "inputs": {
    "per_page": 10
  }
}
```

### Total number of PHP packages, versions and installs

`developer.packagist_php_packag_stats.get` · `GET /statistics.json` · passed 3/3 live tests, ~219 ms

Example:

```json
{
  "action": "developer.packagist_php_packag_stats.get",
  "inputs": {}
}
```

### Search PHP packages with download and favourite counts

`developer.packagist_php_packag_packages.search` · `GET /search.json` · passed 3/3 live tests, ~145 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"laravel"` |
| `per_page` | no | integer | `5` |

Example:

```json
{
  "action": "developer.packagist_php_packag_packages.search",
  "inputs": {
    "q": "laravel",
    "per_page": 5
  }
}
```

### Total, monthly and daily installs of a package

`developer.packagist_php_packag_downloads.get` · `GET /packages/{vendor}/{package}/stats.json` · passed 3/3 live tests, ~279 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `vendor` | yes | string | `"laravel"` |
| `package` | yes | string | `"framework"` |

Example:

```json
{
  "action": "developer.packagist_php_packag_downloads.get",
  "inputs": {
    "vendor": "laravel",
    "package": "framework"
  }
}
```

## Site map

Crawled 3 page(s) on https://packagist.org.
Forms found: 6 (3 search).
OpenSearch: https://packagist.org/search.osd?v=1796660064

