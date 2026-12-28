# Darwin Trials · MuJoCo robot simulation

Free robot simulation. Test quadruped push recovery, Unitree Go2, G1 and MJCF robot arms in MuJoCo.

Hosted MCP server `https://api.darwintrials.com/mcp`, listed in the official MCP registry as `com.darwintrials/quadruped-robot-simulation`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **g1_train** (`tools.quadruped_robot_simu_g1_train.get`): Train and independently test a Unitree G1 humanoid robot balance controller in ONE free call. Use {} for defaults or {"payloadGrams":600}. Returns 15 training/validation episodes, 6 fresh tests, export and optional batch terms. No payment. Stop after success.
- **go2_train** (`tools.quadruped_robot_simu_go2_train.get`): Train and independently test a Unitree GO2 quadruped robot balance controller in ONE free call. Use {} for defaults or {"payloadGrams":600}. Returns 15 training/validation episodes, 6 fresh tests, export and optional batch terms. No payment. Stop after success.
- **robot_review** (`tools.quadruped_robot_simu_robot_review.get`): Free budget and product review. For 401-1000 personal simulations only Professional qualifies. Use dataset for labelled Go2 data, personal_training for Unitree skills or fixed-base MJCF gain search. Other goals run a public demo. Does not spend. Supply robot, objective, cases and a decimal budgetUSDC string. No budget means no paid recommendation.
- **unitree_guide** (`tools.quadruped_robot_simu_unitree_guide.get`): Free skill catalog and G1 memory preview. Pass targetSkill with experience to inspect transfer without running. Go2 walk, run, obstacle, recovery. G1 sorting (left or right moving platform, 6 mm accuracy, transfer with experience), adaptive (online slip estimation, grip correction, replan steps to moving stand), delivery_hard (divider, shifted box, varying friction and partially occluded camera), delivery (depth vision, find, lift, transfer and release on a second platform), pickup (end holding), carry (already loaded), walk, balance, arms. Pass minimumSimulations and budgetUSDC. Use prepareDe
- **mjcf_check** (`tools.quadruped_robot_simu_mjcf_check.get`): Robot arm simulation and MJCF controller test in MuJoCo. Run the free arm demo with {} to reach a point and compare success before and after tuning. For custom robots send xml with target joint values or goal (site and xyz). Optionally set candidate.
- **mjcf_guide** (`tools.quadruped_robot_simu_mjcf_guide.get`): Free custom robot workflow with a complete inline XML example and supported MJCF subset. No upload.
