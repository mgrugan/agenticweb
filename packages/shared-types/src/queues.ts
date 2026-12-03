/** BullMQ queue names and payloads shared by the API (producer) and workers (consumers). */
export const QUEUES = {
  discovery: "iae-discovery",
  benchmark: "iae-benchmark",
} as const;

export interface DiscoveryJobPayload {
  jobId: string;
  orgId: string;
}

export interface BenchmarkJobPayload {
  orgId: string;
  tasks: number;
  provider: "deterministic" | "anthropic";
}
