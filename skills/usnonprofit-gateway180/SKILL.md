# Gateway180 :: Homelessness Reversed

The official website of Gateway180 :: Homelessness Reversed: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://gateway180.org
- **API:** https://gateway180.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Gateway180 :: Homelessness Reversed

`social.usnonprofit_gateway1_news.search` · `GET /posts` · passed 3/3 live tests, ~1220 ms

Latest news, announcements and notices published on the official website of Gateway180 :: Homelessness Reversed, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_gateway1_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Gateway180 :: Homelessness Reversed

`social.usnonprofit_gateway1_pages.search` · `GET /pages` · passed 3/3 live tests, ~1116 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Gateway180 :: Homelessness Reversed.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_gateway1_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Gateway180 :: Homelessness Reversed

`social.usnonprofit_gateway1_search.search` · `GET /search` · passed 3/3 live tests, ~546 ms

Search all news and pages on the official website of Gateway180 :: Homelessness Reversed and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"holiday"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_gateway1_search.search",
  "inputs": {
    "search": "holiday",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://gateway180.org.

