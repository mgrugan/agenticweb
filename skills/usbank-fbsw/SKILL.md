# FirstBank Southwest

The official website of FirstBank Southwest (Amarillo, TX): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.fbsw.com
- **API:** https://www.fbsw.com/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from FirstBank Southwest

`finance.usbank_fbsw_news.search` · `GET /posts` · passed 3/3 live tests, ~6248 ms

Latest news, announcements and notices published on the official website of FirstBank Southwest (Amarillo, TX), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_fbsw_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of FirstBank Southwest

`finance.usbank_fbsw_pages.search` · `GET /pages` · passed 3/3 live tests, ~4120 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of FirstBank Southwest (Amarillo, TX).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_fbsw_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of FirstBank Southwest

`finance.usbank_fbsw_search.search` · `GET /search` · passed 3/3 live tests, ~5251 ms

Search all news and pages on the official website of FirstBank Southwest (Amarillo, TX) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"consecutive"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_fbsw_search.search",
  "inputs": {
    "search": "consecutive",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.fbsw.com.
Publishes llms.txt.

