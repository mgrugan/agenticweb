# Car Rental Costs

What a rental car costs at US airports after airport charges, taxes and age fees.

Hosted MCP server `https://carrentalcosts.com/mcp`, listed in the official MCP registry as `com.carrentalcosts/carrentalcosts`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search airports and guides** (`travel.carrentalcosts_search.search`): Find US airports by city, name, state or code, and pages about rental car rules: under-25 fees, deposits, insurance, tolls, one-way fees, car classes, companies and rules in other countries. Use it first when you don't know an airport's code.
- **Rank airports** (`travel.carrentalcosts_rank_airports.get`): Rank US airports by what fees and tax add, by facility charge, tax, average price or under-25 fee, highest or lowest first, across the country or in one state. Airports with no confirmed figure are left out and counted.
- **Compare rental company rules** (`travel.carrentalcosts_compare_company_rules.get`): What Enterprise, National, Alamo, Avis, Budget, Payless, Hertz, Turo and Europcar each publish about one rule: under-25 fee, extra or spouse driver, deposit, debit card, late or early return, canceling, fuel, mileage, one-way, Canada and Mexico, tolls or cover. Use it to say which company suits a trip.
- **Rank rental cars** (`travel.carrentalcosts_rank_rental_cars.get`): Rank the cars US rental companies name for their classes by fuel cost for 500 miles, luggage space or crash rating, for all classes or one, with a minimum number of seats. Use it for the cheapest rental car to fuel or the SUV with the most luggage space.
- **Will people and bags fit?** (`travel.carrentalcosts_check_luggage_fit.get`): Check which rental car classes take a group with suitcases, carry-ons, child seats, strollers, golf bags and ski bags, smallest class first, with how full each would be.
- **Car rental statistics** (`travel.carrentalcosts_car_rental_statistics.get`): Published numbers about car rental, each with who measured it, the date, the sample and a link: what renters really paid, price changes, airport fees and taxes, age rules, deposits and extras, complaints, and the size of the business. Use it for facts to quote in an article or report, not to price a trip.
