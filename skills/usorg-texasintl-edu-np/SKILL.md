# Texas international college mitrapark

The official website of Texas international college mitrapark: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://texasintl.edu.np
- **API:** https://texasintl.edu.np/wp-json/wp/v2
- **robots.txt:** 6 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Texas international college mitrapark

`business.usorg_texasintl_np_news.search` · `GET /posts` · passed 3/3 live tests, ~1146 ms

Latest news, announcements and notices published on the official website of Texas international college mitrapark, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_texasintl_np_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Texas international college mitrapark

`business.usorg_texasintl_np_pages.search` · `GET /pages` · passed 3/3 live tests, ~889 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Texas international college mitrapark.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_texasintl_np_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Texas international college mitr…

`business.usorg_texasintl_np_search.search` · `GET /search` · passed 3/3 live tests, ~1552 ms

Search all news and pages on the official website of Texas international college mitrapark and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"eligibility"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_texasintl_np_search.search",
  "inputs": {
    "search": "eligibility",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://texasintl.edu.np.
Publishes llms.txt.

