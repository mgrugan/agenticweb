# ValuePenguin

The official website of ValuePenguin: latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.valuepenguin.com
- **API:** https://www.valuepenguin.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from ValuePenguin

`finance.usfin_valuepenguin_news.search` · `GET /posts` · passed 3/3 live tests, ~603 ms

Latest news, announcements and notices published on the official website of ValuePenguin, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_valuepenguin_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of ValuePenguin

`finance.usfin_valuepenguin_pages.search` · `GET /pages` · passed 3/3 live tests, ~434 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of ValuePenguin.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_valuepenguin_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of ValuePenguin

`finance.usfin_valuepenguin_search.search` · `GET /search` · passed 3/3 live tests, ~391 ms

Search all news and pages on the official website of ValuePenguin and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"marketplace"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usfin_valuepenguin_search.search",
  "inputs": {
    "search": "marketplace",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.valuepenguin.com.
Publishes llms.txt.

