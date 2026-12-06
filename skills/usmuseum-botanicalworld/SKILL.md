# World Botanical Gardens At Botanical World Adventures

The official website of World Botanical Gardens At Botanical World Adventures (Hakalau, HI): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://botanicalworld.com
- **API:** https://botanicalworld.com/wp-json/wp/v2
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from World Botanical Gardens At Botanical World…

`places.usmuseum_botanicalwo_news.search` · `GET /posts` · passed 3/3 live tests, ~5199 ms

Latest news, announcements and notices published on the official website of World Botanical Gardens At Botanical World Adventures (Hakalau, HI), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_botanicalwo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of World Botanical Gardens At Botanical Wo…

`places.usmuseum_botanicalwo_pages.search` · `GET /pages` · passed 3/3 live tests, ~3849 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of World Botanical Gardens At Botanical World Adventures (Hakalau, HI).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_botanicalwo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://botanicalworld.com.

## Not used

- `/search`: failed live test: empty list

