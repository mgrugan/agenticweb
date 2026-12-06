# Taiwan IPO Lottery

Taiwan IPO share lottery in English: open applications, price spread, draw dates, winning rates.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-ipo-lottery`, listed in the official MCP registry as `com.cubelv/taiwan-ipo-lottery`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List share offerings open for application** (`shopping.taiwan_ipo_lottery_list_subscriptions.get`): Public share offerings that are open for application, upcoming or awaiting the draw, or past ones, with offer price, current price, spread, expected profit per winning lot, cost to apply, dates and winning rate. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-ipo-lottery/): each call names a method and passes its arguments in args. Methods: - ipoSubscriptions (Taiwan IPO lotteries and public offerings): Public offerings by lottery for shares listed on TWSE and TPEx: initial listings, cash capital increases and transfers from the Taiwan Innovation Board. Each
- **Get lottery history** (`shopping.taiwan_ipo_lottery_get_lottery_history.get`): Winning rates and applications of past offering lotteries by year or date range, and every past offering of one stock. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-ipo-lottery/): each call names a method and passes its arguments in args. Methods: - ipoStats (Taiwan IPO lottery statistics): Statistics of drawn IPO lotteries and public offerings for shares listed on TWSE and TPEx, per year and for the whole range: number of drawn offerings, cancelled offerings, median and mean winning rate, the three lowest and highest winning rates, and the median number o
