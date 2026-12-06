# Kipra Rent A Car

North Cyprus car rental (Kıbrıs araç kiralama): live availability, prices, company info, booking.

Hosted MCP server `https://mcp.kiprarent.com/mcp`, listed in the official MCP registry as `com.kiprarent/kipra-rent-a-car`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get the price list** (`tools.kipra_rent_a_car_list_prices.get`): The North Cyprus car rental price list (Kıbrıs araç kiralama fiyatları), without dates: daily rates per car class and rental length, add-on prices and one-time pickup or return fees, with insurance and VAT included. With a currency, amounts are also given in it as *_quoted.
- **Find the soonest free rental** (`tools.kipra_rent_a_car_next_available.get`): Finds the soonest time a rental car in North Cyprus is free for a given number of days. Requires duration_days. Without an earliest pickup the search starts from now, and the result gives that start as searched_from.
- **Get company facts, rules and FAQ** (`tools.kipra_rent_a_car_company_info.get`): Company information written by Kipra Rent A Car staff, in English: location, hours, delivery places, rental terms, insurance, deposit, driver age and licence, payment and crossing the border.
- **Get exchange rates** (`tools.kipra_rent_a_car_get_fx_rates.get`): The current EUR-based TRY, USD and GBP exchange rates used by the booking engine.
