# Umo IQ Public Transit Feed (NextBus)

List the US transit agencies on the Umo IQ (formerly NextBus) public feed.

- **Category:** travel
- **Website:** https://retro.umoiq.com/xmlFeedDocs/NextBusXMLFeed.pdf
- **API:** https://retro.umoiq.com
- **robots.txt:** 11 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Transit agencies on the feed

`travel.us_umo_iq_transit_transit.get` · `GET /service/publicJSONFeed` · passed 3/3 live tests, ~216 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `command` | yes | string | `"agencyList"` |

Example:

```json
{
  "action": "travel.us_umo_iq_transit_transit.get",
  "inputs": {
    "command": "agencyList"
  }
}
```

## Site map

Crawled 1 page(s) on https://retro.umoiq.com.

