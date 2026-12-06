# Silverton Mountain

The official website of Silverton Mountain: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://silvertonmountain.com
- **API:** https://silvertonmountain.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Silverton Mountain

`government.uscity_silvertonmoun_news.search` · `GET /posts` · passed 3/3 live tests, ~1781 ms

Latest news, announcements and notices published on the official website of Silverton Mountain, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_silvertonmoun_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Silverton Mountain

`government.uscity_silvertonmoun_pages.search` · `GET /pages` · passed 3/3 live tests, ~1822 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Silverton Mountain.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_silvertonmoun_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Silverton Mountain

`government.uscity_silvertonmoun_search.search` · `GET /search` · passed 3/3 live tests, ~1088 ms

Search all news and pages on the official website of Silverton Mountain and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"season"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_silvertonmoun_search.search",
  "inputs": {
    "search": "season",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://silvertonmountain.com.

