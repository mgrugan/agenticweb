import { sql } from "drizzle-orm";
import { amortization, DEFAULT_PRIORITY_PARAMS, discoveryPriority, fitPowerLaw, wilsonInterval } from "@iae/optimization-engine";
import type { AnalyticsDTO, BenchmarkRunDTO, DataProvenance, TimeseriesPoint } from "@iae/shared-types";
import type { Database } from "../client.js";
import { NON_WORKFLOW_FAILURES } from "../stats.js";

type Row = Record<string, unknown>;
const n = (v: unknown) => (v === null || v === undefined ? 0 : Number(v));
const excluded = sql.raw(NON_WORKFLOW_FAILURES.map((f) => `'${f}'`).join(","));

/**
 * All analytics are computed from stored execution, discovery and cost records.
 * Nothing here is hard-coded; seeded demo rows are counted in `provenanceBreakdown`.
 */
export async function getAnalytics(db: Database, orgId: string, opts: { includeSeeded?: boolean } = {}): Promise<AnalyticsDTO> {
  const prov = opts.includeSeeded === false ? sql`and provenance <> 'seeded_demo'` : sql``;
  const [span] = (await db.execute(sql`select min(created_at) as first from executions where org_id = ${orgId}`)) as unknown as Row[];
  const first = span?.first ? new Date(String(span.first)) : null;
  const unit = !first || Date.now() - first.getTime() < 48 * 3600e3 ? "hour" : "day";
  const u = sql.raw(`'${unit}'`);
  const fmt = sql.raw(unit === "hour" ? `'YYYY-MM-DD"T"HH24:00'` : `'YYYY-MM-DD'`);
  const horizon = sql.raw(unit === "hour" ? `interval '48 hours'` : `interval '30 days'`);

  const [tot] = (await db.execute(sql`
    select
      (select count(*) from actions where org_id = ${orgId} and status in ('active','degraded') and current_workflow_id is not null) as verified_actions,
      (select count(*) from services where org_id = ${orgId}) as services,
      (select count(*) from executions where org_id = ${orgId} and source <> 'discovery' ${prov}) as total_exec,
      (select count(*) from executions where org_id = ${orgId} and source <> 'discovery' and status = 'VERIFIED_SUCCESS' ${prov}) as successes,
      (select count(*) from executions where org_id = ${orgId} and source <> 'discovery' and status in ('VERIFIED_SUCCESS','FAILED','UNKNOWN') ${prov}) as completed,
      (select avg(cost_usd) from executions where org_id = ${orgId} and source <> 'discovery' and status in ('VERIFIED_SUCCESS','FAILED','UNKNOWN') ${prov}) as avg_cost,
      (select coalesce(sum(cost_usd),0) from executions where org_id = ${orgId} and source <> 'discovery' and status in ('VERIFIED_SUCCESS','FAILED','UNKNOWN') ${prov}) as exec_spend,
      (select count(*) from compute_workers where last_heartbeat_at > now() - interval '30 seconds' and status <> 'offline') as workers,
      (select count(*) from discovery_jobs where org_id = ${orgId} and status = 'queued') as queued,
      (select count(*) from workflow_versions where org_id = ${orgId} and status = 'disabled') as failed_wf,
      (select coalesce(sum(amount_usd),0) from cost_records where org_id = ${orgId} and category = 'discovery' ${prov}) as discovery_spend`)) as unknown as Row[];
  const t = tot!;
  const successes = n(t.successes);
  const completed = n(t.completed);
  const w = wilsonInterval(successes, completed);

  const execSeries = (await db.execute(sql`
    select to_char(date_trunc(${u}, created_at), ${fmt}) as bucket,
      count(*) filter (where status = 'VERIFIED_SUCCESS') as success,
      count(*) filter (where status = 'FAILED') as failed,
      count(*) filter (where status = 'UNKNOWN') as unknown,
      count(*) filter (where status = 'APPROVAL_REQUIRED') as approval,
      coalesce(sum(cost_usd) filter (where status in ('VERIFIED_SUCCESS','FAILED','UNKNOWN')), 0) as cost,
      count(*) filter (where status = 'VERIFIED_SUCCESS' and strategy in ('cached_workflow','direct_api','browser_workflow')) as compiled_success,
      count(*) filter (where status = 'VERIFIED_SUCCESS' and strategy = 'ai_exploration') as ai_success
    from executions where org_id = ${orgId} and source <> 'discovery' and created_at > now() - ${horizon} ${prov}
    group by 1 order by 1`)) as unknown as Row[];

  const discSeries = (await db.execute(sql`
    select to_char(date_trunc(${u}, created_at), ${fmt}) as bucket, coalesce(sum(amount_usd), 0) as spend
    from cost_records where org_id = ${orgId} and category = 'discovery' and created_at > now() - ${horizon} ${prov} group by 1 order by 1`)) as unknown as Row[];
  const throughput = (await db.execute(sql`
    select to_char(date_trunc(${u}, c.created_at), ${fmt}) as bucket, count(*) as evaluated,
      count(*) filter (where c.status in ('verified','published','awaiting_approval')) as verified,
      count(*) filter (where c.status = 'rejected') as rejected
    from discovery_candidates c where c.org_id = ${orgId} and c.created_at > now() - ${horizon} group by 1 order by 1`)) as unknown as Row[];
  const capSeries = (await db.execute(sql`
    select to_char(date_trunc(${u}, w.created_at), ${fmt}) as bucket, count(distinct w.action_id) as published
    from workflow_versions w where w.org_id = ${orgId} and w.version = 1 group by 1 order by 1`)) as unknown as Row[];

  let cumulative = 0;
  const verifiedCapabilities: TimeseriesPoint[] = capSeries.map((r) => ({ bucket: String(r.bucket), capabilities: (cumulative += n(r.published)) }));
  const executionVolume: TimeseriesPoint[] = execSeries.map((r) => ({ bucket: String(r.bucket), success: n(r.success), failed: n(r.failed), unknown: n(r.unknown), approval: n(r.approval) }));
  const costPerSuccess: TimeseriesPoint[] = execSeries.map((r) => ({ bucket: String(r.bucket), costPerSuccess: n(r.success) ? n(r.cost) / n(r.success) : null }));
  const successRate: TimeseriesPoint[] = execSeries.map((r) => {
    const c = n(r.success) + n(r.failed) + n(r.unknown);
    const wi = wilsonInterval(n(r.success), c);
    return { bucket: String(r.bucket), rate: c ? n(r.success) / c : null, lower: wi?.lower ?? null, upper: wi?.upper ?? null };
  });
  const discoverySpend: TimeseriesPoint[] = discSeries.map((r) => ({ bucket: String(r.bucket), spend: n(r.spend) }));
  const discoveryThroughput: TimeseriesPoint[] = throughput.map((r) => ({ bucket: String(r.bucket), evaluated: n(r.evaluated), verified: n(r.verified), rejected: n(r.rejected) }));

  // Scaling: cumulative discovery spend vs verified & useful capabilities, per bucket.
  const scalingRows = (await db.execute(sql`
    with buckets as (
      select distinct date_trunc(${u}, created_at) as b from cost_records where org_id = ${orgId} and category = 'discovery'
    )
    select b,
      (select coalesce(sum(amount_usd),0) from cost_records where org_id = ${orgId} and category = 'discovery' and date_trunc(${u}, created_at) <= b) as spend,
      (select count(distinct action_id) from workflow_versions where org_id = ${orgId} and date_trunc(${u}, created_at) <= b) as verified,
      (select count(distinct action_id) from executions where org_id = ${orgId} and source <> 'discovery' and status = 'VERIFIED_SUCCESS' and date_trunc(${u}, created_at) <= b) as useful
    from buckets order by b`)) as unknown as Row[];
  const points = scalingRows.map((r) => ({ cumulativeSpendUsd: n(r.spend), verifiedCapabilities: n(r.verified), usefulCapabilities: n(r.useful) }));
  const fit = fitPowerLaw(points.map((p) => ({ x: p.cumulativeSpendUsd, y: p.verifiedCapabilities })), 8);

  // Amortisation per action, using measured costs where available.
  const amortRows = (await db.execute(sql`
    select a.key, a.raw_agent_cost_usd as raw_cfg,
      (select count(*) from executions e where e.action_id = a.id and e.source <> 'discovery' and e.strategy in ('cached_workflow','direct_api','browser_workflow') and e.status in ('VERIFIED_SUCCESS','FAILED','UNKNOWN')) as compiled_n,
      (select avg(cost_usd) from executions e where e.action_id = a.id and e.source <> 'discovery' and e.strategy in ('cached_workflow','direct_api','browser_workflow') and e.status in ('VERIFIED_SUCCESS','FAILED','UNKNOWN')) as compiled_cost,
      (select avg(cost_usd) from executions e where e.action_id = a.id and e.strategy = 'ai_exploration' and e.status in ('VERIFIED_SUCCESS','FAILED','UNKNOWN')) as raw_measured,
      (select coalesce(sum(amount_usd),0) from cost_records c where c.action_id = a.id and c.category = 'attributed_discovery') as disc,
      (select coalesce(sum(amount_usd),0) from cost_records c where c.action_id = a.id and c.category = 'maintenance') as maint,
      a.demand_estimate, a.value_estimate_usd, a.confidence, a.status
    from actions a where a.org_id = ${orgId} order by a.key`)) as unknown as Row[];
  let savingsTotal = 0;
  let savingsKnown = false;
  const amort = amortRows.map((r) => {
    const raw = r.raw_measured !== null ? n(r.raw_measured) : n(r.raw_cfg);
    const res = amortization({ executions: n(r.compiled_n), rawAgentCostUsd: raw, compiledExecutionCostUsd: n(r.compiled_cost), discoveryCostUsd: n(r.disc), maintenanceCostUsd: n(r.maint) });
    if (n(r.compiled_n) > 0) {
      savingsKnown = true;
      savingsTotal += res.savingsUsd;
    }
    return { actionKey: String(r.key), executions: n(r.compiled_n), rawAgentCostUsd: raw, compiledExecutionCostUsd: n(r.compiled_cost), discoveryCostUsd: n(r.disc), maintenanceCostUsd: n(r.maint), savingsUsd: res.savingsUsd, breakEvenExecutions: res.breakEvenExecutions };
  });

  // Discovery priority H(a) for existing actions (where should rediscovery compute go next?)
  const demandRows = (await db.execute(sql`select action_id, count(*) as c from executions where org_id = ${orgId} and source <> 'discovery' and created_at > now() - interval '30 days' group by 1`)) as unknown as Row[];
  const demandMap = new Map(demandRows.map((r) => [String(r.action_id), n(r.c)]));
  const idRows = (await db.execute(sql`select id, key from actions where org_id = ${orgId}`)) as unknown as Row[];
  const idByKey = new Map(idRows.map((r) => [String(r.key), String(r.id)]));
  const priorities = amortRows
    .map((r) => {
      const demand = demandMap.get(idByKey.get(String(r.key)) ?? "") ?? n(r.demand_estimate);
      const current = r.status === "disabled" ? 0 : n(r.confidence);
      const deltaP = Math.max(0, Math.min(1, 0.95 - current));
      const discoveryCost = n(r.disc) > 0 ? n(r.disc) : DEFAULT_PRIORITY_PARAMS.defaultDiscoveryCostUsd;
      const maintenanceCost = DEFAULT_PRIORITY_PARAMS.defaultMaintenanceCostUsd;
      const value = n(r.value_estimate_usd);
      return { actionKey: String(r.key), score: discoveryPriority({ demand, deltaP, value, discoveryCost, maintenanceCost }), demand, deltaP, value, discoveryCost, maintenanceCost };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 15);

  const provRows = (await db.execute(sql`select provenance, count(*) as c from executions where org_id = ${orgId} group by 1`)) as unknown as Row[];
  const provenanceBreakdown: Record<string, number> = {};
  for (const r of provRows) provenanceBreakdown[String(r.provenance)] = n(r.c);

  const verifiedActions = n(t.verified_actions);
  const discoverySpendUsd = n(t.discovery_spend);
  return {
    generatedAt: new Date().toISOString(),
    provenanceNote:
      "Computed from stored execution, discovery and cost records. Rows produced by the deterministic development provider are labelled 'deterministic' (model costs are reference-price estimates); rows created by the optional demo seeder are labelled 'seeded_demo'.",
    totals: {
      verifiedActions,
      indexedServices: n(t.services),
      totalExecutions: n(t.total_exec),
      verifiedSuccessRate: completed ? successes / completed : null,
      verifiedSuccessWilsonLower: w?.lower ?? null,
      avgExecutionCostUsd: t.avg_cost === null ? null : n(t.avg_cost),
      estimatedComputeSavingsUsd: savingsKnown ? savingsTotal : null,
      activeWorkers: n(t.workers),
      queuedDiscoveryJobs: n(t.queued),
      failedWorkflows: n(t.failed_wf),
      discoverySpendUsd,
      costPerVerifiedCapabilityUsd: verifiedActions ? discoverySpendUsd / verifiedActions : null,
      costPerSuccessfulExecutionUsd: successes ? n(t.exec_spend) / successes : null,
    },
    series: { verifiedCapabilities, executionVolume, costPerSuccess, discoverySpend, successRate, discoveryThroughput },
    scaling: { points, fit },
    amortization: amort,
    priorities,
    provenanceBreakdown,
  };
}

/* --------------------------------------------------------------- compute */

export async function computeDbStatus(db: Database, orgId: string) {
  const workers = (await db.execute(sql`select * from compute_workers order by started_at desc limit 100`)) as unknown as Row[];
  const [tok] = (await db.execute(sql`
    select coalesce(sum(tokens_in),0) as tin, coalesce(sum(tokens_out),0) as tout, coalesce(sum(cost_usd),0) as cost,
      coalesce(sum(tokens_in) filter (where created_at > now() - interval '24 hours'),0) as tin24,
      coalesce(sum(tokens_out) filter (where created_at > now() - interval '24 hours'),0) as tout24
    from compute_usage where org_id = ${orgId}`)) as unknown as Row[];
  const [spent] = (await db.execute(sql`select coalesce(sum(amount_usd),0) as s from cost_records where org_id = ${orgId} and category = 'discovery' and created_at >= date_trunc('day', now())`)) as unknown as Row[];
  const throughput = (await db.execute(sql`
    select to_char(date_trunc('hour', finished_at), 'YYYY-MM-DD"T"HH24:00') as bucket,
      count(*) filter (where status = 'completed') as completed, count(*) filter (where status in ('failed','budget_exceeded')) as failed,
      coalesce(sum(cost_usd),0) as spend, coalesce(sum(tokens_in + tokens_out),0) as tokens
    from discovery_jobs where org_id = ${orgId} and finished_at > now() - interval '48 hours' group by 1 order by 1`)) as unknown as Row[];
  return {
    workers: workers.map((w) => {
      const hb = new Date(String(w.last_heartbeat_at));
      const healthy = Date.now() - hb.getTime() < 30_000 && w.status !== "offline";
      return {
        id: String(w.id),
        hostname: String(w.hostname),
        status: (healthy ? w.status : "offline") as "idle" | "busy" | "offline" | "draining",
        concurrency: n(w.concurrency),
        activeJobs: n(w.active_jobs),
        processedJobs: n(w.processed_jobs),
        failedJobs: n(w.failed_jobs),
        lastHeartbeatAt: hb.toISOString(),
        startedAt: new Date(String(w.started_at)).toISOString(),
        healthy,
      };
    }),
    tokens: { in: n(tok!.tin), out: n(tok!.tout), last24hIn: n(tok!.tin24), last24hOut: n(tok!.tout24) },
    inferenceSpendUsd: n(tok!.cost),
    spentTodayUsd: n(spent!.s),
    throughput: throughput.map((r) => ({ bucket: String(r.bucket), completed: n(r.completed), failed: n(r.failed), spend: n(r.spend), tokens: n(r.tokens) })),
  };
}

export async function heartbeatWorker(db: Database, w: { id: string; hostname: string; status: string; concurrency: number; activeJobs: number; processedJobs: number; failedJobs: number; meta?: Record<string, unknown> }) {
  await db.execute(sql`
    insert into compute_workers (id, hostname, status, concurrency, active_jobs, processed_jobs, failed_jobs, meta, last_heartbeat_at)
    values (${w.id}, ${w.hostname}, ${w.status}, ${w.concurrency}, ${w.activeJobs}, ${w.processedJobs}, ${w.failedJobs}, ${JSON.stringify(w.meta ?? {})}::jsonb, now())
    on conflict (id) do update set status = excluded.status, concurrency = excluded.concurrency, active_jobs = excluded.active_jobs,
      processed_jobs = excluded.processed_jobs, failed_jobs = excluded.failed_jobs, meta = excluded.meta, last_heartbeat_at = now()`);
}

/* ------------------------------------------------------------ benchmarks */

export async function saveBenchmark(db: Database, orgId: string, run: { provider: string; provenance: DataProvenance; tasks: number; results: BenchmarkRunDTO["results"] }): Promise<string> {
  const [row] = (await db.execute(sql`insert into benchmark_runs (org_id, provider, provenance, tasks, results) values (${orgId}, ${run.provider}, ${run.provenance}, ${run.tasks}, ${JSON.stringify(run.results)}::jsonb) returning id`)) as unknown as Row[];
  return String(row!.id);
}

export async function listBenchmarks(db: Database, orgId: string, limit = 20): Promise<BenchmarkRunDTO[]> {
  const rows = (await db.execute(sql`select * from benchmark_runs where org_id = ${orgId} order by created_at desc limit ${limit}`)) as unknown as Row[];
  return rows.map((r) => ({ id: String(r.id), createdAt: new Date(String(r.created_at)).toISOString(), provider: String(r.provider), provenance: r.provenance as DataProvenance, tasks: n(r.tasks), results: r.results as BenchmarkRunDTO["results"] }));
}

void excluded;
