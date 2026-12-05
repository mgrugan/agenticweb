# BitPay Exchange Rates

BitPay's reference rates used to price crypto payments: the US dollar (or other currency) value of Bitcoin, Ether and other coins.

- **Category:** finance
- **Website:** https://developer.bitpay.com/reference/rates
- **API:** https://bitpay.com
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Rates for one coin in all currencies

`finance.bitpay_rates_crypto.get` · `GET /api/rates/{crypto}` · passed 3/3 live tests, ~444 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `crypto` | yes | string | `"BTC"` |

Example:

```json
{
  "action": "finance.bitpay_rates_crypto.get",
  "inputs": {
    "crypto": "BTC"
  }
}
```

### Rate for one coin in one currency

`finance.bitpay_rates_crypto2.get` · `GET /api/rates/{crypto}/{fiat}` · passed 3/3 live tests, ~398 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `crypto` | yes | string | `"BTC"` |
| `fiat` | yes | string | `"USD"` |

Example:

```json
{
  "action": "finance.bitpay_rates_crypto2.get",
  "inputs": {
    "crypto": "BTC",
    "fiat": "USD"
  }
}
```

## Site map

Crawled 3 page(s) on https://developer.bitpay.com.
Publishes llms.txt.

