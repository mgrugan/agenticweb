# Clubhouse

Clubhouse API

- **Category:** social
- **Website:** https://clubhouseapi.com
- **API:** https://www.clubhouseapi.com/api
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Clubhouse uses this to check for updates when app is not installed from App S…

`social.clubhouseapi_check_for_update.get` · `GET /check_for_update` · passed 3/3 live tests, ~64 ms

Clubhouse uses this to check for updates when app is not installed from App Store (eg TestFlight)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `is_testflight` | no | integer |  |

Example:

```json
{
  "action": "social.clubhouseapi_check_for_update.get",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on https://clubhouseapi.com.

## Not used

- `/get_actionable_notifications`: failed live test: HTTP 404
- `/get_all_topics`: failed live test: HTTP 404
- `/get_channels`: failed live test: HTTP 404
- `/get_events`: failed live test: HTTP 404
- `/get_notifications`: failed live test: HTTP 404
- `/get_settings`: failed live test: HTTP 401
- `/get_suggested_follows_all`: failed live test: HTTP 401
- `/get_users_for_topic`: failed live test: HTTP 404
- `/get_welcome_channel`: failed live test: HTTP 404

