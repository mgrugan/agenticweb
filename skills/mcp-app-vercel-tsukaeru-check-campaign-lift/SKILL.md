# Campaign Lift Check

Did a coupon or CRM campaign add buyers and profit? Holdout comparison, intervals, sample size. Free

Hosted MCP server `https://tsukaeru-check.vercel.app/mcp/lift`, listed in the official MCP registry as `app.vercel.tsukaeru-check/campaign-lift`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Did the campaign add purchases and profit?** (`tools.campaign_lift_campaign_effect.get`): From counts for customers who got a campaign and a holdout group who did not: purchase rates, the difference with a 95% interval, extra buyers, a rough share of buyers who might have bought anyway (random split only) and, if you give the gross profit of both groups, extra profit after campaign cost. Send group totals only, never customer data. Count everyone in each group, including people who did not open or buy, over the same dates.
- **How many customers are needed?** (`tools.campaign_lift_plan_holdout.get`): Before a campaign: how many customers are needed to detect a given rise in purchase rate with a random holdout (two-sided 5% level), and whether the number you have is enough.
