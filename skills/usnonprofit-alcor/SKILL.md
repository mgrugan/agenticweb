# Alcor Life Extension Foundation

The official website of Alcor Life Extension Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.alcor.org
- **API:** https://www.alcor.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Alcor Life Extension Foundation

`social.usnonprofit_alcor_news.search` · `GET /posts` · passed 3/3 live tests, ~696 ms

Latest news, announcements and notices published on the official website of Alcor Life Extension Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_alcor_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Alcor Life Extension Foundation

`social.usnonprofit_alcor_pages.search` · `GET /pages` · passed 3/3 live tests, ~594 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Alcor Life Extension Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_alcor_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.alcor.org.

## Not used

- `/search`: failed live test: empty list

