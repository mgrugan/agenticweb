# Observatory of Economic Complexity

World trade totals from the BACI dataset: trade value by year or by exporting country, for quick trade-flow sizing.

- **Category:** data
- **Website:** https://oec.world/en/resources/api
- **API:** https://oec.world
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get world trade value grouped by year or by exporting country

`data.oec_world_trade_trade.list` · `GET /api/olap-proxy/data.jsonrecords` · passed 3/3 live tests, ~124 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `cube` | yes | string | `"trade_i_baci_a_92"` |
| `drilldowns` | yes | string | `"Exporter Country"` |
| `measures` | yes | string | `"Trade Value"` |
| `Year` | no | integer |  |

Example:

```json
{
  "action": "data.oec_world_trade_trade.list",
  "inputs": {
    "cube": "trade_i_baci_a_92",
    "drilldowns": "Exporter Country",
    "measures": "Trade Value"
  }
}
```

## Site map

Crawled 3 page(s) on https://oec.world.

