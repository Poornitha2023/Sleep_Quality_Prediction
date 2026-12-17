import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  AreaChart, Area, ResponsiveContainer, Tooltip, CartesianGrid,
} from "recharts";
import {
  ArrowRight, LayoutDashboard, Footprints, Heart, Activity, Moon,
  Brain, BarChart3, Github, Linkedin, Mail, FileText,
  Zap, Target, CheckCircle2, TrendingUp, Sparkles,
} from "lucide-react";
import { Sidebar } from "@/frontend/Sidebar";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sleep Quality Prediction — AI Healthcare Research" },
      { name: "description", content: "Predict sleep quality from wearable-device activity using Ensemble Learning and Temporal Fusion Transformer." },
      { property: "og:title", content: "Sleep Quality Prediction — AI Healthcare Research" },
      { property: "og:description", content: "Predict sleep quality from wearable-device activity using Ensemble Learning and Temporal Fusion Transformer." },
      { property: "og:url", content: "https://slumber-predict.lovable.app/" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://slumber-predict.lovable.app/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "https://slumber-predict.lovable.app/" },
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "Sleep Quality Prediction",
        description: "AI-powered sleep quality prediction from wearable data using Ensemble Learning and Temporal Fusion Transformer.",
        url: "https://slumber-predict.lovable.app/",
      }),
    }],
  }),
  component: Home,
});

const stepsData = Array.from({ length: 20 }, (_, i) => ({ x: i, v: 6500 + Math.sin(i / 2) * 1800 + Math.random() * 400 }));
const hrData = Array.from({ length: 20 }, (_, i) => ({ x: i, v: 66 + Math.sin(i / 3) * 4 + Math.random() * 2 }));
const activeData = Array.from({ length: 20 }, (_, i) => ({ x: i, v: 35 + Math.sin(i / 2.5) * 12 + Math.random() * 4 }));
const sleepEffData = Array.from({ length: 20 }, (_, i) => ({ x: i, v: 88 + Math.sin(i / 4) * 1.5 + Math.random() * 0.6 }));

function Home() {
  return (
    <div className="min-h-screen">
      <Sidebar />
      <main className="md:pl-20">
        <Hero />
        <AboutSection />
        <TechStack />
        <FeaturesSection />
        <UpdatesSection />
        <PredictionDemo />
        <ContactSection />
      </main>
    </div>
  );
}

function MiniMetric({ icon: Icon, label, value, unit, data, color }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      whileHover={{ y: -4 }}
      className="glass p-4 transition-all hover:shadow-[0_0_30px_var(--neon-glow)]"
    >
      <div className="mb-1 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Icon className="h-4 w-4" style={{ color }} /> {label}
        </div>
        <span className="text-[10px] uppercase tracking-wider text-muted-foreground">live</span>
      </div>
      <div className="mb-2 flex items-baseline gap-1">
        <span className="text-3xl font-bold" style={{ color }}>{value}</span>
        <span className="text-xs text-muted-foreground">{unit}</span>
      </div>
      <div className="h-12">
        <ResponsiveContainer>
          <AreaChart data={data}>
            <defs>
              <linearGradient id={`g-${label}`} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.6} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area dataKey="v" stroke={color} strokeWidth={2} fill={`url(#g-${label})`} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center px-6 py-20 md:px-12 lg:px-16">
      <div className="grid w-full gap-12 lg:grid-cols-2 lg:items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[oklch(0.85_0.17_200/0.3)] bg-[oklch(0.85_0.17_200/0.05)] px-4 py-1.5 text-xs uppercase tracking-widest neon-text">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--neon)] shadow-[0_0_8px_var(--neon)]" />
            Sleep Quality Prediction
          </div>
          <h1 className="font-display text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">
            SLEEP{" "}
            <span style={{ background: "linear-gradient(90deg, var(--neon), var(--violet-accent))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              QUALITY
            </span>
            <br />PREDICTION
          </h1>
          <p className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg">
            Predict your next night’s sleep quality with an elegant dashboard designed for activity tracking, nightly guidance, and easy habit improvement.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/dashboard" className="neon-glow-btn neon-glow-btn-hover inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold">
              <LayoutDashboard className="h-4 w-4" /> Open Dashboard
            </Link>
            <a href="#predict" className="inline-flex items-center gap-2 rounded-lg border border-[oklch(0.85_0.17_200/0.3)] px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-[oklch(0.85_0.17_200/0.08)]">
              Try Prediction <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-10 grid max-w-md grid-cols-2 gap-3">
            {[{ v: "Personalized", l: "Insights" }, { v: "Live", l: "Notifications" }, { v: "Actionable", l: "Advice" }, { v: "Instant", l: "Feedback" }].map((s) => (
              <div key={s.l} className="glass px-4 py-4 text-center">
                <div className="text-xl font-bold neon-text">{s.v}</div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          <MiniMetric icon={Footprints} label="Steps" value="8,432" unit="/day" data={stepsData} color="oklch(0.85 0.17 200)" />
          <MiniMetric icon={Heart} label="Heart Rate" value="68" unit="bpm" data={hrData} color="oklch(0.70 0.22 0)" />
          <MiniMetric icon={Activity} label="Active Minutes" value="42" unit="min" data={activeData} color="oklch(0.70 0.22 295)" />
          <MiniMetric icon={Moon} label="Sleep Efficiency" value="89.4" unit="%" data={sleepEffData} color="oklch(0.85 0.17 200)" />
        </motion.div>
      </div>
    </section>
  );
}

function AboutSection() {
  const cards = [
    { icon: Target, title: "Stay on Track", text: "Turn daily activity into clear sleep guidance without extra setup." },
    { icon: Sparkles, title: "Sleep Confidence", text: "See whether tonight’s rest is trending toward good recovery." },
    { icon: CheckCircle2, title: "Build Habits", text: "Receive practical tips that make your bedtime routine easier." },
  ];
  return (
    <section className="px-6 py-24 md:px-12 lg:px-16">
      <SectionHeader eyebrow="Why it matters" title="Sleep that Feels Predictable" />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {cards.map((c, i) => (
          <motion.div key={c.title}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: i * 0.1 }} whileHover={{ y: -6 }}
            className="glass p-6 transition-shadow hover:shadow-[0_0_40px_var(--neon-glow)]"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg neon-border">
              <c.icon className="h-5 w-5 text-[var(--neon)]" />
            </div>
            <h3 className="mb-2 text-lg font-semibold">{c.title}</h3>
            <p className="text-sm text-muted-foreground">{c.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function TechStack() {
  const groups = [
    { title: "Daily insights", items: ["Steps", "Heart rate", "Sleep score"] },
    { title: "Personalized advice", items: ["Bedtime cues", "Recovery steps", "Sleep reminders"] },
    { title: "Modern design", items: ["Responsive layout", "Vibrant charts", "Polished cards"] },
    { title: "Built for users", items: ["Secure auth", "History tracking", "Fast prediction"] },
  ];
  return (
    <section className="px-6 py-24 md:px-12 lg:px-16">
      <SectionHeader eyebrow="What you get" title="A Better Sleep Routine" />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((g, i) => (
          <motion.div key={g.title}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: i * 0.08 }} whileHover={{ y: -4 }}
            className="glass p-5"
          >
            <div className="mb-3 text-xs uppercase tracking-widest neon-text">{g.title}</div>
            <ul className="space-y-2">
              {g.items.map((it) => (
                <li key={it} className="flex items-center gap-2 text-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--neon)] shadow-[0_0_6px_var(--neon)]" />
                  {it}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function FeaturesSection() {
  const cards = [
    { icon: Target, title: "Daily sleep score", text: "Know if tonight’s rest is likely to be good or needs better preparation." },
    { icon: Sparkles, title: "Actionable reminders", text: "Get gentle guidance like bedtime cues and screen-time alerts." },
    { icon: Heart, title: "Routine progress", text: "Track trends over time and see what works for your body." },
    { icon: Moon, title: "Clear insights", text: "A beautiful interface that makes sleep data easy to understand." },
  ];

  return (
    <section id="tft" className="px-6 py-24 md:px-12 lg:px-16">
      <SectionHeader eyebrow="Features" title="Everything You Need for Better Sleep" />
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {cards.map((card, i) => (
          <motion.div key={card.title}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: i * 0.1 }} className="glass p-6"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg neon-border">
              <card.icon className="h-5 w-5 text-[var(--neon)]" />
            </div>
            <h3 className="mb-2 text-lg font-semibold">{card.title}</h3>
            <p className="text-sm text-muted-foreground">{card.text}</p>
          </motion.div>
        ))}
        <div className="glass p-6">
          <div className="mb-4 text-xs uppercase tracking-widest text-muted-foreground">Daily snapshots</div>
          <div className="space-y-4">
            <div className="rounded-2xl bg-[#0B0F19]/80 p-4">
              <div className="text-sm text-muted-foreground">Tonight's recommendation</div>
              <div className="mt-2 text-xl font-semibold neon-text">Wind down 30 minutes earlier</div>
            </div>
            <div className="rounded-2xl bg-[#0B0F19]/80 p-4">
              <div className="text-sm text-muted-foreground">Sleep window</div>
              <div className="mt-2 text-xl font-semibold">10:45 PM – 6:30 AM</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function UpdatesSection() {
  const updates = [
    { title: "Reminder", description: "Log today’s activity to keep your sleep history accurate.", type: "info" },
    { title: "Tip", description: "Try an evening wind-down routine for steadier sleep efficiency.", type: "success" },
    { title: "Note", description: "Your dashboard now includes personalized recommendations.", type: "neutral" },
  ];

  return (
    <section id="results" className="px-6 py-24 md:px-12 lg:px-16">
      <SectionHeader eyebrow="Updates" title="Live Notifications & Advice" icon={BarChart3} />
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {updates.map((update, i) => (
          <motion.div key={update.title}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass p-6"
          >
            <div className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">{update.title}</div>
            <div className="text-sm text-muted-foreground">{update.description}</div>
          </motion.div>
        ))}
      </div>
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <div className="glass p-6">
          <div className="mb-4 text-xs uppercase tracking-widest text-muted-foreground">Why this helps</div>
          <p className="text-sm text-muted-foreground">Actionable notifications keep you connected with your sleep health and make the experience feel responsive and personal.</p>
        </div>
        <div className="glass p-6">
          <div className="mb-4 text-xs uppercase tracking-widest text-muted-foreground">Pro tip</div>
          <p className="text-sm text-muted-foreground">Use the dashboard every day to build consistency and turn predictions into better sleep habits.</p>
        </div>
      </div>
    </section>
  );
}

function PredictionDemo() {
  const [form, setForm] = useState({ steps: 8500, active: 45, hr: 68, bed: 8 });
  const [result, setResult] = useState<{ hours: number; eff: number; quality: string } | null>(null);

  const predict = () => {
    const score = (form.steps / 10000) * 0.45 + (form.active / 60) * 0.35 + (1 - Math.abs(form.hr - 65) / 30) * 0.2;
    const eff = Math.min(95, 60 + score * 35);
    const hours = Math.min(9, form.bed * (eff / 100));
    setResult({ hours: +hours.toFixed(2), eff: +eff.toFixed(1), quality: eff > 80 ? "GOOD SLEEP" : "POOR SLEEP" });
  };

  return (
    <section id="predict" className="px-6 py-24 md:px-12 lg:px-16">
      <SectionHeader eyebrow="Demo" title="Try a Live Prediction" icon={Zap} />
      <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-muted-foreground">
        Quick preview — for saved history and trends, <Link to="/dashboard" className="neon-text underline">open the Dashboard</Link>.
      </p>
      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <div className="glass p-6">
          {[
            { k: "steps", l: "Steps", min: 0, max: 20000 },
            { k: "active", l: "Active Minutes", min: 0, max: 120 },
            { k: "hr", l: "Heart Rate (bpm)", min: 40, max: 120 },
            { k: "bed", l: "Time in Bed (hrs)", min: 4, max: 12 },
          ].map((f) => (
            <div key={f.k} className="mb-5">
              <div className="mb-1.5 flex justify-between text-sm">
                <label htmlFor={`demo-${f.k}`} className="text-muted-foreground">{f.l}</label>
                <span className="font-semibold neon-text">{(form as any)[f.k]}</span>
              </div>
              <input id={`demo-${f.k}`} type="range" min={f.min} max={f.max} value={(form as any)[f.k]}
                onChange={(e) => setForm({ ...form, [f.k]: +e.target.value })}
                className="w-full accent-[var(--neon)]"
              />
            </div>
          ))}
          <button onClick={predict} className="neon-glow-btn neon-glow-btn-hover mt-2 w-full rounded-lg py-3 text-sm font-semibold">
            Predict Sleep Quality
          </button>
        </div>
        <div className="glass neon-border p-8 flex flex-col justify-center">
          {result ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
              <div className="text-center">
                <div className={`text-3xl font-bold ${result.quality === "GOOD SLEEP" ? "neon-text" : "text-[var(--pink-accent)]"}`}>
                  {result.quality}
                </div>
                <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">Prediction</div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold">{result.hours}h</div>
                  <div className="text-xs uppercase text-muted-foreground">Predicted Sleep</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">{result.eff}%</div>
                  <div className="text-xs uppercase text-muted-foreground">Efficiency</div>
                </div>
              </div>
              <div>
                <div className="mb-2 flex justify-between text-xs"><span className="text-muted-foreground">Confidence</span><span className="neon-text font-semibold">{result.eff}%</span></div>
                <div className="h-3 overflow-hidden rounded-full bg-[oklch(0.25_0.04_265)]">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${result.eff}%` }}
                    className="h-full rounded-full"
                    style={{ background: "linear-gradient(90deg, var(--neon), var(--violet-accent))", boxShadow: "0 0 12px var(--neon)" }}
                  />
                </div>
              </div>
              <Link to="/dashboard" className="neon-glow-btn neon-glow-btn-hover block rounded-lg py-2.5 text-center text-sm font-semibold">
                Open Dashboard
              </Link>
            </motion.div>
          ) : (
            <div className="text-center text-muted-foreground">
              <Brain className="mx-auto mb-4 h-12 w-12 text-[var(--neon)] opacity-60" />
              <p>Adjust inputs and run prediction to see AI output.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const links = [
    { icon: Github, label: "GitHub", href: "https://github.com/Poornitha2023" },
    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/poornitha-yanamala/" },
    { icon: Mail, label: "Email", href: "mailto:yanamalapoornitha2023@gmail.com" },
    { icon: FileText, label: "Documentation", href: "#" },
  ];
  return (
    <footer id="contact" className="border-t border-[oklch(0.85_0.17_200/0.15)] px-6 py-16 md:px-12 lg:px-16">
      <SectionHeader eyebrow="Contact" title="Get in Touch" />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {links.map((l) => (
          <a key={l.label} href={l.href}
            className="glass group flex items-center gap-3 p-5 transition-all hover:shadow-[0_0_30px_var(--neon-glow)]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg neon-border text-[var(--neon)]">
              <l.icon className="h-5 w-5" />
            </div>
            <div>
              <div className="font-semibold">{l.label}</div>
              <div className="text-xs text-muted-foreground">Connect →</div>
            </div>
          </a>
        ))}
      </div>
      <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[oklch(0.85_0.17_200/0.1)] pt-6 text-xs text-muted-foreground sm:flex-row">
        <div>© {new Date().getFullYear()} Sleep Quality AI — Research Project</div>
        <Link to="/login" className="hover:text-[var(--neon)]">Researcher Login</Link>
      </div>
    </footer>
  );
}

function SectionHeader({ eyebrow, title, icon: Icon }: { eyebrow: string; title: string; icon?: any }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center">
      <div className="inline-flex items-center gap-2 rounded-full border border-[oklch(0.85_0.17_200/0.3)] bg-[oklch(0.85_0.17_200/0.05)] px-4 py-1.5 text-xs uppercase tracking-widest neon-text">
        {Icon && <Icon className="h-3.5 w-3.5" />} {eyebrow}
      </div>
      <h2 className="mt-4 font-display text-4xl font-bold sm:text-5xl">{title}</h2>
    </motion.div>
  );
}

