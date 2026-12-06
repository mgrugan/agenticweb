# NEON (National Ecological Observatory Network)

Details of the US National Science Foundation's 81 ecological field sites and the open data products they collect, from bird counts to soil temperature.

- **Category:** science
- **Website:** https://data.neonscience.org/data-api/
- **API:** https://data.neonscience.org
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Describe a NEON data product and where it is collected

`science.us_neon_ecology_ecology.get` · `GET /api/v0/products/{productCode}` · passed 3/3 live tests, ~126 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `productCode` | yes | string | `"DP1.10003.001"` |

Example:

```json
{
  "action": "science.us_neon_ecology_ecology.get",
  "inputs": {
    "productCode": "DP1.10003.001"
  }
}
```

### Describe a NEON field site and its available data

`science.us_neon_ecology_ecology2.get` · `GET /api/v0/sites/{siteCode}` · passed 3/3 live tests, ~110 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `siteCode` | yes | string | `"ABBY"` |

Example:

```json
{
  "action": "science.us_neon_ecology_ecology2.get",
  "inputs": {
    "siteCode": "ABBY"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.neonscience.org.

