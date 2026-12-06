# Folsom El Dorado Historic Railroad Association

The official website of Folsom El Dorado Historic Railroad Association: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://fedshra.org
- **API:** https://fedshra.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Folsom El Dorado Historic Railroad Associa…

`places.usmuseum_fedshra_news.search` · `GET /posts` · passed 3/3 live tests, ~1998 ms

Latest news, announcements and notices published on the official website of Folsom El Dorado Historic Railroad Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_fedshra_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Folsom El Dorado Historic Railroad Asso…

`places.usmuseum_fedshra_pages.search` · `GET /pages` · passed 3/3 live tests, ~2400 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Folsom El Dorado Historic Railroad Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_fedshra_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Folsom El Dorado Historic Railro…

`places.usmuseum_fedshra_search.search` · `GET /search` · passed 3/3 live tests, ~2751 ms

Search all news and pages on the official website of Folsom El Dorado Historic Railroad Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"giving"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_fedshra_search.search",
  "inputs": {
    "search": "giving",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://fedshra.org.

