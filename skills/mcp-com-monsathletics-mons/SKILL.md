# MONS Athletics

Find your next endurance challenge and train for it with your MONS coach.

Hosted MCP server `https://monsathletics.com/mcp`, listed in the official MCP registry as `com.monsathletics/mons`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About MONS Athletics** (`travel.mons_about_mons.get`): What MONS Athletics is, its training method, who it is for, what it needs (iPhone and Apple Watch), and links to get started.
- **Find the next challenge** (`travel.mons_find_next_challenge.search`): Takes the furthest a person has run, ridden or swum and gives the first question about their training, plus every challenge in that sport. check_readiness picks the challenge once the questions are answered.
- **Check readiness for a challenge** (`travel.mons_check_readiness.get`): Picks the challenge to aim for from the person's training, whether they are ready for it, and what is still needed if not. Returns the next question while one is unanswered, then the challenge and verdict. Send every answer so far each time.
