# Military Association of Atheists & Freethinkers

The official website of Military Association of Atheists & Freethinkers: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://militaryatheists.org
- **API:** https://militaryatheists.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Military Association of Atheists & Freethi…

`social.usnonprofit_military_news.search` · `GET /posts` · passed 3/3 live tests, ~843 ms

Latest news, announcements and notices published on the official website of Military Association of Atheists & Freethinkers, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_military_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Military Association of Atheists & Free…

`social.usnonprofit_military_pages.search` · `GET /pages` · passed 3/3 live tests, ~787 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Military Association of Atheists & Freethinkers.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_military_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Military Association of Atheists…

`social.usnonprofit_military_search.search` · `GET /search` · passed 3/3 live tests, ~1109 ms

Search all news and pages on the official website of Military Association of Atheists & Freethinkers and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"spiritual"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_military_search.search",
  "inputs": {
    "search": "spiritual",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://militaryatheists.org.

