# LittleSis

Trace ties between US companies, executives, lobbyists, donors and officials: board seats, donations, ownership.

- **Category:** business
- **Website:** https://littlesis.org/api
- **API:** https://littlesis.org
- **robots.txt:** 0 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search people and organisations

`business.littlesis_power_netw_influence.search` · `GET /api/entities/search` · passed 3/3 live tests, ~215 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"blackrock"` |

Example:

```json
{
  "action": "business.littlesis_power_netw_influence.search",
  "inputs": {
    "q": "blackrock"
  }
}
```

### Get a person or organisation by id

`business.littlesis_power_netw_influence.get` · `GET /api/entities/{entityId}` · passed 3/3 live tests, ~153 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `entityId` | yes | string | `"14629"` |

Example:

```json
{
  "action": "business.littlesis_power_netw_influence.get",
  "inputs": {
    "entityId": "14629"
  }
}
```

### List an entity's relationships

`business.littlesis_power_netw_influence2.get` · `GET /api/entities/{entityId}/relationships` · passed 3/3 live tests, ~700 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `entityId` | yes | string | `"14629"` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "business.littlesis_power_netw_influence2.get",
  "inputs": {
    "entityId": "14629"
  }
}
```

## Site map

Crawled 3 page(s) on https://littlesis.org.
Forms found: 4 (3 search).

