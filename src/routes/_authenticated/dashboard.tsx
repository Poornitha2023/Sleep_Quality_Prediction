import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar, PieChart, Pie, Cell, Legend,
} from "recharts";
import { LogOut, Zap, Trash2, Moon, Activity, Heart, Footprints, Sparkles, TrendingUp, Bell, ShieldCheck, Clock } from "lucide-react";
import { Sidebar } from "@/frontend/Sidebar";
import { predictAndSave, listMyPredictions, deletePrediction, toggleLikePrediction } from "@/backend/predictions.mongo";
import { getAuthenticatedUser } from "@/backend/auth.functions";

export const Route = createFileRoute("/_authenticated/dashboard")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Dashboard — Sleep Quality AI" },
      { name: "description", content: "Researcher dashboard for running sleep quality predictions and tracking results over time." },
      { property: "og:title", content: "Dashboard — Sleep Quality AI" },
      { property: "og:description", content: "Run predictions, track trends, and review your sleep quality research data." },
      { property: "og:url", content: "https://slumber-predict.lovable.app/dashboard" },
    ],
    links: [
      { rel: "canonical", href: "https://slumber-predict.lovable.app/dashboard" },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const list = useServerFn(listMyPredictions);
  const predictFn = useServerFn(predictAndSave);
  const delFn = useServerFn(deletePrediction);
  const getUserFn = useServerFn(getAuthenticatedUser);
  
  const [userEmail, setUserEmail] = useState<string>("");
  
  useEffect(() => {
    if (typeof window !== 'undefined' && window.localStorage?.getItem?.('sleep_quality_ai_token')) {
      getUserFn().then(user => setUserEmail(user.email)).catch(() => {
        console.warn('getAuthenticatedUser failed');
      });
    }
  }, []);

  const { data: rows = [], isLoading } = useQuery({
    queryKey: ["predictions"],
    queryFn: () => list(),
  });

  const [form, setForm] = useState({ steps: 8500, active_minutes: 45, heart_rate: 68, time_in_bed: 8 });
  const [preview, setPreview] = useState<any | null>(null);
  const toggleLikeFn = useServerFn(toggleLikePrediction);

  const save = useMutation({
    mutationFn: () => predictFn({ data: form }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["predictions"] }),
  });

  const del = useMutation({
    mutationFn: (id: string) => delFn({ data: { id } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["predictions"] }),
  });

  const toggleLike = useMutation({
    mutationFn: (id: string) => {
      return toggleLikeFn({ data: { id } });
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["predictions"] }),
  });

  const signOut = async () => {
    await qc.cancelQueries();
    qc.clear();
    navigate({ to: "/login", replace: true });
  };

  const avgEff = rows.length
    ? +(rows.reduce((s, r) => s + Number(r.sleep_efficiency), 0) / rows.length).toFixed(1)
    : 0;
  const avgHours = rows.length
    ? +(rows.reduce((s, r) => s + Number(r.predicted_hours), 0) / rows.length).toFixed(2)
    : 0;
  const goodPct = rows.length
    ? Math.round((rows.filter((r) => r.quality === "GOOD SLEEP").length / rows.length) * 100)
    : 0;
  const asleepPct = rows.length
    ? Math.round((rows.filter((r) => r.predicted_hours >= 7).length / rows.length) * 100)
    : 0;

  const chartRows = preview
    ? [...rows, { ...preview, id: "preview", created_at: new Date().toISOString() }]
    : rows;

  const chartData = [...chartRows].reverse().slice(-14).map((r, i) => ({
    x: i + 1,
    eff: Number(r.sleep_efficiency),
    hours: Number(r.predicted_hours),
    isPreview: r.id === "preview",
  }));

  const hasTrendData = chartData.length > 0;

  const qualityCounts = chartRows.reduce<Record<string, number>>((acc, r) => {
    const q = r.quality || "UNKNOWN";
    acc[q] = (acc[q] || 0) + 1;
    return acc;
  }, {});

  const distributionData = Object.entries(qualityCounts).map(([quality, count]) => ({ quality, count }));
  const pieData = distributionData.map((d) => ({ name: d.quality, value: d.count }));
  const COLORS = ["#60a5fa", "#f973a1", "#fbbf24", "#34d399", "#c084fc"];

  return (
    <div className="min-h-screen">
      <Sidebar />
      <div className="md:pl-20">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[oklch(0.85_0.17_200/0.15)] px-6 py-5 md:px-12">
          <div>
            <div className="text-xs uppercase tracking-widest neon-text">Researcher Portal</div>
            <h1 className="font-display text-2xl font-bold">Sleep Quality Dashboard</h1>
              <p className="mt-1 text-xs text-muted-foreground">{userEmail}</p>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/" className="rounded-lg border border-[oklch(0.85_0.17_200/0.3)] px-4 py-2 text-sm hover:bg-[oklch(0.85_0.17_200/0.08)]">View Site</Link>
            <button onClick={signOut} className="inline-flex items-center gap-2 rounded-lg border border-[oklch(0.85_0.17_200/0.3)] px-4 py-2 text-sm hover:bg-[oklch(0.85_0.17_200/0.08)]">
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </div>
        </header>

        <main className="space-y-8 px-6 py-10 md:px-12">
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard icon={Sparkles} label="Predictions" value={String(rows.length)} />
            <StatCard icon={Moon} label="Avg Sleep" value={`${avgHours}h`} />
            <StatCard icon={TrendingUp} label="Avg Efficiency" value={`${avgEff}%`} />
            <StatCard icon={Activity} label="Rested Nights" value={`${asleepPct}%`} />
          </section>

          <section className="grid gap-6 lg:grid-cols-3">
            <div className="glass p-6 lg:col-span-1">
              <h2 className="mb-4 font-display text-lg font-semibold">New Prediction</h2>
              {[
                { k: "steps" as const, l: "Steps", icon: Footprints, min: 0, max: 20000 },
                { k: "active_minutes" as const, l: "Active Minutes", icon: Activity, min: 0, max: 120 },
                { k: "heart_rate" as const, l: "Heart Rate", icon: Heart, min: 40, max: 120 },
                { k: "time_in_bed" as const, l: "Time in Bed (h)", icon: Moon, min: 4, max: 12 },
              ].map((f) => (
                <div key={f.k} className="mb-4">
                  <div className="mb-1.5 flex justify-between text-xs">
                    <label htmlFor={f.k} className="inline-flex items-center gap-1.5 text-muted-foreground"><f.icon className="h-3.5 w-3.5" />{f.l}</label>
                    <span className="font-semibold neon-text">{form[f.k]}</span>
                  </div>
                  <input id={f.k} type="range" min={f.min} max={f.max} value={form[f.k]}
                    onChange={(e) => setForm({ ...form, [f.k]: +e.target.value })}
                    className="w-full accent-[var(--neon)]"
                  />
                </div>
              ))}
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    // compute preview client-side
                    const stepScore = Math.min(1, form.steps / 10000);
                    const activeScore = Math.min(1, form.active_minutes / 60);
                    const hrScore = Math.max(0, 1 - Math.abs(form.heart_rate - 65) / 30);
                    const composite = stepScore * 0.45 + activeScore * 0.35 + hrScore * 0.2;
                    const efficiency = +Math.min(95, 60 + composite * 35).toFixed(1);
                    const hours = +Math.min(9, form.time_in_bed * (efficiency / 100)).toFixed(2);
                    const quality = efficiency > 80 ? "GOOD SLEEP" : "POOR SLEEP";
                    setPreview({ predicted_hours: hours, sleep_efficiency: efficiency, quality });
                  }}
                  className="neon-glow-btn neon-glow-btn-hover mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold"
                >
                  <Zap className="h-4 w-4" />
                  Run Prediction
                </button>

                <button
                  onClick={async () => {
                    // ensure user is authenticated
                    if (typeof window === 'undefined' || !window.localStorage?.getItem?.('sleep_quality_ai_token')) {
                      navigate({ to: '/login' });
                      return;
                    }
                    try {
                      await save.mutateAsync();
                      setPreview(null);
                    } catch (err) {
                      // if save failed, navigate to login
                      navigate({ to: '/login' });
                    }
                  }}
                  disabled={save.isLoading}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--neon)] px-4 py-3 text-sm font-semibold text-black disabled:opacity-60"
                >
                  Save to Dashboard
                </button>
              </div>
              {preview && (
                <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                  className="mt-4 rounded-lg neon-border p-4 text-center">
                  <div className={`text-lg font-bold ${preview.quality === "GOOD SLEEP" ? "neon-text" : "text-[var(--pink-accent)]"}`}>
                    {preview.quality}
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    {preview.predicted_hours}h · {preview.sleep_efficiency}% efficiency
                  </div>
                  <div className="mt-3 rounded-2xl bg-[#0B0F19]/70 p-3 text-left text-sm text-muted-foreground">
                    <div className="font-semibold text-[var(--neon)]">Next action</div>
                    <div>{preview.sleep_efficiency > 80 ? "Keep the routine steady tonight." : "Try a gentler wind-down before bed."}</div>
                  </div>
                </motion.div>
              )}
            </div>

            <div className="glass p-6 lg:col-span-2">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-semibold">Sleep Trend</h2>
                  <p className="text-sm text-muted-foreground">Recent predictions and notification status.</p>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[oklch(0.85_0.17_200/0.2)] px-3 py-2 text-xs uppercase tracking-widest text-muted-foreground">
                  <Bell className="h-4 w-4 text-[var(--neon)]" /> Live notifications enabled
                </div>
              </div>
              {!hasTrendData ? (
                <div className="flex h-72 flex-col items-center justify-center text-center text-sm text-muted-foreground">
                  <Moon className="mb-3 h-10 w-10 text-[var(--neon)] opacity-60" />
                  Run your first prediction to see trends.
                </div>
              ) : (
                <div className="h-72">
                  <ResponsiveContainer>
                    <LineChart data={chartData}>
                      <CartesianGrid stroke="oklch(0.30 0.04 260 / 0.3)" vertical={false} />
                      <XAxis dataKey="x" stroke="oklch(0.68 0.03 250)" tick={{ fontSize: 12 }} />
                      <YAxis stroke="oklch(0.68 0.03 250)" tick={{ fontSize: 12 }} />
                      <Tooltip contentStyle={{ background: "#0B0F19", border: "1px solid oklch(0.85 0.17 200 / 0.3)", borderRadius: 8 }} />
                      <Line type="monotone" dataKey="eff" stroke="oklch(0.85 0.17 200)" strokeWidth={2} dot={{ r: 3 }} name="Efficiency %" />
                      <Line type="monotone" dataKey="hours" stroke="oklch(0.70 0.22 295)" strokeWidth={2} dot={{ r: 3 }} name="Hours" />
                      <Line type="monotone" dataKey="isPreview" stroke="transparent" activeDot={{ r: 6, fill: "#34d399" }} />
                    </LineChart>
                  </ResponsiveContainer>

                  {/* Additional professional charts: quality distribution */}
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 mt-4">
                    <div className="h-48">
                      <ResponsiveContainer>
                        <BarChart data={distributionData}>
                          <XAxis dataKey="quality" tick={{ fontSize: 12 }} />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="count" fill="#60a5fa" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="h-48">
                      <ResponsiveContainer>
                        <PieChart>
                          <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={30} outerRadius={60} paddingAngle={4}>
                            {pieData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>

          <section className="grid gap-4 sm:grid-cols-2">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass p-6">
              <div className="mb-4 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[var(--neon)]" />
                <h3 className="font-display font-semibold">AI Insights</h3>
              </div>
              {rows.length === 0 ? (
                <p className="text-sm text-muted-foreground">Run predictions to get personalized insights about your sleep patterns.</p>
              ) : (
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-xs text-muted-foreground">Your Best Night</p>
                    <p className="mt-1 font-semibold text-[var(--neon)]">
                      {rows.reduce((best, r) => Number(r.sleep_efficiency) > Number(best.sleep_efficiency) ? r : best).sleep_efficiency}% Efficiency
                    </p>
                  </div>
                  <div className="border-t border-[oklch(0.85_0.17_200/0.1)] pt-3">
                    <p className="text-xs text-muted-foreground">Sleep Quality Distribution</p>
                    <p className="mt-1 font-semibold">
                      <span className="neon-text">{goodPct}%</span> Good Nights
                    </p>
                  </div>
                  <div className="border-t border-[oklch(0.85_0.17_200/0.1)] pt-3">
                    <p className="text-xs text-muted-foreground">Recommendation</p>
                    <p className="mt-1 text-sm">
                      {avgEff > 85 ? "Your sleep efficiency is excellent! Keep your current routine." : avgEff > 70 ? "Good progress. Try consistent bedtime for better results." : "Focus on sleep hygiene. Set a regular sleep schedule."}
                    </p>
                  </div>
                </div>
              )}
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass p-6">
              <div className="mb-4 flex items-center gap-2">
                <Clock className="h-5 w-5 text-[var(--pink-accent)]" />
                <h3 className="font-display font-semibold">Sleep Tips</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="rounded-lg bg-[oklch(0.85_0.17_200/0.08)] p-3">
                  <p className="font-semibold text-[var(--neon)]">Consistent Sleep Schedule</p>
                  <p className="text-xs text-muted-foreground">Go to bed at the same time every night for better sleep quality.</p>
                </div>
                <div className="rounded-lg bg-[oklch(0.70_0.22_295/0.08)] p-3">
                  <p className="font-semibold text-[var(--pink-accent)]">No Screens Before Bed</p>
                  <p className="text-xs text-muted-foreground">Avoid blue light 30 minutes before sleep to improve sleep onset.</p>
                </div>
                <div className="rounded-lg bg-[oklch(0.85_0.17_200/0.08)] p-3">
                  <p className="font-semibold text-[var(--neon)]">Cool Room Temperature</p>
                  <p className="text-xs text-muted-foreground">Keep your bedroom at 65-68°F (18-20°C) for optimal sleep.</p>
                </div>
              </div>
            </motion.div>
          </section>

          <section className="glass p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-semibold">History</h2>
                <p className="text-sm text-muted-foreground">Recent predictions, status notes, and sleep-readiness insights.</p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[oklch(0.85_0.17_200/0.2)] px-3 py-2 text-xs uppercase tracking-widest text-muted-foreground">
                <ShieldCheck className="h-4 w-4 text-[var(--neon)]" /> Secure data
              </div>
            </div>
            {isLoading ? (
              <p className="text-sm text-muted-foreground">Loading…</p>
            ) : rows.length === 0 ? (
              <p className="text-sm text-muted-foreground">No predictions yet. Run a prediction to log your first sleep insight.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="text-left text-xs uppercase tracking-wider text-muted-foreground">
                    <tr>
                      <th className="pb-3 pr-4">Date</th>
                      <th className="pb-3 pr-4">Sleep</th>
                      <th className="pb-3 pr-4">Quality</th>
                      <th className="pb-3 pr-4">Efficiency</th>
                      <th className="pb-3 pr-4">Focus</th>
                      <th className="pb-3 pr-4">Next Step</th>
                      <th className="pb-3 pr-4">Status</th>
                      <th className="pb-3 pr-4">Likes</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r.id} className="border-t border-[oklch(0.85_0.17_200/0.1)]">
                        <td className="py-3 pr-4 text-muted-foreground">{new Date(r.created_at).toLocaleDateString()}</td>
                        <td className="py-3 pr-4 font-semibold">{r.predicted_hours}h</td>
                        <td className="py-3 pr-4">
                          <span className={`rounded-full px-2 py-0.5 text-xs ${r.quality === "GOOD SLEEP" ? "bg-[oklch(0.85_0.17_200/0.12)] neon-text" : "bg-[oklch(0.70_0.22_0/0.12)] text-[var(--pink-accent)]"}`}>
                            {r.quality}
                          </span>
                        </td>
                        <td className="py-3 pr-4">{r.sleep_efficiency}%</td>
                        <td className="py-3 pr-4">{r.heart_rate <= 75 ? "Ready" : "Rest"}</td>
                        <td className="py-3 pr-4 text-xs text-muted-foreground">{r.sleep_efficiency > 80 ? "Maintain tonight" : "Wind down earlier"}</td>
                        <td className="py-3 pr-4 text-xs uppercase tracking-widest text-muted-foreground">
                          {r.predicted_hours >= 7 ? "On track" : "Needs rest"}
                        </td>
                        <td className="py-3 text-right">                          <button onClick={() => toggleLike.mutate(r.id)} className={`inline-flex items-center gap-2 rounded px-2 py-1 text-sm ${r.liked ? "bg-[oklch(0.85_0.17_200/0.12)] neon-text" : "text-muted-foreground hover:text-[var(--neon)]"}`}>
                            <Heart className="h-4 w-4" />
                            <span className="text-xs">{r.likes || 0}</span>
                          </button>
                        </td>
                        <td className="py-3 text-right">                          <button onClick={() => del.mutate(r.id)} className="text-muted-foreground hover:text-[var(--pink-accent)]">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="glass p-5">
      <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
        <Icon className="h-3.5 w-3.5 text-[var(--neon)]" /> {label}
      </div>
      <div className="text-3xl font-bold neon-text">{value}</div>
    </div>
  );
}
