# American Enterprise Institute

The official website of American Enterprise Institute: latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.aei.org
- **API:** https://www.aei.org/wp-json/wp/v2
- **robots.txt:** 29 rules apply, crawl delay 45s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Enterprise Institute

`finance.usfin_aei_news.search` · `GET /posts` · passed 3/3 live tests, ~572 ms

Latest news, announcements and notices published on the official website of American Enterprise Institute, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_aei_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Enterprise Institute

`finance.usfin_aei_pages.search` · `GET /pages` · passed 3/3 live tests, ~998 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Enterprise Institute.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_aei_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.aei.org.

## Not used

- `/search`: failed live test: HTTP 403

