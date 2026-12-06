# National Association for Urban Debate Leagues

The official website of National Association for Urban Debate Leagues: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://urbandebate.org
- **API:** https://urbandebate.org/wp-json/wp/v2
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from National Association for Urban Debate Leagues

`social.usnonprofit_urbandeb_news.search` · `GET /posts` · passed 3/3 live tests, ~944 ms

Latest news, announcements and notices published on the official website of National Association for Urban Debate Leagues, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_urbandeb_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of National Association for Urban Debate L…

`social.usnonprofit_urbandeb_pages.search` · `GET /pages` · passed 3/3 live tests, ~1545 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of National Association for Urban Debate Leagues.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_urbandeb_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://urbandebate.org.
Publishes llms.txt.

## Not used

- `/search`: failed live test: empty list

