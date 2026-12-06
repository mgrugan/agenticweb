# Evidence In Motion

The official website of Evidence In Motion: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://evidenceinmotion.com
- **API:** https://evidenceinmotion.com/wp-json/wp/v2
- **robots.txt:** 9 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Evidence In Motion

`business.usorg_evidenceinmoti_news.search` · `GET /posts` · passed 3/3 live tests, ~734 ms

Latest news, announcements and notices published on the official website of Evidence In Motion, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_evidenceinmoti_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Evidence In Motion

`business.usorg_evidenceinmoti_pages.search` · `GET /pages` · passed 3/3 live tests, ~88 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Evidence In Motion.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_evidenceinmoti_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Evidence In Motion

`business.usorg_evidenceinmoti_search.search` · `GET /search` · passed 3/3 live tests, ~1511 ms

Search all news and pages on the official website of Evidence In Motion and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"strengthening"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_evidenceinmoti_search.search",
  "inputs": {
    "search": "strengthening",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://evidenceinmotion.com.
Publishes llms.txt.

