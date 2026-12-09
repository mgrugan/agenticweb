# com.442ball/442ball

442ball's weekly football club Power Ratings, league strength, runs and greatest sides.

Hosted MCP server `https://mcp.442ball.com/mcp`, listed in the official MCP registry as `com.442ball/442ball`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a club or league on 442ball** (`tools.n442ball_resolve.get`): Finds clubs and leagues by name and returns up to five, each with its 442ball slug and page URL. Use it first when you have a name, then pass the slug to the other tools. The query is 2 to 60 characters; accents and case are ignored.
- **How the 442ball ratings are made** (`tools.n442ball_method.get`): Explains in words how 442ball calculates its club Power Ratings and league strength, what the band means, and which method version is in use.
- **A league's 442 League Index** (`tools.n442ball_league_index.get`): Returns the 442 League Index of one league (its slug from resolve), or of the top 1 to 20 European leagues (default 10): 0.6 x the mean 442ball Power Rating of the league's top 6 clubs (top 4 in a league of 12 or fewer) + 0.4 x the mean of all its clubs, in rating points, with both parts and the league page URL. A European league carries its rank among European leagues; a league elsewhere carries no rank yet.
