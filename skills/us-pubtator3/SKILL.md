# PubTator3 (NCBI biomedical literature)

Search biomedical papers with genes, diseases and chemicals already tagged, and look up the standard id of a biomedical entity.

- **Category:** science
- **Website:** https://www.ncbi.nlm.nih.gov/research/pubtator3/api
- **API:** https://www.ncbi.nlm.nih.gov
- **robots.txt:** 77 rules apply, crawl delay 5s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find the standard id of a gene, disease or chemical

`science.us_pubtator3_entities.search` · `GET /research/pubtator3-api/entity/autocomplete/` · passed 3/3 live tests, ~871 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"remdesivir"` |

Example:

```json
{
  "action": "science.us_pubtator3_entities.search",
  "inputs": {
    "query": "remdesivir"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.ncbi.nlm.nih.gov.

## Not used

- `/research/pubtator3-api/search/`: failed live test: HTTP 400

