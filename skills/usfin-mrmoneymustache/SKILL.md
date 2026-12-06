# Mr. Money Mustache

The official website of Mr. Money Mustache: latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.mrmoneymustache.com
- **API:** https://www.mrmoneymustache.com/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Mr. Money Mustache

`finance.usfin_mrmoneymustach_news.search` · `GET /posts` · passed 3/3 live tests, ~550 ms

Latest news, announcements and notices published on the official website of Mr. Money Mustache, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_mrmoneymustach_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Mr. Money Mustache

`finance.usfin_mrmoneymustach_pages.search` · `GET /pages` · passed 3/3 live tests, ~807 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Mr. Money Mustache.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_mrmoneymustach_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Mr. Money Mustache

`finance.usfin_mrmoneymustach_search.search` · `GET /search` · passed 3/3 live tests, ~367 ms

Search all news and pages on the official website of Mr. Money Mustache and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"retirement"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usfin_mrmoneymustach_search.search",
  "inputs": {
    "search": "retirement",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.mrmoneymustache.com.

