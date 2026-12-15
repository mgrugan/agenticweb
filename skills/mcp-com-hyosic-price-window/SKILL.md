# Price Window

What you actually pay: flowers (US/CA, Korea funeral wreaths), money transfers, car rentals, customs

Hosted MCP server `https://hyosic.com/mcp`, listed in the official MCP registry as `com.hyosic/price-window`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Korea funeral wreath prices** (`shopping.price_window_search_geunjo.search`): Korea funeral flower wreaths (근조화환, 장례식장 조화, 조문 화환): what you actually pay per seller after coupons, regional surcharges and delivery, cheapest first, for a Korean province/city. Use when someone in Korea died or a funeral needs flowers sent. 근조화환을 보낼 때 판매처별 실제로 낼 값을 싼 순서로. Prices are hand-collected from sellers' public pages or public APIs (checked 2026-12-12) unless marked live; unknown values are reported as unknown, never guessed. Re-check the seller's checkout before paying. 결제 직전 판매처 화면 값을 다시 확인할 것.
- **US & Canada flower delivery prices** (`shopping.price_window_flowers_us.get`): US & Canada flower delivery: sympathy/funeral standing sprays, sympathy arrangements and roses. Real total = item + delivery/service fee (+ tax where the seller's API gives it), same-day cutoffs, buy links. Florist One prices are live when available. Use for funerals, condolences, birthdays, anniversaries, Valentine's in the US or Canada. 미국 · 캐나다 꽃배달. Prices are hand-collected from sellers' public pages or public APIs (checked 2026-12-12) unless marked live; unknown values are reported as unknown, never guessed. Re-check the seller's checkout before paying. 결제 직전 판매처 화면 값을 다시 확인할 것.
- **Price rules lookup** (`shopping.price_window_price_rules.get`): Price rules lookup with confidence levels: Southeast Asia hotel taxes & tourist taxes (호텔), US event ticket fees & all-in price rules (티켓), Korea cross-border shopping customs rules (직구). 가격 규칙. Prices are hand-collected from sellers' public pages or public APIs (checked 2026-12-12) unless marked live; unknown values are reported as unknown, never guessed. Re-check the seller's checkout before paying. 결제 직전 판매처 화면 값을 다시 확인할 것.
