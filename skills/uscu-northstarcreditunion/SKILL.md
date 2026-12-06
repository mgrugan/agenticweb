# North Star Credit Union

The official website of North Star Credit Union (Cook, MN): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://northstarcreditunion.org
- **API:** https://northstarcreditunion.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from North Star Credit Union

`finance.uscu_northstarcredit_news.search` · `GET /posts` · passed 3/3 live tests, ~865 ms

Latest news, announcements and notices published on the official website of North Star Credit Union (Cook, MN), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_northstarcredit_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of North Star Credit Union

`finance.uscu_northstarcredit_pages.search` · `GET /pages` · passed 3/3 live tests, ~559 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of North Star Credit Union (Cook, MN).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_northstarcredit_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of North Star Credit Union

`finance.uscu_northstarcredit_search.search` · `GET /search` · passed 3/3 live tests, ~546 ms

Search all news and pages on the official website of North Star Credit Union (Cook, MN) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"adventure"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_northstarcredit_search.search",
  "inputs": {
    "search": "adventure",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://northstarcreditunion.org.

