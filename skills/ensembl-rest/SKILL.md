# Ensembl Genomes

Look up a gene in humans or other species and get its location, type and description.

- **Category:** science
- **Website:** https://rest.ensembl.org
- **API:** https://rest.ensembl.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Look up a gene by its symbol

`science.ensembl_rest_genetics.get` · `GET /lookup/symbol/{species}/{symbol}` · passed 3/3 live tests, ~2477 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `species` | yes | string | `"homo_sapiens"` |
| `symbol` | yes | string | `"BRCA2"` |

Example:

```json
{
  "action": "science.ensembl_rest_genetics.get",
  "inputs": {
    "species": "homo_sapiens",
    "symbol": "BRCA2"
  }
}
```

## Site map

Crawled 3 page(s) on https://rest.ensembl.org.

