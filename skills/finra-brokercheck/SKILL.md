# FINRA BrokerCheck

Check US brokerage firms and individual brokers: registration status, addresses, licences and disclosure flags.

- **Category:** finance
- **Website:** https://brokercheck.finra.org/
- **API:** https://api.brokercheck.finra.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search US brokerage firms by name

`finance.finra_brokercheck_firms.search` · `GET /search/firm` · passed 3/3 live tests, ~208 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"goldman"` |
| `nrows` | no | integer |  |

Example:

```json
{
  "action": "finance.finra_brokercheck_firms.search",
  "inputs": {
    "query": "goldman"
  }
}
```

### Get a brokerage firm's record by CRD number

`finance.finra_brokercheck_firms.get` · `GET /search/firm/{crd}` · passed 3/3 live tests, ~148 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `crd` | yes | string | `"361"` |

Example:

```json
{
  "action": "finance.finra_brokercheck_firms.get",
  "inputs": {
    "crd": "361"
  }
}
```

### Search individual brokers by name

`finance.finra_brokercheck_individuals.search` · `GET /search/individual` · passed 3/3 live tests, ~209 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"smith"` |
| `nrows` | no | integer |  |

Example:

```json
{
  "action": "finance.finra_brokercheck_individuals.search",
  "inputs": {
    "query": "smith"
  }
}
```

### Get an individual broker's record by CRD number

`finance.finra_brokercheck_individuals.get` · `GET /search/individual/{crd}` · passed 3/3 live tests, ~169 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `crd` | yes | string | `"1327992"` |

Example:

```json
{
  "action": "finance.finra_brokercheck_individuals.get",
  "inputs": {
    "crd": "1327992"
  }
}
```

## Site map

Crawled 1 page(s) on https://brokercheck.finra.org.

