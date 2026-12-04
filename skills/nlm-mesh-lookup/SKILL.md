# NLM MeSH Lookup

Match free-text medical terms to standard MeSH subject headings and their identifiers, for tagging and normalising health data.

- **Category:** health
- **Website:** https://id.nlm.nih.gov/mesh/swagger/ui
- **API:** https://id.nlm.nih.gov
- **robots.txt:** 7 rules apply, crawl delay 2s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find MeSH descriptors by label

`health.nlm_mesh_lookup_mesh.get` · `GET /mesh/lookup/descriptor` · passed 3/3 live tests, ~50 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `label` | yes | string | `"diabetes"` |
| `match` | yes | string | `"contains"` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "health.nlm_mesh_lookup_mesh.get",
  "inputs": {
    "label": "diabetes",
    "match": "contains",
    "limit": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://id.nlm.nih.gov.

