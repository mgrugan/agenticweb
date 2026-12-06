# PubTator3 (NCBI biomedical literature)

Search biomedical papers with genes, diseases and chemicals already tagged, and look up the standard id of a biomedical entity.

- **Category:** science
- **Website:** https://www.ncbi.nlm.nih.gov/research/pubtator3/api
- **API:** https://www.ncbi.nlm.nih.gov
- **robots.txt:** 76 rules apply, crawl delay 5s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search PubMed papers by text or entity

`science.us_pubtator3_literature.search` · `GET /research/pubtator3-api/search/` · passed 3/3 live tests, ~604 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `text` | yes | string | `"telehealth"` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "science.us_pubtator3_literature.search",
  "inputs": {
    "text": "telehealth"
  }
}
```

### Find the standard id of a gene, disease or chemical

`science.us_pubtator3_entities.search` · `GET /research/pubtator3-api/entity/autocomplete/` · passed 3/3 live tests, ~154 ms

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

