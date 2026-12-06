# RubyGems

Research Ruby packages (gems): search by keyword and see total downloads, latest version, authors and homepage for any gem.

- **Category:** developer
- **Website:** https://guides.rubygems.org/rubygems-org-api/
- **API:** https://rubygems.org
- **robots.txt:** 5 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Downloads, latest version, authors and links for a gem

`developer.rubygems_packages.get` · `GET /api/v1/gems/{name}.json` · passed 3/3 live tests, ~86 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `name` | yes | string | `"rails"` |

Example:

```json
{
  "action": "developer.rubygems_packages.get",
  "inputs": {
    "name": "rails"
  }
}
```

### Search gems by keyword with download counts

`developer.rubygems_packages.search` · `GET /api/v1/search.json` · passed 3/3 live tests, ~151 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"rails"` |

Example:

```json
{
  "action": "developer.rubygems_packages.search",
  "inputs": {
    "query": "rails"
  }
}
```

### Latest version number of a gem

`developer.rubygems_packages2.get` · `GET /api/v1/versions/{name}/latest.json` · passed 3/3 live tests, ~169 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `name` | yes | string | `"rails"` |

Example:

```json
{
  "action": "developer.rubygems_packages2.get",
  "inputs": {
    "name": "rails"
  }
}
```

## Site map

Crawled 3 page(s) on https://guides.rubygems.org.
Publishes llms.txt.

