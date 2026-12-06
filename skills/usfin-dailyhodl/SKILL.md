# The Daily Hodl

The official website of The Daily Hodl: latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://dailyhodl.com
- **API:** https://dailyhodl.com/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Daily Hodl

`finance.usfin_dailyhodl_news.search` · `GET /posts` · passed 3/3 live tests, ~616 ms

Latest news, announcements and notices published on the official website of The Daily Hodl, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_dailyhodl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Daily Hodl

`finance.usfin_dailyhodl_pages.search` · `GET /pages` · passed 3/3 live tests, ~886 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Daily Hodl.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_dailyhodl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://dailyhodl.com.

## Not used

- `/search`: failed live test: empty list

