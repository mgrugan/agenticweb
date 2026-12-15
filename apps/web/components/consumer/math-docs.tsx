/**
 * "The math" section of /app/docs. Every formula here is the one the code uses
 * (packages/optimization-engine, apps/web/lib/server/threats.ts, packages/site-agent/src/mcp-registry.ts).
 * Example numbers are labelled as examples.
 */

const F = ({ children }: { children: React.ReactNode }) => <pre className="c-code c-formula" tabIndex={0}>{children}</pre>;

export function MathDocs() {
  return (
    <>
      <p>
        Tesseract moves the expensive part of using a website (an AI model reading pages and deciding what to click) out of every request and into a
        one-off learning step. These are the formulas behind that, with the cost of each step in O notation.
      </p>

      <h3 className="c-h3">Summary: cost per request</h3>
      <div className="c-table-wrap" tabIndex={0}>
        <table className="c-table">
          <thead>
            <tr>
              <th>Task</th>
              <th>AI agent on its own</th>
              <th>With Tesseract</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>Do a task on a website</th>
              <td>O(k · T) model tokens: k page steps, T tokens read per page</td>
              <td>O(s) web requests, 0 model tokens (s = fixed steps, usually 1)</td>
            </tr>
            <tr>
              <th>Find the right tool among N</th>
              <td>O(N · t) tokens: every tool description in the prompt</td>
              <td>O(log N + m) index search, O(m · t) tokens for the m best matches</td>
            </tr>
            <tr>
              <th>Is this link malware or phishing?</th>
              <td>O(T) tokens per question, and a model can&rsquo;t know yesterday&rsquo;s new phishing domains</td>
              <td>O(L · log n) comparisons on 1.4M known domains, about 10 µs</td>
            </tr>
            <tr>
              <th>Learning a site</th>
              <td>repeated on every request</td>
              <td>once, O(c · r) live test calls (c candidate actions, r repeats), then reused</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 className="c-h3">1. Learn once, run many times (break-even)</h3>
      <p>
        Let r be the cost of an AI agent doing a task itself, c the cost of running the tested action, D the one-off cost of learning the site and M the
        cost of keeping it tested. Over N runs:
      </p>
      <F>{`AI on its own:   N · r
With Tesseract:  D + M + N · c
Break-even:      N* = (D + M) / (r − c)        (only when c < r)`}</F>
      <p className="c-muted">
        Example (illustrative): an agent reading ~20,000 tokens of pages per task costs about r ≈ $0.04 at $2 per million input tokens; a tested action is one
        web request, c ≈ $0.00001; learning a site with Claude costs about D ≈ $0.035. Then N* ≈ 0.035 / 0.04 ≈ 1: it pays for itself on the first run,
        and every run after saves about 99.97% of the cost. Sites learned from published API descriptions or MCP registries cost D ≈ 0 (no model at all).
      </p>

      <h3 className="c-h3">2. When an action is trusted: the Wilson lower bound</h3>
      <p>
        Every candidate action is called live n times. With s successes, p̂ = s / n, and z = 1.96 (95% confidence), the cautious estimate of how often it
        works is the lower end of the Wilson score interval:
      </p>
      <F>{`lower = ( p̂ + z²/2n − z · √( p̂(1−p̂)/n + z²/4n² ) ) / ( 1 + z²/n )

publish only if  n ≥ 5  and  lower ≥ 0.5

5 of 5 successes:  lower = 1 / 1.768 = 0.566  → published
4 of 5 successes:  lower = 0.376            → not published`}</F>
      <p className="c-muted">
        Why not just the success rate? Three lucky calls can give 100%. The Wilson bound penalises small samples, so an action needs real evidence before
        anyone relies on it. Cost: O(n) calls per action, once.
      </p>

      <h3 className="c-h3">3. Staying reliable after launch</h3>
      <p>Each real run updates a confidence score with an exponential moving average (α = 0.2):</p>
      <F>{`confidence ← confidence + α · (outcome − confidence)      outcome = 1 success, 0 failure

disable when: 3 structural failures in a row,
          or: confidence < 0.2 after at least 10 runs`}</F>
      <p className="c-muted">
        O(1) work per run. Old results fade by a factor of 0.8 per run, so a site that changes is noticed within a few calls, and the agent re-learns it.
      </p>

      <h3 className="c-h3">4. What to learn first: discovery priority</h3>
      <F>{`H(a) = D(a) · ΔP(a) · V(a) / ( C(a) + M(a) )

D  = expected demand          ΔP = how much more often it would succeed
V  = value of a success       C  = cost to learn   M = cost to maintain`}</F>
      <p className="c-muted">
        Candidates are sorted by H and taken greedily until the day&rsquo;s budget is spent: O(c log c) for c candidates. The daily Claude budget is a hard
        cap, so learning can never run up a bill.
      </p>

      <h3 className="c-h3">5. Finding the right action</h3>
      <p>
        Agents connected over MCP can search instead of loading every tool. Postgres full-text search uses an inverted index (GIN): a query costs about
        O(log N + m) for m matches, instead of putting all N tool descriptions into the model&rsquo;s prompt.
      </p>
      <F>{`Loading every tool:  N · t tokens per request     (N = 4,000 tools, t ≈ 150 tokens → 600,000 tokens)
find_actions:        m · t tokens per request     (m = 10                     →   1,500 tokens)
Saving:              1 − m/N = 99.75% of prompt tokens at N = 4,000, and it grows with N`}</F>

      <h3 className="c-h3" id="threat-check">
        6. Malware and phishing check
      </h3>
      <p>
        The Threat Check action answers &ldquo;is this link on a known malware or phishing list?&rdquo; from two public feeds (HaGeZi Threat Intelligence and
        Phishing.Database, about 1.4 million domains, refreshed daily). Each domain is stored as a 64-bit fingerprint (FNV-1a) in one sorted array.
      </p>
      <F>{`Memory:   8 bytes × n  = 8 × 1.43M ≈ 11.4 MB      (vs ~150 MB as text strings)
Lookup:   check the host and each parent domain (L labels), binary search each
          O(L · log₂ n) ≈ 4 × 21 = 84 comparisons ≈ 10 µs (measured)
False alarm chance per lookup:  n / 2⁶⁴ ≈ 1.43×10⁶ / 1.84×10¹⁹ ≈ 8×10⁻¹⁴`}</F>
      <p className="c-muted">
        Asking an AI model the same question costs hundreds of tokens and about a second per link, and the model can&rsquo;t know domains registered after
        its training. The lookup is about 100,000 times faster, free, and current to the day. Free to use:{" "}
        <a className="c-link" href="/api/tools/threat-check?domain=example.com">
          /api/tools/threat-check?domain=example.com
        </a>
        .
      </p>

      <h3 className="c-h3">7. Screening third-party MCP servers</h3>
      <p>Before a server from the MCP registry is offered to anyone, every one of these checks must pass (any failure rejects the whole server):</p>
      <F>{`domain on 1.4M-domain blocklist?        O(L · log n)
instructions aimed at the AI?            O(|text|)   regex scan of every name, description and schema
asks for secrets (keys, passwords)?      O(p)        p = input fields
read-only tools only                     O(t)        t = tools
live call, answer scanned again          O(t' · |answer|)
tool list fingerprint (rug-pull check)   O(|tools|)  SHA-256, re-screen when it changes`}</F>
      <p className="c-muted">
        Nothing from the registry is downloaded or run, so the classic malware route (installing a package) is closed. Answers are scanned again on every
        real call: O(|answer|) per run.
      </p>
    </>
  );
}
