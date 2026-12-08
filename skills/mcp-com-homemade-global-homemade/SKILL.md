# HOMEMADE

Home-cooked weekly lunches in Israel: menu, prices, coverage, quotes, order links.

Hosted MCP server `https://homemade-global.com/api/mcp/public`, listed in the official MCP registry as `com.homemade-global/homemade`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Menu / התפריט** (`tools.homemade_get_menu.get`): Current HOMEMADE menu: dish ids, names, descriptions, ingredients, listed allergens, images. / התפריט הנוכחי של HOMEMADE: מזהי מנות, שמות, תיאורים, רכיבים, אלרגנים רשומים ותמונות.
- **Price list / מחירון** (`tools.homemade_get_pricing.get`): Weekly prices in ILS for new subscriptions per number of meals, delivery fee and settlement-gate fee. / המחירון השבועי בשקלים למצטרפים חדשים לפי מספר מנות, דמי משלוח ודמי שער ביישוב.
- **Delivery area check / בדיקת אזור משלוח** (`tools.homemade_check_coverage.get`): Whether a named city or locality is in the delivery area, and whether a settlement-gate fee may apply. / האם עיר או יישוב נמצאים באזור המשלוח, והאם ייתכנו דמי שער.
- **Delivery dates and cutoff / מועדי משלוח וסגירת הזמנות** (`tools.homemade_get_delivery_dates.get`): The weekly order cutoff (Wednesday 21:00, Israel time) and the first delivery dates for an order placed now. / מועד סגירת ההזמנות השבועי (רביעי 21:00) ותאריכי המשלוח הראשון להזמנה שנעשית עכשיו.
- **Service terms and common questions / תנאי השירות ושאלות נפוצות** (`tools.homemade_get_policies.get`): Published answers on skipping a week, pausing, cancelling, the weekly cutoff, refunds, payment, storage, and the allergy notice from the terms of use. / התשובות המפורסמות על דילוג, הקפאה, ביטול, מועד הסגירה השבועי, החזרים, תשלום, שמירה והודעת האלרגיות מתנאי השימוש.
- **Price quote / הצעת מחיר** (`tools.homemade_get_quote.get`): First-week and weekly total for a number of meals and a city, from the live price list. / סכום לשבוע הראשון ולכל שבוע לפי מספר מנות ועיר, מהמחירון החי.
