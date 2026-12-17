import { jsxs, jsx } from "react/jsx-runtime";
import { useNavigate, Link } from "@tanstack/react-router";
import { c as createSsrRpc, u as useServerFn } from "./createSsrRpc-CTaPmQxO.js";
import { useQueryClient, useQuery, useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { useState } from "react";
import { ResponsiveContainer, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Line } from "recharts";
import { LogOut, Sparkles, Moon, TrendingUp, Activity, Footprints, Heart, Zap, Bell, ShieldCheck, Trash2 } from "lucide-react";
import { S as Sidebar } from "./Sidebar-My5wNGCf.js";
import { a as createServerFn } from "./server-Jk0aue_U.js";
import { z } from "zod";
import { r as requireAuth } from "./auth-middleware-V4hx-w8C.js";
import { R as Route } from "./router-Dz5g8FL5.js";
import "node:async_hooks";
import "h3-v2";
import "@tanstack/router-core";
import "seroval";
import "@tanstack/history";
import "@tanstack/router-core/ssr/client";
import "@tanstack/router-core/ssr/server";
import "@tanstack/react-router/ssr/server";
import "./auth.server-DQ_aLxx0.js";
import "node:crypto";
import "mongodb";
const PredictInput = z.object({
  steps: z.number().min(0).max(5e4),
  active_minutes: z.number().min(0).max(600),
  heart_rate: z.number().min(30).max(220),
  time_in_bed: z.number().min(0).max(24)
});
const predictAndSave = createServerFn({
  method: "POST"
}).middleware([requireAuth]).validator((input) => PredictInput.parse(input)).handler(createSsrRpc("1dc403caea15b16885e3957ced461800d622a8630d6eca4bc91d78779de59aa5"));
const listMyPredictions = createServerFn({
  method: "GET"
}).middleware([requireAuth]).handler(createSsrRpc("758436f67a02747e4f292cbc2d09b12c0d0597acdec752c85fe0a7c39e504eac"));
const deletePrediction = createServerFn({
  method: "POST"
}).middleware([requireAuth]).validator((input) => z.object({
  id: z.string().min(1)
}).parse(input)).handler(createSsrRpc("bbcbf951be73b10f1353034f9fd556ce29a3c75f9a0e2d23bb70ef23bf2325b5"));
function Dashboard() {
  const {
    user
  } = Route.useRouteContext();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const list = useServerFn(listMyPredictions);
  const predictFn = useServerFn(predictAndSave);
  const delFn = useServerFn(deletePrediction);
  const {
    data: rows = [],
    isLoading
  } = useQuery({
    queryKey: ["predictions"],
    queryFn: () => list()
  });
  const [form, setForm] = useState({
    steps: 8500,
    active_minutes: 45,
    heart_rate: 68,
    time_in_bed: 8
  });
  const predict = useMutation({
    mutationFn: () => predictFn({
      data: form
    }),
    onSuccess: () => qc.invalidateQueries({
      queryKey: ["predictions"]
    })
  });
  const del = useMutation({
    mutationFn: (id) => delFn({
      data: {
        id
      }
    }),
    onSuccess: () => qc.invalidateQueries({
      queryKey: ["predictions"]
    })
  });
  const signOut = async () => {
    await qc.cancelQueries();
    qc.clear();
    navigate({
      to: "/login",
      replace: true
    });
  };
  const avgEff = rows.length ? +(rows.reduce((s, r) => s + Number(r.sleep_efficiency), 0) / rows.length).toFixed(1) : 0;
  const avgHours = rows.length ? +(rows.reduce((s, r) => s + Number(r.predicted_hours), 0) / rows.length).toFixed(2) : 0;
  rows.length ? Math.round(rows.filter((r) => r.quality === "GOOD SLEEP").length / rows.length * 100) : 0;
  const asleepPct = rows.length ? Math.round(rows.filter((r) => r.predicted_hours >= 7).length / rows.length * 100) : 0;
  const chartData = [...rows].reverse().slice(-14).map((r, i) => ({
    x: i + 1,
    eff: Number(r.sleep_efficiency),
    hours: Number(r.predicted_hours)
  }));
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen", children: [
    /* @__PURE__ */ jsx(Sidebar, {}),
    /* @__PURE__ */ jsxs("div", { className: "md:pl-20", children: [
      /* @__PURE__ */ jsxs("header", { className: "flex flex-wrap items-center justify-between gap-4 border-b border-[oklch(0.85_0.17_200/0.15)] px-6 py-5 md:px-12", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("div", { className: "text-xs uppercase tracking-widest neon-text", children: "Researcher Portal" }),
          /* @__PURE__ */ jsx("h1", { className: "font-display text-2xl font-bold", children: "Sleep Quality Dashboard" }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: user?.email })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsx(Link, { to: "/", className: "rounded-lg border border-[oklch(0.85_0.17_200/0.3)] px-4 py-2 text-sm hover:bg-[oklch(0.85_0.17_200/0.08)]", children: "View Site" }),
          /* @__PURE__ */ jsxs("button", { onClick: signOut, className: "inline-flex items-center gap-2 rounded-lg border border-[oklch(0.85_0.17_200/0.3)] px-4 py-2 text-sm hover:bg-[oklch(0.85_0.17_200/0.08)]", children: [
            /* @__PURE__ */ jsx(LogOut, { className: "h-4 w-4" }),
            " Sign out"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("main", { className: "space-y-8 px-6 py-10 md:px-12", children: [
        /* @__PURE__ */ jsxs("section", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4", children: [
          /* @__PURE__ */ jsx(StatCard, { icon: Sparkles, label: "Predictions", value: String(rows.length) }),
          /* @__PURE__ */ jsx(StatCard, { icon: Moon, label: "Avg Sleep", value: `${avgHours}h` }),
          /* @__PURE__ */ jsx(StatCard, { icon: TrendingUp, label: "Avg Efficiency", value: `${avgEff}%` }),
          /* @__PURE__ */ jsx(StatCard, { icon: Activity, label: "Rested Nights", value: `${asleepPct}%` })
        ] }),
        /* @__PURE__ */ jsxs("section", { className: "grid gap-6 lg:grid-cols-3", children: [
          /* @__PURE__ */ jsxs("div", { className: "glass p-6 lg:col-span-1", children: [
            /* @__PURE__ */ jsx("h2", { className: "mb-4 font-display text-lg font-semibold", children: "New Prediction" }),
            [{
              k: "steps",
              l: "Steps",
              icon: Footprints,
              min: 0,
              max: 2e4
            }, {
              k: "active_minutes",
              l: "Active Minutes",
              icon: Activity,
              min: 0,
              max: 120
            }, {
              k: "heart_rate",
              l: "Heart Rate",
              icon: Heart,
              min: 40,
              max: 120
            }, {
              k: "time_in_bed",
              l: "Time in Bed (h)",
              icon: Moon,
              min: 4,
              max: 12
            }].map((f) => /* @__PURE__ */ jsxs("div", { className: "mb-4", children: [
              /* @__PURE__ */ jsxs("div", { className: "mb-1.5 flex justify-between text-xs", children: [
                /* @__PURE__ */ jsxs("label", { htmlFor: f.k, className: "inline-flex items-center gap-1.5 text-muted-foreground", children: [
                  /* @__PURE__ */ jsx(f.icon, { className: "h-3.5 w-3.5" }),
                  f.l
                ] }),
                /* @__PURE__ */ jsx("span", { className: "font-semibold neon-text", children: form[f.k] })
              ] }),
              /* @__PURE__ */ jsx("input", { id: f.k, type: "range", min: f.min, max: f.max, value: form[f.k], onChange: (e) => setForm({
                ...form,
                [f.k]: +e.target.value
              }), className: "w-full accent-[var(--neon)]" })
            ] }, f.k)),
            /* @__PURE__ */ jsxs("button", { onClick: () => predict.mutate(), disabled: predict.isPending, className: "neon-glow-btn neon-glow-btn-hover mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold disabled:opacity-60", children: [
              /* @__PURE__ */ jsx(Zap, { className: "h-4 w-4" }),
              predict.isPending ? "Predicting…" : "Run Prediction"
            ] }),
            predict.data && /* @__PURE__ */ jsxs(motion.div, { initial: {
              opacity: 0,
              y: 6
            }, animate: {
              opacity: 1,
              y: 0
            }, className: "mt-4 rounded-lg neon-border p-4 text-center", children: [
              /* @__PURE__ */ jsx("div", { className: `text-lg font-bold ${predict.data.quality === "GOOD SLEEP" ? "neon-text" : "text-[var(--pink-accent)]"}`, children: predict.data.quality }),
              /* @__PURE__ */ jsxs("div", { className: "mt-1 text-xs text-muted-foreground", children: [
                predict.data.predicted_hours,
                "h · ",
                predict.data.sleep_efficiency,
                "% efficiency"
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "mt-3 rounded-2xl bg-[#0B0F19]/70 p-3 text-left text-sm text-muted-foreground", children: [
                /* @__PURE__ */ jsx("div", { className: "font-semibold text-[var(--neon)]", children: "Next action" }),
                /* @__PURE__ */ jsx("div", { children: predict.data.sleep_efficiency > 80 ? "Keep the routine steady tonight." : "Try a gentler wind-down before bed." })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "glass p-6 lg:col-span-2", children: [
            /* @__PURE__ */ jsxs("div", { className: "mb-5 flex flex-wrap items-center justify-between gap-3", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h2", { className: "font-display text-lg font-semibold", children: "Sleep Trend" }),
                /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Recent predictions and notification status." })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 rounded-full border border-[oklch(0.85_0.17_200/0.2)] px-3 py-2 text-xs uppercase tracking-widest text-muted-foreground", children: [
                /* @__PURE__ */ jsx(Bell, { className: "h-4 w-4 text-[var(--neon)]" }),
                " Live notifications enabled"
              ] })
            ] }),
            chartData.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "flex h-72 flex-col items-center justify-center text-center text-sm text-muted-foreground", children: [
              /* @__PURE__ */ jsx(Moon, { className: "mb-3 h-10 w-10 text-[var(--neon)] opacity-60" }),
              "Run your first prediction to see trends."
            ] }) : /* @__PURE__ */ jsx("div", { className: "h-72", children: /* @__PURE__ */ jsx(ResponsiveContainer, { children: /* @__PURE__ */ jsxs(LineChart, { data: chartData, children: [
              /* @__PURE__ */ jsx(CartesianGrid, { stroke: "oklch(0.30 0.04 260 / 0.3)", vertical: false }),
              /* @__PURE__ */ jsx(XAxis, { dataKey: "x", stroke: "oklch(0.68 0.03 250)", tick: {
                fontSize: 12
              } }),
              /* @__PURE__ */ jsx(YAxis, { stroke: "oklch(0.68 0.03 250)", tick: {
                fontSize: 12
              } }),
              /* @__PURE__ */ jsx(Tooltip, { contentStyle: {
                background: "#0B0F19",
                border: "1px solid oklch(0.85 0.17 200 / 0.3)",
                borderRadius: 8
              } }),
              /* @__PURE__ */ jsx(Line, { type: "monotone", dataKey: "eff", stroke: "oklch(0.85 0.17 200)", strokeWidth: 2, dot: {
                r: 3
              }, name: "Efficiency %" }),
              /* @__PURE__ */ jsx(Line, { type: "monotone", dataKey: "hours", stroke: "oklch(0.70 0.22 295)", strokeWidth: 2, dot: {
                r: 3
              }, name: "Hours" })
            ] }) }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("section", { className: "glass p-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "mb-4 flex flex-wrap items-center justify-between gap-4", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h2", { className: "font-display text-lg font-semibold", children: "History" }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Recent predictions, status notes, and sleep-readiness insights." })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 rounded-full border border-[oklch(0.85_0.17_200/0.2)] px-3 py-2 text-xs uppercase tracking-widest text-muted-foreground", children: [
              /* @__PURE__ */ jsx(ShieldCheck, { className: "h-4 w-4 text-[var(--neon)]" }),
              " Secure data"
            ] })
          ] }),
          isLoading ? /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Loading…" }) : rows.length === 0 ? /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "No predictions yet. Run a prediction to log your first sleep insight." }) : /* @__PURE__ */ jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsx("thead", { className: "text-left text-xs uppercase tracking-wider text-muted-foreground", children: /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsx("th", { className: "pb-3 pr-4", children: "Date" }),
              /* @__PURE__ */ jsx("th", { className: "pb-3 pr-4", children: "Sleep" }),
              /* @__PURE__ */ jsx("th", { className: "pb-3 pr-4", children: "Quality" }),
              /* @__PURE__ */ jsx("th", { className: "pb-3 pr-4", children: "Efficiency" }),
              /* @__PURE__ */ jsx("th", { className: "pb-3 pr-4", children: "Focus" }),
              /* @__PURE__ */ jsx("th", { className: "pb-3 pr-4", children: "Next Step" }),
              /* @__PURE__ */ jsx("th", { className: "pb-3 pr-4", children: "Status" }),
              /* @__PURE__ */ jsx("th", {})
            ] }) }),
            /* @__PURE__ */ jsx("tbody", { children: rows.map((r) => /* @__PURE__ */ jsxs("tr", { className: "border-t border-[oklch(0.85_0.17_200/0.1)]", children: [
              /* @__PURE__ */ jsx("td", { className: "py-3 pr-4 text-muted-foreground", children: new Date(r.created_at).toLocaleDateString() }),
              /* @__PURE__ */ jsxs("td", { className: "py-3 pr-4 font-semibold", children: [
                r.predicted_hours,
                "h"
              ] }),
              /* @__PURE__ */ jsx("td", { className: "py-3 pr-4", children: /* @__PURE__ */ jsx("span", { className: `rounded-full px-2 py-0.5 text-xs ${r.quality === "GOOD SLEEP" ? "bg-[oklch(0.85_0.17_200/0.12)] neon-text" : "bg-[oklch(0.70_0.22_0/0.12)] text-[var(--pink-accent)]"}`, children: r.quality }) }),
              /* @__PURE__ */ jsxs("td", { className: "py-3 pr-4", children: [
                r.sleep_efficiency,
                "%"
              ] }),
              /* @__PURE__ */ jsx("td", { className: "py-3 pr-4", children: r.heart_rate <= 75 ? "Ready" : "Rest" }),
              /* @__PURE__ */ jsx("td", { className: "py-3 pr-4 text-xs text-muted-foreground", children: r.sleep_efficiency > 80 ? "Maintain tonight" : "Wind down earlier" }),
              /* @__PURE__ */ jsx("td", { className: "py-3 pr-4 text-xs uppercase tracking-widest text-muted-foreground", children: r.predicted_hours >= 7 ? "On track" : "Needs rest" }),
              /* @__PURE__ */ jsx("td", { className: "py-3 text-right", children: /* @__PURE__ */ jsx("button", { onClick: () => del.mutate(r.id), className: "text-muted-foreground hover:text-[var(--pink-accent)]", children: /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4" }) }) })
            ] }, r.id)) })
          ] }) })
        ] })
      ] })
    ] })
  ] });
}
function StatCard({
  icon: Icon,
  label,
  value
}) {
  return /* @__PURE__ */ jsxs("div", { className: "glass p-5", children: [
    /* @__PURE__ */ jsxs("div", { className: "mb-2 flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground", children: [
      /* @__PURE__ */ jsx(Icon, { className: "h-3.5 w-3.5 text-[var(--neon)]" }),
      " ",
      label
    ] }),
    /* @__PURE__ */ jsx("div", { className: "text-3xl font-bold neon-text", children: value })
  ] });
}
export {
  Dashboard as component
};
