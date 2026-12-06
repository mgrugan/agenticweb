import { describe, expect, it } from "vitest";
import { parseGoal } from "../components/consumer/goals";

describe("parseGoal: finance goals", () => {
  it("keeps plain conversion as a conversion", () => {
    expect(parseGoal("Convert 250 USD to JPY")).toMatchObject({ kind: "convert", amount: 250, from: "USD", to: "JPY" });
  });
  it("routes a comparison to the ranked rate goal", () => {
    expect(parseGoal("Compare rates for 1000 USD to EUR")).toMatchObject({ kind: "fxbest", amount: 1000, from: "USD", to: "EUR" });
    expect(parseGoal("compare rates 500 gbp to usd")).toMatchObject({ kind: "fxbest", from: "GBP", to: "USD" });
  });
  it("reads a ticker or a company name", () => {
    expect(parseGoal("stock AAPL")).toMatchObject({ kind: "stock", symbol: "AAPL" });
    expect(parseGoal("Brief me on Apple stock")).toMatchObject({ kind: "stock", query: "Apple" });
    expect(parseGoal("stock Tesla")).toMatchObject({ kind: "stock", query: "Tesla" });
  });
  it("reads market hours with a day", () => {
    expect(parseGoal("Is the stock market open tomorrow?")?.kind).toBe("market");
    expect(parseGoal("market hours 2026-12-25")).toMatchObject({ kind: "market", date: "2026-12-25" });
  });
  it("reads an odds question", () => {
    expect(parseGoal("What are the odds of a Fed rate cut?")).toMatchObject({ kind: "odds", query: "Fed rate cut" });
    expect(parseGoal("odds of recession in 2027")).toMatchObject({ kind: "odds", query: "recession in 2027" });
  });
  it("leaves earlier goals alone", () => {
    expect(parseGoal("Plan a weekend in Lisbon")?.kind).toBe("trip");
    expect(parseGoal("Is the London Tube running right now?")?.kind).toBe("tube");
    expect(parseGoal("What's big in tech today?")?.kind).toBe("news");
  });
});
