# OpenAlex

Open catalogue of the world's research: find papers and researchers with citation counts.

- **Category:** science
- **Website:** https://docs.openalex.org
- **API:** https://api.openalex.org
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find research papers on a topic

`science.openalex_research_works.search` · `GET /works` · passed 3/3 live tests, ~477 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"climate change coffee"` |
| `per-page` | no | integer |  |
| `select` | no | string |  |

Example:

```json
{
  "action": "science.openalex_research_works.search",
  "inputs": {
    "search": "climate change coffee"
  }
}
```

### Find a researcher

`science.openalex_research_authors.search` · `GET /authors` · passed 3/3 live tests, ~125 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"jennifer doudna"` |
| `per-page` | no | integer |  |
| `select` | no | string |  |

Example:

```json
{
  "action": "science.openalex_research_authors.search",
  "inputs": {
    "search": "jennifer doudna"
  }
}
```

## Site map

Crawled 0 page(s) on https://docs.openalex.org.

