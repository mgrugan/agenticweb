# Octopus Energy Public Tariffs (UK)

List current UK energy tariffs with their details, and find the electricity grid region for a postcode.

- **Category:** data
- **Website:** https://developer.octopus.energy/rest/guides/endpoints
- **API:** https://api.octopus.energy
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### List available energy tariffs

`data.octopus_energy_produ_energy.list` · `GET /v1/products/` · passed 3/3 live tests, ~191 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page_size` | yes | integer | `5` |

Example:

```json
{
  "action": "data.octopus_energy_produ_energy.list",
  "inputs": {
    "page_size": 5
  }
}
```

### Get the details and rates links of a tariff

`data.octopus_energy_produ_energy.get` · `GET /v1/products/{code}/` · passed 3/3 live tests, ~163 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `code` | yes | string | `"AGILE-24-10-01"` |

Example:

```json
{
  "action": "data.octopus_energy_produ_energy.get",
  "inputs": {
    "code": "AGILE-24-10-01"
  }
}
```

### Find the electricity grid region for a UK postcode

`data.octopus_energy_produ_energy2.list` · `GET /v1/industry/grid-supply-points/` · passed 3/3 live tests, ~126 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `postcode` | yes | string | `"SW1A1AA"` |

Example:

```json
{
  "action": "data.octopus_energy_produ_energy2.list",
  "inputs": {
    "postcode": "SW1A1AA"
  }
}
```

## Site map

Crawled 0 page(s) on https://developer.octopus.energy.

