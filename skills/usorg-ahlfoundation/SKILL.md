# AHL Foundation

The official website of AHL Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://www.ahlfoundation.org
- **API:** https://www.ahlfoundation.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from AHL Foundation

`business.usorg_ahlfoundation_news.search` · `GET /posts` · passed 3/3 live tests, ~3474 ms

Latest news, announcements and notices published on the official website of AHL Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_ahlfoundation_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of AHL Foundation

`business.usorg_ahlfoundation_pages.search` · `GET /pages` · passed 3/3 live tests, ~1600 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of AHL Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_ahlfoundation_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of AHL Foundation

`business.usorg_ahlfoundation_search.search` · `GET /search` · passed 3/3 live tests, ~1914 ms

Search all news and pages on the official website of AHL Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"fundraising"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_ahlfoundation_search.search",
  "inputs": {
    "search": "fundraising",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ahlfoundation.org.

