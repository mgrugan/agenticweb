# ClickSend REST API v3

This is the official API documentation for ClickSend.com Below you will find a current list of the available methods for clicksend. **NOTE**: You will need to create a free account to use the API. You can [**Register Here**](https://dashboard.clicksend.com/#/signup/step1/). # API URL The API should 

- **Category:** messaging
- **Website:** https://clicksend.com
- **API:** https://rest.clicksend.com/v3
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get all Countries

`messaging.clicksend_countries.list` · `GET /countries` · passed 3/3 live tests, ~256 ms

Example:

```json
{
  "action": "messaging.clicksend_countries.list",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on https://clicksend.com.

## Not used

- `/account/usage/{year}/{month}/{type}`: needs too many specific identifiers
- `/fax/history?date_from={date_from}&date_to={date_to}&q={q}&order_by={order_by}`: needs too many specific identifiers
- `/lists/{list_id}/export?filename={filename}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/lists/{list_id}/import-fields`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/mms/history?q={q}&order_by={order_by}&date_from={date_from}&date_to={date_to}`: needs too many specific identifiers
- `/numbers/search/{country}?{search}=1&{search_type}=2`: needs too many specific identifiers
- `/account`: failed live test: HTTP 401
- `/automations/email/receipt`: failed live test: HTTP 404
- `/automations/fax/inbound`: failed live test: HTTP 401
- `/automations/fax/receipts`: failed live test: HTTP 401
- `/automations/sms/inbound`: failed live test: HTTP 401
- `/automations/sms/receipts`: failed live test: HTTP 401
- `/automations/voice/receipts`: failed live test: HTTP 401
- `/contact-suggestions`: failed live test: HTTP 401
- `/delivery-issues`: failed live test: HTTP 401

