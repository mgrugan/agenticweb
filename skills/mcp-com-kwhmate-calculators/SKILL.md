# Korea & Asia Everyday Calculators (kWhmate)

Free calculators with sources: electricity bills (KR/TW/PH/JP), Korea taxi fares, tax refunds.

Hosted MCP server `https://kwhmate.com/api/mcp`, listed in the official MCP registry as `com.kwhmate/calculators`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Korea household electricity bill (KEPCO residential low-voltage, progressive tiers)** (`tools.calculators_kr_electricity.get`): Korea household electricity bill (KEPCO residential low-voltage, progressive tiers). Same code as https://kwhmate.com/ko/electricity-bill/. Reference: 기준: 2026년 4분기 요금 · 출처: 한국전력공사 주택용 전력(저압) 요금표. Returns an estimate with the source and page URL.
- **Korea LED replacement savings (household tiers or shop unit price)** (`tools.calculators_kr_led_savings.get`): Korea LED replacement savings (household tiers or shop unit price). Same code as https://kwhmate.com/ko/led-savings/. Reference: 기준: 2026년 한전 주택용 저압 요금표(기타 계절) · 가게·사무실은 고지서 단가 직접 입력. Returns an estimate with the source and page URL.
- **Taiwan electricity bill (Taipower residential progressive rates)** (`tools.calculators_tw_electricity.get`): Taiwan electricity bill (Taipower residential progressive rates). Same code as https://kwhmate.com/tw/electricity-bill/. Reference: 依據：台灣電力公司 2025年10月1日起實施之住宅用累進電價（2026年電價審議會凍漲）. Returns an estimate with the source and page URL.
- **Taiwan LED replacement savings (Taipower non-summer, monthly brackets)** (`tools.calculators_tw_led_savings.get`): Taiwan LED replacement savings (Taipower non-summer, monthly brackets). Same code as https://kwhmate.com/tw/led-savings/. Reference: 依據：台電住宅用累進電價（非夏月、單月級距）. Returns an estimate with the source and page URL.
- **Philippines Meralco bill (this month's residential rate)** (`tools.calculators_ph_meralco.get`): Philippines Meralco bill (this month's residential rate). Same code as https://kwhmate.com/ph/meralco-bill-calculator/. Reference: Source: Meralco rate announcement for October 2026 · lifeline discounts and local taxes not included. Returns an estimate with the source and page URL.
- **Philippines LED replacement savings (Meralco rates)** (`tools.calculators_ph_led_savings.get`): Philippines LED replacement savings (Meralco rates). Same code as https://kwhmate.com/ph/led-savings/. Reference: Rates: Meralco residential rates, October 2026. Returns an estimate with the source and page URL.
