# Hazel K. Goddess Fund for Stroke Research in Women

The official website of Hazel K. Goddess Fund for Stroke Research in Women: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.thegoddessfund.org
- **API:** https://www.thegoddessfund.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Hazel K. Goddess Fund for Stroke Research …

`social.usnonprofit_thegodde_news.search` · `GET /posts` · passed 3/3 live tests, ~1110 ms

Latest news, announcements and notices published on the official website of Hazel K. Goddess Fund for Stroke Research in Women, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_thegodde_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Hazel K. Goddess Fund for Stroke Resear…

`social.usnonprofit_thegodde_pages.search` · `GET /pages` · passed 3/3 live tests, ~950 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Hazel K. Goddess Fund for Stroke Research in Women.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_thegodde_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Hazel K. Goddess Fund for Stroke…

`social.usnonprofit_thegodde_search.search` · `GET /search` · passed 3/3 live tests, ~453 ms

Search all news and pages on the official website of Hazel K. Goddess Fund for Stroke Research in Women and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"mindfulness"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_thegodde_search.search",
  "inputs": {
    "search": "mindfulness",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.thegoddessfund.org.

