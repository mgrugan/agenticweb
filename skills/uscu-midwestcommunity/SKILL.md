# Midwest Community Credit Union

The official website of Midwest Community Credit Union (Defiance, OH): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://midwestcommunity.org
- **API:** https://midwestcommunity.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Midwest Community Credit Union

`finance.uscu_midwestcommunit_news.search` · `GET /posts` · passed 3/3 live tests, ~2957 ms

Latest news, announcements and notices published on the official website of Midwest Community Credit Union (Defiance, OH), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_midwestcommunit_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Midwest Community Credit Union

`finance.uscu_midwestcommunit_pages.search` · `GET /pages` · passed 3/3 live tests, ~3092 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Midwest Community Credit Union (Defiance, OH).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_midwestcommunit_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Midwest Community Credit Union

`finance.uscu_midwestcommunit_search.search` · `GET /search` · passed 3/3 live tests, ~2679 ms

Search all news and pages on the official website of Midwest Community Credit Union (Defiance, OH) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"protect"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_midwestcommunit_search.search",
  "inputs": {
    "search": "protect",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://midwestcommunity.org.

