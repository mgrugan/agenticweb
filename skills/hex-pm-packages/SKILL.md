# Hex.pm Elixir Packages

Research packages for the Elixir and Erlang languages: search by keyword and see download counts, versions and links.

- **Category:** developer
- **Website:** https://hexdocs.pm/hex/Mix.Tasks.Hex.html
- **API:** https://hex.pm
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Downloads (all time, recent, week, day), versions and links for a package

`developer.hex_pm_packages_packages.get` · `GET /api/packages/{name}` · passed 3/3 live tests, ~108 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `name` | yes | string | `"phoenix"` |

Example:

```json
{
  "action": "developer.hex_pm_packages_packages.get",
  "inputs": {
    "name": "phoenix"
  }
}
```

### Search packages, most downloaded first

`developer.hex_pm_packages_packages.search` · `GET /api/packages` · passed 3/3 live tests, ~551 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"phoenix"` |
| `sort` | no | string |  |

Example:

```json
{
  "action": "developer.hex_pm_packages_packages.search",
  "inputs": {
    "search": "phoenix"
  }
}
```

## Site map

Crawled 1 page(s) on https://hexdocs.pm.
Forms found: 1 (1 search).

