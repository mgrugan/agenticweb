# Fern Public

The Fern Docs Public API, available on every Fern-hosted documentation domain. Use it to mint scoped tokens for protected documentation, get short-lived Algolia search credentials, and resolve the current user. Human reference: https://buildwithfern.com/learn/docs/fern-api-reference ## Authenticatio

- **Category:** web
- **Website:** https://buildwithfern.com
- **API:** https://buildwithfern.com/learn/api/fern-docs
- **robots.txt:** 6 rules apply
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get Algolia search credentials

`web.buildwithfern_search.get` · `GET /search/v2/key` · passed 3/3 live tests, ~206 ms

Returns a short-lived Algolia key for querying this documentation. Answers anonymously for public documentation; pass `FERN_API_KEY` with `ROLES`, or a user's `FERN_TOKEN`, to get a key scoped to protected content.

Example:

```json
{
  "action": "web.buildwithfern_search.get",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on https://buildwithfern.com.
Publishes llms.txt.

## Not used

- `/get-jwt`: requires authentication
- `/whoami`: requires authentication

