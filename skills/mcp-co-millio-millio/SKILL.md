# millio

Find and book beauty, wellness and dining places in Korea in your language. Places confirm first.

Hosted MCP server `https://millio.co/api/mcp`, listed in the official MCP registry as `co.millio/millio`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find places to book in Korea** (`media.millio_search_salons.search`): Use this when the person wants to find, compare or book a place in South Korea — hair salon, nail salon, skin care and esthetic studio, head spa, personal color studio, massage shop, waxing salon, lash and brow salon, semi-permanent makeup studio, makeup studio, hanbok rental shop, photo studio, restaurant, eyewear shop, enzyme bath, sauna and jjimjilbang, private body scrub studio, activity — optionally by type, area or name, for example a haircut in Myeongdong, gel nails in Hongdae, or a place they can book in English. Also useful when they ask what one of these experiences is, what it costs
- **How booking on millio works** (`media.millio_booking_policy.get`): Use this when the person asks how booking a place in Korea through millio works in general — paying with an overseas card or PayPal, when anything is charged, fees, cancellation or refunds, same-day booking, or which languages are supported. Returns how a request is sent (with a card hold at some places, otherwise paid after the place confirms), when anything is charged, same-day and next-day Express booking, what the online payment covers, the booking fee, cancellation and refund terms, supported languages and payment methods, whether a Korean phone number is needed, what millio does not book
