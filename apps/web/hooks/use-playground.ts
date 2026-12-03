"use client";

import { useMutation } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { rawRequest } from "@/lib/api";
import {
  curlSnippet,
  ENDPOINTS,
  type EndpointDef,
  type HttpMethod,
  pathParams,
  PRESETS,
  resolvePath,
  sdkSnippet,
} from "@/lib/playground";
import { prettyJson, safeJsonParse } from "@/lib/utils";

function bodyText(ep: EndpointDef | undefined): string {
  return ep?.defaultBody !== undefined ? prettyJson(ep.defaultBody) : "";
}

/** State + request logic for the API playground. */
export function usePlayground(apiBaseUrl: string) {
  const first = ENDPOINTS[0] as EndpointDef;
  const [endpointId, setEndpointId] = useState(first.id);
  const endpoint = ENDPOINTS.find((e) => e.id === endpointId) ?? first;
  const [method, setMethod] = useState<HttpMethod>(first.method);
  const [params, setParams] = useState<Record<string, string>>({});
  const [query, setQuery] = useState(first.defaultQuery ?? "");
  const [body, setBody] = useState(bodyText(first));

  const selectEndpoint = (id: string) => {
    const ep = ENDPOINTS.find((e) => e.id === id);
    if (!ep) return;
    setEndpointId(id);
    setMethod(ep.method);
    setParams({});
    setQuery(ep.defaultQuery ?? "");
    setBody(bodyText(ep));
  };

  const applyPreset = (label: string) => {
    const preset = PRESETS.find((p) => p.label === label);
    if (!preset) return;
    selectEndpoint(preset.endpointId);
    if (preset.params) setParams(preset.params);
    if (preset.body !== undefined) setBody(prettyJson(preset.body));
  };

  const paramNames = useMemo(() => pathParams(endpoint.path), [endpoint.path]);
  const path = resolvePath(endpoint.path, params, query);
  const parsed = useMemo(() => safeJsonParse(body), [body]);
  const sendsBody = method !== "GET" && method !== "DELETE";
  const bodyValue = sendsBody && parsed.ok ? parsed.value : undefined;
  const missingParams = paramNames.filter((p) => !params[p]);

  const mutation = useMutation({
    mutationFn: () => rawRequest(method, path, sendsBody ? (bodyValue ?? {}) : undefined),
  });

  const snippets = useMemo(
    () => ({
      curl: curlSnippet(method, `${apiBaseUrl}${path}`, sendsBody ? bodyValue : undefined),
      sdk: sdkSnippet(endpoint, params, bodyValue, apiBaseUrl),
    }),
    [method, apiBaseUrl, path, sendsBody, bodyValue, endpoint, params],
  );

  return {
    endpoint,
    endpointId,
    selectEndpoint,
    applyPreset,
    method,
    setMethod,
    paramNames,
    params,
    setParam: (k: string, v: string) => setParams((p) => ({ ...p, [k]: v })),
    query,
    setQuery,
    body,
    setBody,
    bodyError: sendsBody && !parsed.ok ? parsed.error : null,
    sendsBody,
    path,
    missingParams,
    send: () => mutation.mutate(),
    response: mutation.data,
    error: mutation.error,
    pending: mutation.isPending,
    snippets,
  };
}
