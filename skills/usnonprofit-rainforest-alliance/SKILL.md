# Rainforest Alliance

The official website of Rainforest Alliance: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.rainforest-alliance.org
- **API:** https://www.rainforest-alliance.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Rainforest Alliance

`social.usnonprofit_rainfore_news.search` · `GET /posts` · passed 3/3 live tests, ~1775 ms

Latest news, announcements and notices published on the official website of Rainforest Alliance, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_rainfore_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Rainforest Alliance

`social.usnonprofit_rainfore_pages.search` · `GET /pages` · passed 3/3 live tests, ~1872 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Rainforest Alliance.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_rainfore_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.rainforest-alliance.org.
Publishes llms.txt.

## Not used

- `/search`: failed live test: empty list

