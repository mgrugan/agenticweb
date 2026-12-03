# BeezUP Merchant API

# The REST API of BeezUP system ## Overview The REST APIs provide programmatic access to read and write BeezUP data. Basically, with this API you will be able to do everything like you were with your browser on https://go.beezup.com ! The main features are: - Register and manage your account - Creat

- **Category:** shopping
- **Website:** https://beezup.com
- **API:** https://api.beezup.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get public channel index

`shopping.beezup_public_channels_public_chann.list` · `GET /v2/public/channels/` · passed 3/3 live tests, ~167 ms

Use this operation to get the correct link to the channels and to the list of values

Example:

```json
{
  "action": "shopping.beezup_public_channels_public_chann.list",
  "inputs": {}
}
```

### Get all list names

`shopping.beezup_public_list_of_values_lov.get` · `GET /v2/public/lov/` · passed 3/3 live tests, ~144 ms

Example:

```json
{
  "action": "shopping.beezup_public_list_of_values_lov.get",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on https://beezup.com.
Forms found: 1 (0 search).

## Not used

- `/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}`: needs too many specific identifiers
- `/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/history`: needs too many specific identifiers
- `/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/history/{orderChangeExecutionUUID}`: needs too many specific identifiers
- `/v2/public/channels/{countryIsoCode}`: requires header Accept-Encoding
- `/v2/public/lov/{listName}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/v2/user/analytics/{storeId}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/v2/user/analytics/{storeId}/reports/filters`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/v2/user/analytics/{storeId}/reports/filters/{reportFilterId}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/v2/user/analytics/{storeId}/rules`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/v2/user/analytics/{storeId}/rules/executions`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/v2/user/analytics/{storeId}/rules/{ruleId}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/v2/user/analytics/{storeId}/tracking/clicks`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/v2/user/analytics/{storeId}/tracking/externalorders`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/v2/user/analytics/{storeId}/tracking/orders`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/v2/user/analytics/{storeId}/tracking/status`: needs inputs we can't fill without guessing (e.g. a record ID)
- …and 35 more

