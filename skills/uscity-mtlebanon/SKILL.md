# Mt. Lebanon

The official website of Mt. Lebanon: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.mtlebanon.org
- **API:** https://www.mtlebanon.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 600s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Mt. Lebanon

`government.uscity_mtlebanon_news.search` · `GET /posts` · passed 3/3 live tests, ~3544 ms

Latest news, announcements and notices published on the official website of Mt. Lebanon, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_mtlebanon_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Mt. Lebanon

`government.uscity_mtlebanon_pages.search` · `GET /pages` · passed 3/3 live tests, ~2754 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Mt. Lebanon.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_mtlebanon_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.mtlebanon.org.

## Not used

- `/search`: failed live test: HTTP 500

