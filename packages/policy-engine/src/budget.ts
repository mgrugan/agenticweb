export class BudgetExceededError extends Error {
  readonly code = "BUDGET_EXCEEDED";
  constructor(
    message: string,
    readonly limitUsd: number,
    readonly spentUsd: number,
  ) {
    super(message);
    this.name = "BudgetExceededError";
  }
}

/** Tracks spend against a hard limit. `reserve` must be called before spending. */
export class BudgetTracker {
  private spent = 0;
  private reserved = 0;
  constructor(
    readonly limitUsd: number,
    initialSpentUsd = 0,
  ) {
    this.spent = initialSpentUsd;
  }
  get spentUsd(): number {
    return this.spent;
  }
  get remainingUsd(): number {
    return Math.max(0, this.limitUsd - this.spent - this.reserved);
  }
  canAfford(amountUsd: number): boolean {
    return this.spent + this.reserved + amountUsd <= this.limitUsd + 1e-12;
  }
  /** Reserve an estimated amount; returns a settle function that records the actual spend. */
  reserve(estimateUsd: number): (actualUsd: number) => void {
    if (!this.canAfford(estimateUsd)) {
      throw new BudgetExceededError(
        `budget of $${this.limitUsd.toFixed(4)} would be exceeded (spent $${this.spent.toFixed(4)}, requested $${estimateUsd.toFixed(4)})`,
        this.limitUsd,
        this.spent,
      );
    }
    this.reserved += estimateUsd;
    let settled = false;
    return (actualUsd: number) => {
      if (settled) return;
      settled = true;
      this.reserved -= estimateUsd;
      this.spent += actualUsd;
    };
  }
  record(amountUsd: number): void {
    this.spent += amountUsd;
  }
}

/** Simple in-process token bucket used for per-service rate limiting. */
export class TokenBucket {
  private tokens: number;
  private last: number;
  constructor(
    private readonly capacity: number,
    private readonly refillPerSecond: number,
    private readonly now: () => number = Date.now,
  ) {
    this.tokens = capacity;
    this.last = now();
  }
  tryTake(n = 1): boolean {
    const t = this.now();
    this.tokens = Math.min(this.capacity, this.tokens + ((t - this.last) / 1000) * this.refillPerSecond);
    this.last = t;
    if (this.tokens >= n) {
      this.tokens -= n;
      return true;
    }
    return false;
  }
}

export class RateLimiterRegistry {
  private buckets = new Map<string, TokenBucket>();
  take(key: string, perMinute: number): boolean {
    let b = this.buckets.get(key);
    if (!b) {
      b = new TokenBucket(Math.max(1, perMinute), perMinute / 60);
      this.buckets.set(key, b);
    }
    return b.tryTake();
  }
}
