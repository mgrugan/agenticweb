# EAN Check barcode and shipping tools

GS1 barcodes, check digits, freight class, CBM, Julian dates and shelf life, worked out from input.

Hosted MCP server `https://eancheck.com/api/mcp`, listed in the official MCP registry as `com.eancheck/barcode-tools`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **julian_date** (`tools.barcode_tools_julian_date.get`): Convert a day-number date code (a "Julian date" on packaging: DDD, YDDD, YYDDD, CYYDDD or YYYYDDD) or an astronomical Julian Date (JD, MJD) to a calendar date, or a calendar date to every code form. Give `code` or `date`, not both. Dates from 1583-01-01 to 9999-12-31. A code that is not a date gets an error and a hint, not a guess. An answer for a code with a year in it says how old the date is, counted from `today`; for a three-digit code, the day this year once it has come.
- **shelf_life_calculator** (`tools.barcode_tools_shelf_life_calculator.get`): Work out an expiry date, a production date or a shelf life from the other two, and how much of the shelf life is left on a check date. Send two of `production`, `shelf_life` and `expiry`, or only `expiry` for the days left. Months and years are calendar months: a day that does not exist in the new month becomes its last day (31 January + 1 month = 28 February), and the answer says so. Dates are read as packs print them, GS1 dates included. An expiry given as month and year is the last day of the month, a production date given as month and year the first day (a GS1 date with day 00 stays the la
- **barcode_size** (`tools.barcode_tools_barcode_size.get`): Give the printed size of a barcode type at a GS1 magnification (retail and carton types) or an X-dimension, with the GS1 allowed range.
