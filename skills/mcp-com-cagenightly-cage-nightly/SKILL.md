# Cage Nightly

UFC fight cards, start times and TV, results, judges' scorecards, rankings, ratings and fight model.

Hosted MCP server `https://cagenightly.com/mcp`, listed in the official MCP registry as `com.cagenightly/cage-nightly`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Next UFC event** (`tools.cage_nightly_get_next_event.get`): The next UFC event (or the one live right now): date, venue, main card / prelims / early prelims start times in ET, PT and UTC, US TV, and the full fight card with records, title fights, the Cage Nightly model favourite for each fight and links. Use for 'when is the next UFC', 'what time does the main card start', 'who is fighting this weekend'.
- **UFC event and fight card** (`tools.cage_nightly_get_event.get`): One UFC event, past or upcoming: date, venue, start times, US TV, every fight on the card by segment with records and, once fought, the result (winner, method, round, time). Pass the slug (ufc-334), the number ('UFC 334') or the main event ('Adesanya vs Magomedov'); omit for the next event.
- **UFC rankings** (`tools.cage_nightly_get_rankings.get`): UFC rankings. With a division: the official UFC champion and top 15 (with each fighter's Cage Nightly rating, recent form and next opponent) plus the Cage Nightly rating's own top 10 in that division. Without a division: every champion and the men's and women's pound-for-pound lists. Divisions: heavyweight, light-heavyweight, middleweight, welterweight, lightweight, featherweight, bantamweight, flyweight, womens-featherweight, womens-bantamweight, womens-flyweight, womens-strawweight, or p4p / womens-p4p.
- **Cage Nightly predictions for a card** (`tools.cage_nightly_get_predictions.get`): The Cage Nightly Fight Model's pre-fight win probabilities for every fight on the next UFC card (or a given event), with the likeliest outcome (who and how), whether the pick is already logged on the public record, and how the model has done (out-of-sample hit rate). Statistical estimates, not betting advice.
- **Cage Nightly open datasets** (`tools.cage_nightly_list_open_datasets.get`): List Cage Nightly's original UFC datasets, free under CC BY 4.0 (fighter ratings by division, Fight Model report, prediction record and scorecard, judges, age curve, Odd Numbers, similar fighters, career rates, divisions by year): name, what it measures, page and JSON link. Use get_open_dataset to read one.
