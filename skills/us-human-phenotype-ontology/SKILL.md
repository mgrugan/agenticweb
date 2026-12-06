# Human Phenotype Ontology (Jackson Laboratory)

Search the standard vocabulary of human disease symptoms and signs used in clinical and rare-disease data.

- **Category:** health
- **Website:** https://ontology.jax.org/api/hp/docs
- **API:** https://ontology.jax.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search phenotype terms

`health.us_human_phenotype_o_ontology.search` · `GET /api/hp/search` · passed 3/3 live tests, ~171 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"seizure"` |
| `limit` | yes | integer | `5` |

Example:

```json
{
  "action": "health.us_human_phenotype_o_ontology.search",
  "inputs": {
    "q": "seizure",
    "limit": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://ontology.jax.org.

