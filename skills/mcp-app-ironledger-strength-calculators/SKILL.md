# IronLedger strength calculators

Free strength-training calculators, plus a checker for program files you import into IronLedger.

Hosted MCP server `https://www.ironledger.app/mcp`, listed in the official MCP registry as `app.ironledger/strength-calculators`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **One-rep max calculator** (`tools.strength_calculators_one_rep_max.get`): Estimate a one-rep max (1RM) from a set of weight × reps, with a percentage table and the load each rep count should allow. Epley by default, Brzycki optional. Estimates above 10 reps are flagged as less reliable.
- **Estimate one-rep max from a set and its RPE** (`tools.strength_calculators_rpe_estimate_max.get`): Estimate a one-rep max from weight, reps and RPE, treating RPE as reps in reserve (RPE 8 = 2 reps left) and applying the one-rep max formula to reps + reps in reserve.
- **Load for a target reps and RPE** (`tools.strength_calculators_rpe_target_load.get`): Find the load for a set of a given number of reps at a target RPE, from a known or estimated one-rep max. Rounded to the nearest 0.5.
- **Barbell plate calculator** (`tools.strength_calculators_plate_loading.get`): Work out which plates to put on each side of a barbell to reach a target weight, using standard gym plates or the plates you list. Reports the exact load and anything your plates can’t make.
- **Warm-up set calculator** (`tools.strength_calculators_warmup_sets.get`): Build a warm-up ramp to a working weight: plate-friendly jumps, reps falling from 10 to singles, with the plates for each set. The same ramp the IronLedger app suggests.
- **DOTS, IPF GL and Wilks calculator** (`tools.strength_calculators_powerlifting_score.get`): Score a powerlifting total (or a bench press) against bodyweight with DOTS, IPF GL points and the original Wilks, using the coefficients the OpenPowerlifting rankings use.
