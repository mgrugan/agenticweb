# INSPIRE HEP Physics Literature

Search physics research papers with titles, authors and citation counts, useful for advanced physics teaching and student projects.

- **Category:** science
- **Website:** https://github.com/inspirehep/rest-api-doc
- **API:** https://inspirehep.net
- **robots.txt:** 11 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search physics papers

`science.inspire_hep_physics_papers.search` · `GET /api/literature` · passed 3/3 live tests, ~2263 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"title higgs boson"` |
| `size` | yes | integer | `2` |
| `fields` | yes | string | `"titles,authors.full_name,citation_count"` |

Example:

```json
{
  "action": "science.inspire_hep_physics_papers.search",
  "inputs": {
    "q": "title higgs boson",
    "size": 2,
    "fields": "titles,authors.full_name,citation_count"
  }
}
```

## Site map

Crawled 3 page(s) on https://github.com.
Forms found: 3 (0 search).
OpenSearch: https://github.com/opensearch.xml
Publishes llms.txt.

