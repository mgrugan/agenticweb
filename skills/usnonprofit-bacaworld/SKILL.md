# Bikers Against Child Abuse

The official website of Bikers Against Child Abuse: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://bacaworld.org
- **API:** https://bacaworld.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Bikers Against Child Abuse

`social.usnonprofit_bacaworl_news.search` · `GET /posts` · passed 3/3 live tests, ~1065 ms

Latest news, announcements and notices published on the official website of Bikers Against Child Abuse, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bacaworl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Bikers Against Child Abuse

`social.usnonprofit_bacaworl_pages.search` · `GET /pages` · passed 3/3 live tests, ~1192 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Bikers Against Child Abuse.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bacaworl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Bikers Against Child Abuse

`social.usnonprofit_bacaworl_search.search` · `GET /search` · passed 3/3 live tests, ~859 ms

Search all news and pages on the official website of Bikers Against Child Abuse and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_bacaworl_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://bacaworld.org.

