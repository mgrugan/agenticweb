"use client";

import type { TimeseriesPoint } from "@iae/shared-types";
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatBucket } from "@/lib/format";
import type { SeriesDef } from "@/lib/series";
import { AXIS_PROPS, ChartTooltip, type ValueFormatter } from "./chart-tooltip";

type Row = Record<string, string | number | null>;

interface BaseProps {
  data: TimeseriesPoint[] | Row[];
  series: SeriesDef[];
  xKey?: string;
  valueFormatter?: ValueFormatter;
  yDomain?: [number | "auto", number | "auto"];
  showLegend?: boolean;
}

function axisTick(fmt?: ValueFormatter) {
  return fmt ? (v: number) => fmt(v) : undefined;
}

/** Multi-series line/area chart over time buckets. */
export function TimeseriesChart({
  data,
  series,
  xKey = "bucket",
  valueFormatter,
  yDomain,
  showLegend = series.length > 1,
  variant = "area",
}: BaseProps & { variant?: "line" | "area" }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart data={data as Row[]} margin={{ top: 6, right: 8, bottom: 0, left: 0 }}>
        <CartesianGrid vertical={false} strokeDasharray="2 4" />
        <XAxis dataKey={xKey} {...AXIS_PROPS} tickFormatter={(v: string) => formatBucket(v)} minTickGap={24} />
        <YAxis {...AXIS_PROPS} width={52} tickFormatter={axisTick(valueFormatter)} domain={yDomain ?? ["auto", "auto"]} />
        <Tooltip content={<ChartTooltip valueFormatter={valueFormatter} />} cursor={{ stroke: "var(--border-strong)" }} />
        {showLegend ? <Legend iconType="square" iconSize={8} /> : null}
        {series.map((s) =>
          variant === "area" ? (
            <Area
              key={s.key}
              type="monotone"
              dataKey={s.key}
              name={s.label}
              stroke={s.color}
              fill={s.color}
              fillOpacity={0.08}
              strokeWidth={1.5}
              dot={data.length <= 2 ? { r: 3, strokeWidth: 0, fill: s.color } : false}
              connectNulls
              isAnimationActive={false}
            />
          ) : (
            <Line
              key={s.key}
              type="monotone"
              dataKey={s.key}
              name={s.label}
              stroke={s.color}
              strokeWidth={1.5}
              dot={data.length <= 2 ? { r: 3, strokeWidth: 0, fill: s.color } : false}
              connectNulls
              isAnimationActive={false}
            />
          ),
        )}
      </ComposedChart>
    </ResponsiveContainer>
  );
}

/** Stacked bars (e.g. execution volume by outcome). */
export function StackedBarChart({ data, series, xKey = "bucket", valueFormatter, showLegend = true }: BaseProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data as Row[]} margin={{ top: 6, right: 8, bottom: 0, left: 0 }}>
        <CartesianGrid vertical={false} strokeDasharray="2 4" />
        <XAxis dataKey={xKey} {...AXIS_PROPS} tickFormatter={(v: string) => formatBucket(v)} minTickGap={24} />
        <YAxis {...AXIS_PROPS} width={44} tickFormatter={axisTick(valueFormatter)} allowDecimals={false} />
        <Tooltip content={<ChartTooltip valueFormatter={valueFormatter} />} cursor={{ fill: "var(--surface-2)" }} />
        {showLegend ? <Legend iconType="square" iconSize={8} /> : null}
        {series.map((s, i) => (
          <Bar
            key={s.key}
            dataKey={s.key}
            name={s.label}
            stackId="stack"
            fill={s.color}
            radius={i === series.length - 1 ? [2, 2, 0, 0] : 0}
            maxBarSize={28}
            isAnimationActive={false}
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}

/** Value line with a shaded confidence band (e.g. success rate + Wilson interval). */
export function BandChart({
  data,
  valueKey,
  lowerKey,
  upperKey,
  valueLabel = "Success rate",
  bandLabel = "Wilson 95% CI",
  xKey = "bucket",
  valueFormatter,
  yDomain = [0, 1],
}: {
  data: TimeseriesPoint[] | Row[];
  valueKey: string;
  lowerKey: string | null;
  upperKey: string | null;
  valueLabel?: string;
  bandLabel?: string;
  xKey?: string;
  valueFormatter?: ValueFormatter;
  yDomain?: [number | "auto", number | "auto"];
}) {
  const rows = (data as Row[]).map((d) => ({
    ...d,
    __band:
      lowerKey && upperKey && typeof d[lowerKey] === "number" && typeof d[upperKey] === "number"
        ? [d[lowerKey] as number, d[upperKey] as number]
        : null,
  }));
  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart data={rows} margin={{ top: 6, right: 8, bottom: 0, left: 0 }}>
        <CartesianGrid vertical={false} strokeDasharray="2 4" />
        <XAxis dataKey={xKey} {...AXIS_PROPS} tickFormatter={(v: string) => formatBucket(v)} minTickGap={24} />
        <YAxis {...AXIS_PROPS} width={44} tickFormatter={axisTick(valueFormatter)} domain={yDomain} />
        <Tooltip content={<ChartTooltip valueFormatter={valueFormatter} />} cursor={{ stroke: "var(--border-strong)" }} />
        <Legend iconType="square" iconSize={8} />
        {lowerKey && upperKey ? (
          <Area
            dataKey="__band"
            name={bandLabel}
            stroke="none"
            fill="var(--chart-1)"
            fillOpacity={0.14}
            connectNulls
            isAnimationActive={false}
          />
        ) : null}
        <Line
          type="monotone"
          dataKey={valueKey}
          name={valueLabel}
          stroke="var(--chart-1)"
          strokeWidth={1.5}
          dot={rows.length <= 2 ? { r: 3, strokeWidth: 0, fill: "var(--chart-1)" } : false}
          connectNulls
          isAnimationActive={false}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}

/** Grouped bars over a categorical x-axis (e.g. benchmark strategies). */
export function CategoryBarChart({
  data,
  xKey,
  series,
  valueFormatter,
  showLegend = series.length > 1,
}: {
  data: Row[];
  xKey: string;
  series: SeriesDef[];
  valueFormatter?: ValueFormatter;
  showLegend?: boolean;
}) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 6, right: 8, bottom: 0, left: 0 }}>
        <CartesianGrid vertical={false} strokeDasharray="2 4" />
        <XAxis dataKey={xKey} {...AXIS_PROPS} interval={0} />
        <YAxis {...AXIS_PROPS} width={56} tickFormatter={axisTick(valueFormatter)} />
        <Tooltip
          content={<ChartTooltip valueFormatter={valueFormatter} labelFormatter={(l) => String(l)} />}
          cursor={{ fill: "var(--surface-2)" }}
        />
        {showLegend ? <Legend iconType="square" iconSize={8} /> : null}
        {series.map((s) => (
          <Bar key={s.key} dataKey={s.key} name={s.label} fill={s.color} radius={[2, 2, 0, 0]} maxBarSize={36} isAnimationActive={false} />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}

/** Lines against a numeric x-axis (e.g. cumulative spend vs capabilities). */
export function NumericLineChart({
  data,
  xKey,
  series,
  xFormatter,
  valueFormatter,
}: {
  data: Row[];
  xKey: string;
  series: SeriesDef[];
  xFormatter?: ValueFormatter;
  valueFormatter?: ValueFormatter;
}) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 6, right: 12, bottom: 0, left: 0 }}>
        <CartesianGrid vertical={false} strokeDasharray="2 4" />
        <XAxis dataKey={xKey} type="number" domain={["dataMin", "dataMax"]} {...AXIS_PROPS} tickFormatter={axisTick(xFormatter)} />
        <YAxis {...AXIS_PROPS} width={40} tickFormatter={axisTick(valueFormatter)} allowDecimals={false} />
        <Tooltip
          content={
            <ChartTooltip
              valueFormatter={valueFormatter}
              labelFormatter={(l) => (xFormatter && typeof l === "number" ? xFormatter(l) : String(l))}
            />
          }
          cursor={{ stroke: "var(--border-strong)" }}
        />
        <Legend iconType="square" iconSize={8} />
        {series.map((s) => (
          <Line
            key={s.key}
            type="monotone"
            dataKey={s.key}
            name={s.label}
            stroke={s.color}
            strokeWidth={1.5}
            dot={{ r: 2, strokeWidth: 0, fill: s.color }}
            isAnimationActive={false}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
