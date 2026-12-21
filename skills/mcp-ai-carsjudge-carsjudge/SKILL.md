# CarsJudge: used car checks

VIN decode, car from number plate, model problems and recalls, vehicle history (US, Canada, EU)

Hosted MCP server `https://carsjudge.ai/mcp`, listed in the official MCP registry as `ai.carsjudge/carsjudge`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Known problems, years to avoid and recalls** (`tools.carsjudge_model_insights.get`): CarsJudge's verdict on a car model and year: reliability score, common problems, years to avoid, pros and cons, yearly maintenance estimate, plus the US recall list. Useful when a person is choosing or buying a car, has a problem or warning light on their car and wants to know if it is a known issue, or asks whether a model is reliable. Takes make, model and year, or a VIN.
- **Used car buying guide** (`tools.carsjudge_buyer_guide.get`): Short answers to the questions people ask most when buying a used car, each with steps, the CarsJudge tools that help and public sources: checking_a_used_car, stolen_check, mileage_rollback, old_car_low_mileage, questions_for_seller, inspection_checklist, avoiding_scams, importing_a_car, family_car, work_car, is_it_a_good_deal, about_carsjudge. Useful when a person asks how to check a used car, whether a car is stolen or its mileage was rolled back, what to ask the seller or inspect, how to avoid scams, buying an imported car, choosing a family or work car, whether a price is a good deal, or w
- **Most looked-up used cars by country** (`tools.carsjudge_popular_cars.get`): Which car makes or models people look up most on CarsJudge before buying a used car, by country and month (anonymous: counted in people, groups of 10 or more, rounded). Useful when a person asks which used cars are popular or most checked in their country. Not sales figures.
- **What a history report covers and costs** (`tools.carsjudge_report_coverage.get`): What a CarsJudge vehicle history report contains for this car (United States, Canada, Europe) and what it costs (EUR, USD, CAD, GBP or PLN). Useful when a person asks what a history report contains or costs.
