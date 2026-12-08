# PubMed Central ID Converter

Convert between PubMed ids, PubMed Central ids and DOIs for a paper.

- **Category:** science
- **Website:** https://pmc.ncbi.nlm.nih.gov/tools/id-converter-api/
- **API:** https://pmc.ncbi.nlm.nih.gov
- **robots.txt:** 9 rules apply, crawl delay 1s
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Convert article ids

`science.us_pmc_id_converter_literature.list` · `GET /tools/idconv/api/v1/articles/` · passed 3/3 live tests, ~89 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ids` | yes | string | `"PMC3531190"` |
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "science.us_pmc_id_converter_literature.list",
  "inputs": {
    "ids": "PMC3531190",
    "format": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://pmc.ncbi.nlm.nih.gov.
Forms found: 9 (9 search).

