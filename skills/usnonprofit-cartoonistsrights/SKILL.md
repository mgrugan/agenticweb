# Cartoonists Rights Network International

The official website of Cartoonists Rights Network International: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://cartoonistsrights.org
- **API:** https://cartoonistsrights.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Cartoonists Rights Network International

`social.usnonprofit_cartooni_news.search` · `GET /posts` · passed 3/3 live tests, ~1531 ms

Latest news, announcements and notices published on the official website of Cartoonists Rights Network International, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cartooni_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Cartoonists Rights Network International

`social.usnonprofit_cartooni_pages.search` · `GET /pages` · passed 3/3 live tests, ~861 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Cartoonists Rights Network International.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cartooni_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Cartoonists Rights Network Inter…

`social.usnonprofit_cartooni_search.search` · `GET /search` · passed 3/3 live tests, ~1043 ms

Search all news and pages on the official website of Cartoonists Rights Network International and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"obscenity"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_cartooni_search.search",
  "inputs": {
    "search": "obscenity",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://cartoonistsrights.org.

