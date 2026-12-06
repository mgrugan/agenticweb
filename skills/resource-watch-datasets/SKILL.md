# Resource Watch

World Resources Institute's catalogue of environmental and sustainability datasets: emissions, water risk, forests, energy and more, with sources and descriptions.

- **Category:** science
- **Website:** https://resource-watch.github.io/doc-api/
- **API:** https://api.resourcewatch.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search environmental datasets by keyword

`science.resource_watch_datas_datasets.search` · `GET /v1/dataset` · passed 3/3 live tests, ~332 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"emissions"` |

Example:

```json
{
  "action": "science.resource_watch_datas_datasets.search",
  "inputs": {
    "search": "emissions"
  }
}
```

## Site map

Crawled 3 page(s) on https://resource-watch.github.io.

