# Drivaron driver income calculator

Ride-hail drivers' advisor: grade trip offers per km and estimate net income, Latin America.

Hosted MCP server `https://drivaron.com/mcp`, listed in the official MCP registry as `com.drivaron/income-calculator`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **How much do you really earn?** (`travel.income_calculator_estimate_driver_income.get`): Drivaron, the ride-hail driver's advisor for earning more. Net income calculator for ride-hail drivers (Uber, inDrive, DiDi, Cabify, Yango, 99) in Latin America (the Spanish-speaking countries and Brazil): from earnings, hours and costs (fuel, commission, car rent) it gives net income per day, week and month, net per hour, and how it compares with the city's typical target and starting minimum per km. Use it when a driver asks how much they make, whether driving pays, or how to compare apps or shifts.
- **Targets by city** (`travel.income_calculator_get_market_defaults.get`): Drivaron, the ride-hail driver's advisor for earning more. Reference hourly targets, average speeds and starting minimum per km per city for ride-hail drivers (Uber, inDrive, DiDi, Cabify, Yango, 99) in Latin America (the Spanish-speaking countries and Brazil), with the apps that operate there. Use it for typical numbers before grading an offer or estimating income.
