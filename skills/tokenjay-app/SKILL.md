# TokenJay API services

Please see usage policies on tokenjay.app

- **Category:** finance
- **Website:** https://tokenjay.app
- **API:** https://api.tokenjay.app
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Lists known peers sorted by block height

`finance.tokenjay_peerdetection.get` · `GET /peers/list` · passed 3/3 live tests, ~229 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `unreachable` | no | boolean |  |
| `closedApi` | no | boolean |  |
| `limit` | no | integer | `50` |

Example:

```json
{
  "action": "finance.tokenjay_peerdetection.get",
  "inputs": {
    "limit": 50
  }
}
```

## Site map

Crawled 3 page(s) on https://tokenjay.app.

## Not used

- `/cancelbabel/{boxId}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/createbabel/{address}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/mosaik/boxconsolidation/consolidate/{p2pkaddress}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/mosaik/tokenburn/get/{uuid}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/payment/state/{requestId}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/tokens/check/{tokenId}/{tokenName}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/tokens/prices/{tokenId}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/ageusd/info`: failed live test: timeout
- `/mosaik/babelfee/`: failed live test: HTTP 500
- `/mosaik/babelfee/newoffer`: failed live test: HTTP 500
- `/mosaik/babelfee/notificationcheck`: failed live test: HTTP 500
- `/mosaik/boxconsolidation/`: failed live test: HTTP 500
- `/mosaik/tokenburn`: failed live test: HTTP 500
- `/sigrsv/price`: failed live test: timeout
- `/sigusd/price`: failed live test: timeout
- …and 1 more

