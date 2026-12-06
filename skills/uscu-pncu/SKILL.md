# Polish National Credit Union

The official website of Polish National Credit Union (Chicopee, MA): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.pncu.com
- **API:** https://www.pncu.com/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Polish National Credit Union

`finance.uscu_pncu_news.search` · `GET /posts` · passed 3/3 live tests, ~985 ms

Latest news, announcements and notices published on the official website of Polish National Credit Union (Chicopee, MA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_pncu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Polish National Credit Union

`finance.uscu_pncu_pages.search` · `GET /pages` · passed 3/3 live tests, ~1997 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Polish National Credit Union (Chicopee, MA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_pncu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Polish National Credit Union

`finance.uscu_pncu_search.search` · `GET /search` · passed 3/3 live tests, ~1081 ms

Search all news and pages on the official website of Polish National Credit Union (Chicopee, MA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"meeting"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_pncu_search.search",
  "inputs": {
    "search": "meeting",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.pncu.com.
Publishes llms.txt.

