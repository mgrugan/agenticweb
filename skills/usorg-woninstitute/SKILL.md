# Won Institute of Graduate Studies

The official website of Won Institute of Graduate Studies: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://www.woninstitute.edu
- **API:** https://www.woninstitute.edu/wp-json/wp/v2
- **robots.txt:** 16 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Won Institute of Graduate Studies

`business.usorg_woninstitute_news.search` · `GET /posts` · passed 3/3 live tests, ~1027 ms

Latest news, announcements and notices published on the official website of Won Institute of Graduate Studies, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_woninstitute_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Won Institute of Graduate Studies

`business.usorg_woninstitute_pages.search` · `GET /pages` · passed 3/3 live tests, ~1422 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Won Institute of Graduate Studies.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_woninstitute_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Won Institute of Graduate Studies

`business.usorg_woninstitute_search.search` · `GET /search` · passed 3/3 live tests, ~323 ms

Search all news and pages on the official website of Won Institute of Graduate Studies and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"representatives"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_woninstitute_search.search",
  "inputs": {
    "search": "representatives",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.woninstitute.edu.

