# Graham and Carolyn Holloway Family Foundation

The official website of Graham and Carolyn Holloway Family Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://hollowayfamilyfoundation.org
- **API:** https://hollowayfamilyfoundation.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Graham and Carolyn Holloway Family Foundation

`social.usnonprofit_holloway_news.search` · `GET /posts` · passed 3/3 live tests, ~2570 ms

Latest news, announcements and notices published on the official website of Graham and Carolyn Holloway Family Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_holloway_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Graham and Carolyn Holloway Family Foun…

`social.usnonprofit_holloway_pages.search` · `GET /pages` · passed 3/3 live tests, ~2072 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Graham and Carolyn Holloway Family Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_holloway_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Graham and Carolyn Holloway Fami…

`social.usnonprofit_holloway_search.search` · `GET /search` · passed 3/3 live tests, ~1467 ms

Search all news and pages on the official website of Graham and Carolyn Holloway Family Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"newsletter"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_holloway_search.search",
  "inputs": {
    "search": "newsletter",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://hollowayfamilyfoundation.org.

