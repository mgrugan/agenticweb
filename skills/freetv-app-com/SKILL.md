# News Plugin

A plugin that allows the user to obtain and summary latest news using ChatGPT. If you do not know the user's username, ask them first before making queries to the plugin. Otherwise, use the username "global".

- **Category:** media
- **Website:** https://freetv-app.com
- **API:** https://staging2.freetv-app.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Query the latest news

`media.freetv_services.list` · `GET /services` · passed 3/3 live tests, ~329 ms

Get the current latest news to user

| Input | Required | Type | Tested with |
|---|---|---|---|
| `mobile` | yes | integer (1) | `1` |
| `funcs` | yes | string (getLatestNewsForChatGPT) | `"getLatestNewsForChatGPT"` |

Example:

```json
{
  "action": "media.freetv_services.list",
  "inputs": {
    "mobile": 1,
    "funcs": "getLatestNewsForChatGPT"
  }
}
```

## Site map

Crawled 1 page(s) on https://freetv-app.com.

