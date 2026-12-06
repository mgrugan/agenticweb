# Jump$tart Coalition

The official website of Jump$tart Coalition: latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.jumpstart.org
- **API:** https://www.jumpstart.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Jump$tart Coalition

`finance.usfin_jumpstart_news.search` · `GET /posts` · passed 3/3 live tests, ~884 ms

Latest news, announcements and notices published on the official website of Jump$tart Coalition, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_jumpstart_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Jump$tart Coalition

`finance.usfin_jumpstart_pages.search` · `GET /pages` · passed 3/3 live tests, ~463 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Jump$tart Coalition.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_jumpstart_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Jump$tart Coalition

`finance.usfin_jumpstart_search.search` · `GET /search` · passed 3/3 live tests, ~365 ms

Search all news and pages on the official website of Jump$tart Coalition and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"spotlight"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usfin_jumpstart_search.search",
  "inputs": {
    "search": "spotlight",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.jumpstart.org.

