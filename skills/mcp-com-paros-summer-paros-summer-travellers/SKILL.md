# Paros Summer Travellers

Vehicle rental on Paros, Greece: prices, availability and booking requests a person confirms.

Hosted MCP server `https://www.paros-summer.com/mcp`, listed in the official MCP registry as `com.paros-summer/paros-summer-travellers`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Today's date (Paros time)** (`tools.paros_summer_travell_today.get`): Return today's date in the business timezone (Europe/Athens) as YYYY-MM-DD plus the weekday. Use it to resolve relative dates like 'this weekend' or 'next Monday'.
- **List vehicles & prices** (`tools.paros_summer_travell_list_vehicle_types.get`): List the vehicle types the company rents: slug, label (the market name) and prices in €. `daily_rate` is the BASE rate, not the price of any date: `daily_rate_seasons` names the season(s) it equals and `daily_rate_note` explains it. `season_rates` gives each upcoming season's daily rate and dates, and `from_daily_rate` / `from_season` the lowest of them — use it for a 'from €X a day' starting price. For the price of real dates ALWAYS call quote_price. Does NOT return how many vehicles exist — fleet size is confidential and unavailable. The Jeep Wrangler Rubicon 4xe is not listed: it is rented 
- **Vehicle details & who can drive** (`tools.paros_summer_travell_get_vehicle_details.get`): Who may drive each vehicle type and what it is: minimum driver age, the driving-licence category it needs, how long the licence must be held, the International Driving Permit rule, transmission, engine size (scooters), seats where we state them, helmets, child seats, luggage, the minimum rental (cars: 2 days), what to bring to pickup and the excess with the optional Extra insurance. ALWAYS use this before telling a traveller they can or cannot drive a vehicle with their licence or age. No prices (use quote_price) and no availability (use check_availability). Leave vehicle_type out to get every
