# Forem API V1

Access Forem articles, users and other resources via API. For a real-world example of Forem in action, check out [DEV](https://www.dev.to). All endpoints can be accessed with the 'api-key' header and a accept header, but some of them are accessible publicly without authentication. Instances that ena

- **Category:** web
- **Website:** https://dev.to
- **API:** https://dev.to
- **robots.txt:** 16 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Published articles

`web.dev_to_openapi_json_articles.list` · `GET /api/articles` · passed 3/3 live tests, ~26 ms

This endpoint allows the client to retrieve a list of articles. "Articles" are all the posts that users create on DEV/Forem that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but are referred to as articles within the code. By default it will return featured, published articles ordered by descending popularity. It supports pagination, each page w

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page` | no | integer |  |
| `per_page` | no | integer | `30` |
| `tag` | no | string |  |
| `tags` | no | string |  |
| `tags_exclude` | no | string |  |
| `username` | no | string |  |
| `state` | no | string (fresh, rising, all) |  |
| `top` | no | integer |  |
| `collection_id` | no | integer |  |

Example:

```json
{
  "action": "web.dev_to_openapi_json_articles.list",
  "inputs": {
    "per_page": 30
  }
}
```

### Search for articles

`web.dev_to_openapi_json_articles.search` · `GET /api/articles/search` · passed 3/3 live tests, ~33 ms

This endpoint allows the client to search for articles. ### Search Guidance: - **q**: The search query term. Matches against article titles, tags, and body content. - **top**: Restricts search results to articles published within the last `N` days. - **page** & **per_page**: Standard pagination support. Unauthenticated requests are limited to `page <= 1000` and a maximum pagination offset (`(page 

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `top` | no | integer |  |
| `page` | no | integer |  |
| `per_page` | no | integer | `5` |

Example:

```json
{
  "action": "web.dev_to_openapi_json_articles.search",
  "inputs": {
    "per_page": 5
  }
}
```

### Published articles sorted by published date

`web.dev_to_openapi_json_articles.get` · `GET /api/articles/latest` · passed 3/3 live tests, ~481 ms

This endpoint allows the client to retrieve a list of articles ordered strictly by descending publication date. ### Usage Tips: - Bypasses all Forem/DEV feed personalization and popularity algorithms. - Ideal for building RSS feeds, chronological timelines, or "latest posts" widgets. - Supports standard `page` and `per_page` query parameters. Unauthenticated requests are limited to `page <= 1000` 

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page` | no | integer |  |
| `per_page` | no | integer | `30` |

Example:

```json
{
  "action": "web.dev_to_openapi_json_articles.get",
  "inputs": {
    "per_page": 30
  }
}
```

### Retrieve events

`web.dev_to_openapi_json_events.list` · `GET /api/events` · passed 3/3 live tests, ~174 ms

Retrieve a list of events on the platform. ### Query Parameters: - **type_of**: Filter events by their type (`live_stream`, `takeover`, `other`, `challenge`, `meetup`, `conference`). - **scope**: Set to `top_level` to exclude sub-events that belong to a parent event. - **members**: Set to `true` to expand `parent_events`, `sub_events`, and `schedule` metadata inline. - **parent_event_id**: Filter 

| Input | Required | Type | Tested with |
|---|---|---|---|
| `type_of` | no | string (live_stream, takeover, other, challenge, meetup, …) |  |
| `scope` | no | string (top_level) |  |
| `members` | no | boolean |  |
| `parent_event_id` | no | integer |  |
| `child_event_id` | no | integer |  |

Example:

```json
{
  "action": "web.dev_to_openapi_json_events.list",
  "inputs": {}
}
```

### Retrieve instance configuration details

`web.dev_to_openapi_json_instance.get` · `GET /api/instance` · passed 3/3 live tests, ~59 ms

Retrieve configuration details for the current Forem instance. ### Instance Metadata: - Bypasses authentication. - Returns public Forem version, branding parameters, community guidelines references, and supported features configurations.

Example:

```json
{
  "action": "web.dev_to_openapi_json_instance.get",
  "inputs": {}
}
```

### OpenAPI description

`web.dev_to_openapi_json_openapi.get` · `GET /api/v1/openapi.json` · passed 3/3 live tests, ~237 ms

Retrieve the machine-readable OpenAPI contract for this Forem instance. Automated clients should use this document instead of inferring endpoint schemas from responses or errors.

Example:

```json
{
  "action": "web.dev_to_openapi_json_openapi.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://dev.to.
Forms found: 10 (3 search).
OpenSearch: https://dev.to/open-search.xml
Publishes llms.txt.

## Not used

- `/api/agent_sessions`: requires authentication
- `/api/agent_sessions/{id}`: requires authentication
- `/api/agent_sessions/{id}/raw_url`: requires authentication
- `/api/analytics/totals`: requires authentication
- `/api/analytics/historical`: requires authentication
- `/api/analytics/past_day`: requires authentication
- `/api/analytics/referrers`: requires authentication
- `/api/analytics/top_contributors`: requires authentication
- `/api/analytics/follower_engagement`: requires authentication
- `/api/analytics/dashboard`: requires authentication
- `/api/analytics/heatmap`: requires authentication
- `/api/articles/{id}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/articles/{username}/{slug}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/articles/me`: requires authentication
- `/api/articles/me/published`: requires authentication
- …and 35 more

