# California Black Media

The official website of California Black Media: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.cablackmedia.org
- **API:** https://www.cablackmedia.org/wp-json/wp/v2
- **robots.txt:** 9 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from California Black Media

`social.usnonprofit_cablackm_news.search` · `GET /posts` · passed 3/3 live tests, ~609 ms

Latest news, announcements and notices published on the official website of California Black Media, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cablackm_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of California Black Media

`social.usnonprofit_cablackm_pages.search` · `GET /pages` · passed 3/3 live tests, ~1227 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of California Black Media.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cablackm_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.cablackmedia.org.

## Not used

- `/search`: failed live test: empty list

