# Village

Pregnancy and postnatal classes in London, NYC and Paris with prices, plus UK maternity pay.

Hosted MCP server `https://getvillageapp.com/village/mcp`, listed in the official MCP registry as `com.getvillageapp/village`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find pregnancy and postnatal classes** (`tools.village_find_pregnancy_classes.search`): Search Village's directory of pregnancy and postnatal classes, courses and clinics in London, New York and Paris: prenatal yoga and pilates, antenatal and birth classes, hypnobirthing, postnatal fitness, mum-and-baby classes and pelvic health physio. Every listing has its published price (copied verbatim, or null if not published), schedule, booking link, source page and the date it was checked. Use when someone asks for classes, courses or physios for pregnancy or after birth in these cities.
- **List cities, areas and categories** (`tools.village_list_coverage.get`): List the cities, boroughs or arrondissements and class categories Village covers, with listing counts. These are the accepted values for the city, area and category filters.
- **Pregnancy and postnatal class prices** (`tools.village_get_pregnancy_class_prices.get`): Median prices and price transparency for pregnancy fitness, antenatal courses, postnatal fitness, mum-and-baby classes and pelvic health physio in London, New York and Paris, from the Village Price Index (published prices only, each dated). Use for 'how much does a prenatal yoga class / antenatal course / pelvic floor physio cost' questions.
- **UK employer maternity pay** (`tools.village_lookup_uk_employer_maternity.search`): Look up enhanced maternity pay at large UK employers (banks, law firms, Big 4, tech, retail, NHS, civil service) from the Village UK Employer Maternity Pay Index: weeks at full pay, the schedule quoted from the employer's own policy with its source link, service needed, partner leave, and the total maternity pay on a given salary against the statutory minimum. General information, not advice.
- **List pregnancy and baby class guides** (`tools.village_list_guides.get`): List Village's sourced guides: best prenatal pilates and yoga by city, antenatal classes, pelvic health physio, mum-and-baby fitness, free baby classes, class costs, and the trimester class guide.
