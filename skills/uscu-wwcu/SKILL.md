# Westmoreland Water Credit Union

The official website of Westmoreland Water Credit Union (Greensburg, PA): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.wwcu.org
- **API:** https://www.wwcu.org/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Westmoreland Water Credit Union

`finance.uscu_wwcu_news.search` · `GET /posts` · passed 3/3 live tests, ~503 ms

Latest news, announcements and notices published on the official website of Westmoreland Water Credit Union (Greensburg, PA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_wwcu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Westmoreland Water Credit Union

`finance.uscu_wwcu_pages.search` · `GET /pages` · passed 3/3 live tests, ~1007 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Westmoreland Water Credit Union (Greensburg, PA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_wwcu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Westmoreland Water Credit Union

`finance.uscu_wwcu_search.search` · `GET /search` · passed 3/3 live tests, ~1322 ms

Search all news and pages on the official website of Westmoreland Water Credit Union (Greensburg, PA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"insurance"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_wwcu_search.search",
  "inputs": {
    "search": "insurance",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.wwcu.org.

