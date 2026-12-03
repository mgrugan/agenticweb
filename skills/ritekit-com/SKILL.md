# RiteKit

RiteKit API is based on REST principles. Authentication uses standard OAuth 2.0 process ##Getting started 1. Sign up for [RiteKit](https://ritekit.com/) 1. Go to [developer dashboard](https://ritekit.com/developer/dashboard/) 1. Click "Create a token" button to get your **Client ID** and **Client se

- **Category:** social
- **Website:** https://ritekit.com
- **API:** https://api.ritekit.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Trending Hashtags

`social.ritekit_trending.get` · `GET /v1/search/trending` · passed 3/3 live tests, ~1123 ms

Returns list of hashtags currently trending on Twitter

| Input | Required | Type | Tested with |
|---|---|---|---|
| `green` | no | boolean |  |
| `latin` | no | boolean |  |

Example:

```json
{
  "action": "social.ritekit_trending.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://ritekit.com.

## Not used

- `/v1/link/cta`: failed live test: HTTP 401
- `/v1/emoji/auto-emojify`: failed live test: HTTP 401
- `/v1/emoji/suggestions`: failed live test: HTTP 401
- `/v1/images/logo`: failed live test: HTTP 401
- `/v1/stats/auto-hashtag`: failed live test: HTTP 401
- `/v1/stats/hashtag-suggestions`: failed live test: HTTP 401
- `/v1/stats/history/{hashtag}`: failed live test: HTTP 401
- `/v1/stats/multiple-hashtags`: failed live test: HTTP 401
- `/v2/instagram/hashtags-cleaner`: failed live test: HTTP 401

