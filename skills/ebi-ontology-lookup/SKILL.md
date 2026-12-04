# EMBL-EBI Ontology Lookup Service

Search hundreds of scientific and medical ontologies to map free-text labels to standard term IDs.

- **Category:** science
- **Website:** https://www.ebi.ac.uk/ols4/help
- **API:** https://www.ebi.ac.uk
- **robots.txt:** 170 rules apply, crawl delay 10s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get details of one ontology

`science.ebi_ontology_lookup_ontology.get` · `GET /ols4/api/ontologies/{ontology}` · passed 3/3 live tests, ~253 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ontology` | yes | string | `"mondo"` |

Example:

```json
{
  "action": "science.ebi_ontology_lookup_ontology.get",
  "inputs": {
    "ontology": "mondo"
  }
}
```

### Search ontology terms by label

`science.ebi_ontology_lookup_ontology.search` · `GET /ols4/api/search` · passed 3/3 live tests, ~570 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"diabetes"` |
| `ontology` | no | string |  |
| `rows` | yes | integer | `3` |

Example:

```json
{
  "action": "science.ebi_ontology_lookup_ontology.search",
  "inputs": {
    "q": "diabetes",
    "rows": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://www.ebi.ac.uk.

