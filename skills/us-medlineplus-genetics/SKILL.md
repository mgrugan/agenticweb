# MedlinePlus Genetics (US National Library of Medicine)

Plain-language summaries of genetic conditions and genes for biology lessons: what they are, how they are inherited and how common they are.

- **Category:** health
- **Website:** https://medlineplus.gov/about/developers/geneticsdatafilesapi/
- **API:** https://medlineplus.gov
- **robots.txt:** 15 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Summary of a genetic condition

`health.us_medlineplus_genet_genetics.get` · `GET /download/genetics/condition/{conditionFile}` · passed 3/3 live tests, ~127 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `conditionFile` | yes | string | `"sickle-cell-disease.json"` |

Example:

```json
{
  "action": "health.us_medlineplus_genet_genetics.get",
  "inputs": {
    "conditionFile": "sickle-cell-disease.json"
  }
}
```

### Summary of a gene

`health.us_medlineplus_genet_genetics2.get` · `GET /download/genetics/gene/{geneFile}` · passed 3/3 live tests, ~115 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `geneFile` | yes | string | `"hbb.json"` |

Example:

```json
{
  "action": "health.us_medlineplus_genet_genetics2.get",
  "inputs": {
    "geneFile": "hbb.json"
  }
}
```

## Site map

Crawled 3 page(s) on https://medlineplus.gov.
Forms found: 3 (3 search).

