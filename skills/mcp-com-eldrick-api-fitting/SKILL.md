# ELDRICK Golf Club Fitting

Golf club fitting MCP server: fits drivers, woods, hybrids, irons and wedges; scores real clubs.

Hosted MCP server `https://api.eldrick.com/mcp`, listed in the official MCP registry as `com.eldrick.api/fitting`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Golf Clubs** (`tools.fitting_search_clubs.search`): Search ELDRICK's catalog of golf club heads (drivers, fairway woods, hybrids, irons, wedges) by club type, brand, head category, price, handedness or keywords. Returns club ids (usable with get_club, compare_clubs, score_clubs and build_store_link), prices, lofts, categories, images, release year and family, the model each replaced, a popularity band for each club (popularity: high, medium or low within its club type; it tracks what golfers buy, not performance), and facet counts. It lists clubs; it does not judge fit for a golfer (score_clubs and analyze_fitting do). Free; does not use a fitt
- **Score Clubs for a Golfer** (`tools.fitting_score_clubs.get`): Ranks catalog clubs for one golfer with ELDRICK fit scores (0-100) and, for each club, a verdict, a short opinion, the reasons, whether ELDRICK fits it to golfers like this one (evidence.fits with the golfer group, in words), and a suggested stock shaft. With a fittingId (any club type), that fitting's own matched picks rank first, in the fitting's order and with scores that follow it (97, 95, 93); other heads follow, scored from their catalog design and fitting evidence for similar golfers and always below the picks. The picks come from the fitting's product matcher, which checks the fitted s
