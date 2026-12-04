# Y Combinator Startup Directory

Browse startups funded by Y Combinator: the top companies, and all companies working in a field such as marketing, with their description, team size, status and website.

- **Category:** business
- **Website:** https://github.com/yc-oss/api
- **API:** https://yc-oss.github.io
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Y Combinator's top companies

`business.yc_startup_directory_startups.get` · `GET /api/companies/top.json` · passed 3/3 live tests, ~43 ms

Example:

```json
{
  "action": "business.yc_startup_directory_startups.get",
  "inputs": {}
}
```

### Index of all available fields, industries and batches with company counts

`business.yc_startup_directory_startups2.get` · `GET /api/meta.json` · passed 3/3 live tests, ~33 ms

Example:

```json
{
  "action": "business.yc_startup_directory_startups2.get",
  "inputs": {}
}
```

### Startups in a field, e.g. marketing, e-commerce or analytics

`business.yc_startup_directory_startups3.get` · `GET /api/tags/{tag}.json` · passed 3/3 live tests, ~52 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `tag` | yes | string | `"marketing"` |

Example:

```json
{
  "action": "business.yc_startup_directory_startups3.get",
  "inputs": {
    "tag": "marketing"
  }
}
```

## Site map

Crawled 3 page(s) on https://github.com.
Forms found: 3 (0 search).
OpenSearch: https://github.com/opensearch.xml
Publishes llms.txt.

