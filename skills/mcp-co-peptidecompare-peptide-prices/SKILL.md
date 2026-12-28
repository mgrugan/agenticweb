# PeptideCompare.co: 2027 US Peptide, Lab & Legitimacy Prices

2027 cash prices across 513 US peptide clinics, 163 lab rules, FDA/HHS 503A & HSA/FSA tools.

Hosted MCP server `https://peptidecompare.co/mcp`, listed in the official MCP registry as `co.peptidecompare/peptide-prices`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Every priced peptide and stack** (`tools.peptide_prices_list_compounds.get`): Every prescribed peptide, NAD+ and peptide stack that US online clinics price, with its lowest and typical cost per 30 days, how many clinics price it, its FDA standing in a few words, and its price page on PeptideCompare.co.
- **Current peptide promo codes and sales** (`tools.peptide_prices_find_peptide_deals.search`): Promo codes, first-order offers and seasonal sales (Black Friday, Cyber Monday) that US peptide clinics state on their own pages now, each in the clinic's words with the day read. Optionally only clinics that price a given compound.
- **Match Top-3 US peptide telehealth clinics by goal, state, budget, and labs** (`tools.peptide_prices_match_peptide_telehealth.get`): Match a user's peptide protocol goal, US state, monthly cash budget, and baseline blood-work preference to the Top-3 state-eligible verified US prescribing telehealth clinics, verified reader promo codes, and NY/NJ/RI-compliant baseline lab options.
- **Goal-to-protocol peptide & US state lab-safety screener** (`tools.peptide_prices_screen_goal_protocol_cost.get`): Screen a user's peptide goal (recovery, metabolic, sleep, or skin), US state, optional monthly budget cap, and HSA/FSA preference to match EPC-ranked US prescribing telehealth clinics and strict NY/NJ/RI-compliant cash baseline labs.
- **90-day peptide protocol cash budget planner (consult + vials + state-compliant labs)** (`tools.peptide_prices_plan_ninety_day_protocol_bud.get`): Calculate exact 90-day all-in cash totals (clinician consult + 90-day prescribed vials + state-compliant baseline bloodwork) by US state, target peptide or multi-peptide stack, baseline lab need, and HSA/FSA preference, with strict NY/NJ/RI lab gating and EPC-ranked US telehealth clinics.
- **Compare clinic-billed lab bundle markup vs direct cash labs + telehealth Rx** (`tools.peptide_prices_compare_clinic_vs_diy_lab_sa.get`): Compare bundled concierge clinic bloodwork markups ($250 to $750) against direct cash Labcorp IGF-1 ($37) and 83-biomarker panels ($399/yr) paired with verified 90-day US telehealth Rx by US state, with strict NY/NJ/RI lab compliance gating.
