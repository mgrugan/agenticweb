# Norfolk Community Credit Union

The official website of Norfolk Community Credit Union (Norfolk, MA): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://norfolkcommunityfcu.org
- **API:** https://norfolkcommunityfcu.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Norfolk Community Credit Union

`finance.uscu_norfolkcommunit_news.search` · `GET /posts` · passed 3/3 live tests, ~551 ms

Latest news, announcements and notices published on the official website of Norfolk Community Credit Union (Norfolk, MA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_norfolkcommunit_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Norfolk Community Credit Union

`finance.uscu_norfolkcommunit_pages.search` · `GET /pages` · passed 3/3 live tests, ~238 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Norfolk Community Credit Union (Norfolk, MA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_norfolkcommunit_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Norfolk Community Credit Union

`finance.uscu_norfolkcommunit_search.search` · `GET /search` · passed 3/3 live tests, ~743 ms

Search all news and pages on the official website of Norfolk Community Credit Union (Norfolk, MA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"banking"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_norfolkcommunit_search.search",
  "inputs": {
    "search": "banking",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://norfolkcommunityfcu.org.

