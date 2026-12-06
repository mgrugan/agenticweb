# Cheetah Conservation Fund

The official website of Cheetah Conservation Fund: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://cheetah.org
- **API:** https://cheetah.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Cheetah Conservation Fund

`social.usnonprofit_cheetah_news.search` · `GET /posts` · passed 3/3 live tests, ~3124 ms

Latest news, announcements and notices published on the official website of Cheetah Conservation Fund, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cheetah_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Cheetah Conservation Fund

`social.usnonprofit_cheetah_pages.search` · `GET /pages` · passed 3/3 live tests, ~3733 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Cheetah Conservation Fund.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cheetah_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://cheetah.org.

## Not used

- `/search`: failed live test: timeout

