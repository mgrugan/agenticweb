# Inter-Island Ferry Authority

The official website of Inter-Island Ferry Authority: latest news and announcements, information pages and site-wide search.

- **Category:** travel
- **Website:** https://interislandferry.com
- **API:** https://interislandferry.com/wp-json/wp/v2
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Inter-Island Ferry Authority

`travel.ustransport_interisl_news.search` · `GET /posts` · passed 3/3 live tests, ~1076 ms

Latest news, announcements and notices published on the official website of Inter-Island Ferry Authority, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "travel.ustransport_interisl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Inter-Island Ferry Authority

`travel.ustransport_interisl_pages.search` · `GET /pages` · passed 3/3 live tests, ~1118 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Inter-Island Ferry Authority.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "travel.ustransport_interisl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://interislandferry.com.
Publishes llms.txt.

## Not used

- `/search`: failed live test: empty list

