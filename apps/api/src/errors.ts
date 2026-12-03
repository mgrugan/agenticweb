import type { FastifyError, FastifyInstance } from "fastify";
import { hasZodFastifySchemaValidationErrors } from "fastify-type-provider-zod";
import { ExecutionError } from "@iae/execution-engine";
import { BudgetExceededError, PolicyViolationError } from "@iae/policy-engine";

export class ApiError extends Error {
  constructor(
    readonly statusCode: number,
    readonly code: string,
    message: string,
    readonly details?: unknown,
  ) {
    super(message);
  }
}

export const notFound = (what: string) => new ApiError(404, "NOT_FOUND", `${what} not found`);

/** Uniform error envelope: { error: { code, message, details? } }. Internal errors never leak stack traces. */
export function registerErrorHandler(app: FastifyInstance) {
  app.setErrorHandler((err: FastifyError | Error, req, reply) => {
    if (hasZodFastifySchemaValidationErrors(err)) {
      return reply.status(400).send({ error: { code: "VALIDATION_ERROR", message: "request validation failed", details: err.validation.map((v) => ({ path: v.instancePath, message: v.message })) } });
    }
    if (err instanceof ApiError) return reply.status(err.statusCode).send({ error: { code: err.code, message: err.message, ...(err.details !== undefined ? { details: err.details } : {}) } });
    if (err instanceof ExecutionError) return reply.status(err.httpStatus).send({ error: { code: err.code, message: err.message, ...(err.details !== undefined ? { details: err.details } : {}) } });
    if (err instanceof PolicyViolationError) return reply.status(403).send({ error: { code: "POLICY_VIOLATION", message: err.message } });
    if (err instanceof BudgetExceededError) return reply.status(402).send({ error: { code: "BUDGET_EXCEEDED", message: err.message } });
    const fe = err as FastifyError;
    if (fe.statusCode && fe.statusCode < 500) return reply.status(fe.statusCode).send({ error: { code: fe.code ?? "BAD_REQUEST", message: fe.message } });
    req.log.error({ err }, "unhandled error");
    return reply.status(500).send({ error: { code: "INTERNAL", message: "internal server error" } });
  });
  app.setNotFoundHandler((req, reply) => reply.status(404).send({ error: { code: "NOT_FOUND", message: `route ${req.method} ${req.url} not found` } }));
}
