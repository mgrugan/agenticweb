# EU Sanctions Map

Overview of every sanctions regime in force in the EU: which country or theme it targets, the measures applied (asset freezes, arms embargoes, trade bans) and the legal acts behind them.

- **Category:** finance
- **Website:** https://www.sanctionsmap.eu/
- **API:** https://www.sanctionsmap.eu
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### All EU sanctions regimes with their measures

`finance.eu_sanctions_map_sanctions.get` · `GET /api/v1/regime` · passed 3/3 live tests, ~899 ms

Example:

```json
{
  "action": "finance.eu_sanctions_map_sanctions.get",
  "inputs": {}
}
```

### Details of one sanctions regime, including legal acts and guidance

`finance.eu_sanctions_map_sanctions2.get` · `GET /api/v1/regime/{id}` · passed 3/3 live tests, ~1097 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | integer | `1` |

Example:

```json
{
  "action": "finance.eu_sanctions_map_sanctions2.get",
  "inputs": {
    "id": 1
  }
}
```

## Site map

Crawled 1 page(s) on https://www.sanctionsmap.eu.

