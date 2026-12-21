# AdAce Hire

Truck driver hiring numbers from real campaigns, pay and cost-per-hire calculators, job ad tools.

Hosted MCP server `https://mcp.adacehire.com/mcp`, listed in the official MCP registry as `com.adacehire/hire`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get driver hiring benchmarks** (`tools.hire_get_driver_hiring_benchmarks.get`): Use this when someone asks what a driver applicant or lead costs, or how soon the first applicant comes. Returns median cost per lead for CDL and no-CDL driver jobs, each campaign with its dates and sample size, time to first applicant, and ad messages with their own numbers, from real trucking hiring campaigns. Read-only.
- **List hiring cases** (`tools.hire_list_hiring_cases.get`): Use this to find real hiring cases of trucking companies and other employers by job type, equipment or US state. Returns a short summary per case with its headline numbers and a link to the case page. Read-only.
- **Calculate cost per hire** (`tools.hire_calculate_cost_per_hire.get`): Use this when someone wants to know what one hired driver costs them. Adds up ad spend, job boards and team time from the numbers they give and returns cost per application, cost per hire and monthly hiring spend. Nothing is stored.
- **Calculate driver pay for a job ad** (`tools.hire_calculate_driver_pay.get`): Use this when a carrier pays drivers a percent of the truck's gross and wants a weekly and monthly pay figure for a job ad. Returns weekly, monthly and yearly pay before taxes, plus a ready line for the ad. Nothing is stored.
- **Check a driver job ad** (`tools.hire_check_driver_job_ad.get`): Use this when someone pastes a driver job ad and asks what to improve. Checks for pay as a number, exact home time, route, equipment, requirements, how to apply and location; flags vague phrases and words a job ad must not use. Nothing is stored.
- **Get the driver hiring checklist** (`tools.hire_get_driver_hiring_checklist.get`): Use this when a carrier asks what to check and file before a new driver's first trip. Returns FMCSA steps (application, driving records, previous employers, Clearinghouse, drug test, road test, medical card, qualification file) with rule links. Not legal advice. Read-only.
