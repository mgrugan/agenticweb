# Scholarship America

The official website of Scholarship America: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.scholarshipamerica.org
- **API:** https://www.scholarshipamerica.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Scholarship America

`social.usnonprofit_scholars_news.search` · `GET /posts` · passed 3/3 live tests, ~1038 ms

Latest news, announcements and notices published on the official website of Scholarship America, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_scholars_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Scholarship America

`social.usnonprofit_scholars_pages.search` · `GET /pages` · passed 3/3 live tests, ~1156 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Scholarship America.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_scholars_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.scholarshipamerica.org.

## Not used

- `/search`: failed live test: empty list

