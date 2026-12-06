# Helping Abused Neglected Disadvantaged Youth

The official website of Helping Abused Neglected Disadvantaged Youth: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.handyinc.org
- **API:** https://www.handyinc.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Helping Abused Neglected Disadvantaged Youth

`social.usnonprofit_handyinc_news.search` · `GET /posts` · passed 3/3 live tests, ~1162 ms

Latest news, announcements and notices published on the official website of Helping Abused Neglected Disadvantaged Youth, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_handyinc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Helping Abused Neglected Disadvantaged …

`social.usnonprofit_handyinc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1089 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Helping Abused Neglected Disadvantaged Youth.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_handyinc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Helping Abused Neglected Disadva…

`social.usnonprofit_handyinc_search.search` · `GET /search` · passed 3/3 live tests, ~724 ms

Search all news and pages on the official website of Helping Abused Neglected Disadvantaged Youth and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"school"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_handyinc_search.search",
  "inputs": {
    "search": "school",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.handyinc.org.
Publishes llms.txt.

