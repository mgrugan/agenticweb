# SFFILM

The official website of SFFILM: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://sffilm.org
- **API:** https://sffilm.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from SFFILM

`social.usnonprofit_sffilm_news.search` · `GET /posts` · passed 3/3 live tests, ~835 ms

Latest news, announcements and notices published on the official website of SFFILM, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sffilm_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of SFFILM

`social.usnonprofit_sffilm_pages.search` · `GET /pages` · passed 3/3 live tests, ~920 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of SFFILM.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sffilm_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://sffilm.org.

## Not used

- `/search`: failed live test: timeout

