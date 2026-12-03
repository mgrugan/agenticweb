# Velo Payments APIs

## Terms and Definitions Throughout this document and the Velo platform the following terms are used: * **Payor.** An entity (typically a corporation) which wishes to pay funds to one or more payees via a payout. * **Payee.** The recipient of funds paid out by a payor. * **Payment.** A single transf

- **Category:** shopping
- **Website:** https://velopayments.com
- **API:** https://api.sandbox.velopayments.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### List Supported Currencies

`shopping.velopayments_currencies.list` · `GET /v2/currencies` · passed 3/3 live tests, ~226 ms

List the supported currencies.

Example:

```json
{
  "action": "shopping.velopayments_currencies.list",
  "inputs": {}
}
```

### List Supported Countries

`shopping.velopayments_countries.list` · `GET /v2/supportedCountries` · passed 3/3 live tests, ~161 ms

List the supported countries.

Example:

```json
{
  "action": "shopping.velopayments_countries.list",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on https://velopayments.com.
Forms found: 1 (1 search).

## Not used

- `/v1/deltas/fundings`: requires authentication
- `/v1/fundings/{fundingId}`: requires authentication
- `/v1/paymentChannelRules`: requires authentication
- `/v1/payorLinks`: requires authentication
- `/v1/payors/{payorId}/branding`: requires authentication
- `/v1/webhooks`: requires authentication
- `/v1/webhooks/{webhookId}`: requires authentication
- `/v2/fundingAccounts`: requires authentication
- `/v2/fundingAccounts/{fundingAccountId}`: requires authentication
- `/v2/payors/{payorId}`: requires authentication
- `/v2/users`: requires authentication
- `/v2/users/self`: requires authentication
- `/v2/users/{userId}`: requires authentication
- `/v3/payouts/{payoutId}`: requires authentication
- `/v3/payouts/{payoutId}/payments`: requires authentication
- …and 15 more

