# Octopus Energy Tariffs

Public tariff data from a large UK energy supplier: current products, standing charges and unit rates by region, including half-hourly Agile prices. Useful as a UK retail energy price benchmark.

- **Category:** business
- **Website:** https://developer.octopus.energy/rest/guides/
- **API:** https://api.octopus.energy
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### List energy products currently on sale

`business.octopus_energy_tarif_energy.list` · `GET /v1/products/` · passed 3/3 live tests, ~360 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page_size` | no | integer | `5` |

Example:

```json
{
  "action": "business.octopus_energy_tarif_energy.list",
  "inputs": {
    "page_size": 5
  }
}
```

### Get a product's tariffs and prices for every UK region

`business.octopus_energy_tarif_energy.get` · `GET /v1/products/{productCode}/` · passed 3/3 live tests, ~322 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `productCode` | yes | string | `"AGILE-24-10-01"` |

Example:

```json
{
  "action": "business.octopus_energy_tarif_energy.get",
  "inputs": {
    "productCode": "AGILE-24-10-01"
  }
}
```

### Find which electricity region a UK postcode is in

`business.octopus_energy_tarif_energy2.list` · `GET /v1/industry/grid-supply-points/` · passed 3/3 live tests, ~208 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `postcode` | yes | string | `"SW1A1AA"` |

Example:

```json
{
  "action": "business.octopus_energy_tarif_energy2.list",
  "inputs": {
    "postcode": "SW1A1AA"
  }
}
```

### Get electricity unit rates over time for a tariff

`business.octopus_energy_tarif_energy2.get` · `GET /v1/products/{productCode}/electricity-tariffs/{tariffCode}/standard-unit-rates/` · passed 3/3 live tests, ~309 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `productCode` | yes | string | `"AGILE-24-10-01"` |
| `tariffCode` | yes | string | `"E-1R-AGILE-24-10-01-C"` |
| `page_size` | no | integer | `5` |

Example:

```json
{
  "action": "business.octopus_energy_tarif_energy2.get",
  "inputs": {
    "productCode": "AGILE-24-10-01",
    "tariffCode": "E-1R-AGILE-24-10-01-C",
    "page_size": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://developer.octopus.energy.

