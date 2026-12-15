# Espeya

HTTP API for Espeya event pages, RSVPs, tickets, calendars, and auth. Public reads need no credentials; account and write routes accept Bearer JWTs issued via /api/auth/*.

- **Category:** web
- **Website:** https://espeya.com
- **API:** https://api.espeya.com
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### List events

`web.espeya_events.list` · `GET /api/events` · passed 3/3 live tests, ~1303 ms

Example:

```json
{
  "action": "web.espeya_events.list",
  "inputs": {}
}
```

### List categories

`web.espeya_categories.list` · `GET /api/categories` · passed 3/3 live tests, ~577 ms

Example:

```json
{
  "action": "web.espeya_categories.list",
  "inputs": {}
}
```

### Discover featured content

`web.espeya_discover.get` · `GET /api/discover` · passed 3/3 live tests, ~321 ms

Example:

```json
{
  "action": "web.espeya_discover.get",
  "inputs": {}
}
```

### Pricing plans

`web.espeya_plans.list` · `GET /api/pricing/plans` · passed 3/3 live tests, ~332 ms

Example:

```json
{
  "action": "web.espeya_plans.list",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://espeya.com.
Publishes llms.txt.

## Not used

- `/api/health`: housekeeping endpoint (health/version), not useful to people
- `/api/users/me`: requires authentication

