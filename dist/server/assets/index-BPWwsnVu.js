import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { ResponsiveContainer, AreaChart, Area } from "recharts";
import { LayoutDashboard, ArrowRight, Footprints, Heart, Activity, Moon, Target, Sparkles, CheckCircle2, BarChart3, Zap, Brain, Github, Linkedin, Mail, FileText } from "lucide-react";
import { S as Sidebar } from "./Sidebar-My5wNGCf.js";
const stepsData = Array.from({
  length: 20
}, (_, i) => ({
  x: i,
  v: 6500 + Math.sin(i / 2) * 1800 + Math.random() * 400
}));
const hrData = Array.from({
  length: 20
}, (_, i) => ({
  x: i,
  v: 66 + Math.sin(i / 3) * 4 + Math.random() * 2
}));
const activeData = Array.from({
  length: 20
}, (_, i) => ({
  x: i,
  v: 35 + Math.sin(i / 2.5) * 12 + Math.random() * 4
}));
const sleepEffData = Array.from({
  length: 20
}, (_, i) => ({
  x: i,
  v: 88 + Math.sin(i / 4) * 1.5 + Math.random() * 0.6
}));
function Home() {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen", children: [
    /* @__PURE__ */ jsx(Sidebar, {}),
    /* @__PURE__ */ jsxs("main", { className: "md:pl-20", children: [
      /* @__PURE__ */ jsx(Hero, {}),
      /* @__PURE__ */ jsx(AboutSection, {}),
      /* @__PURE__ */ jsx(TechStack, {}),
      /* @__PURE__ */ jsx(FeaturesSection, {}),
      /* @__PURE__ */ jsx(UpdatesSection, {}),
      /* @__PURE__ */ jsx(PredictionDemo, {}),
      /* @__PURE__ */ jsx(ContactSection, {})
    ] })
  ] });
}
function MiniMetric({
  icon: Icon,
  label,
  value,
  unit,
  data,
  color
}) {
  return /* @__PURE__ */ jsxs(motion.div, { initial: {
    opacity: 0,
    y: 20
  }, whileInView: {
    opacity: 1,
    y: 0
  }, viewport: {
    once: true
  }, whileHover: {
    y: -4
  }, className: "glass p-4 transition-all hover:shadow-[0_0_30px_var(--neon-glow)]", children: [
    /* @__PURE__ */ jsxs("div", { className: "mb-1 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [
        /* @__PURE__ */ jsx(Icon, { className: "h-4 w-4", style: {
          color
        } }),
        " ",
        label
      ] }),
      /* @__PURE__ */ jsx("span", { className: "text-[10px] uppercase tracking-wider text-muted-foreground", children: "live" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "mb-2 flex items-baseline gap-1", children: [
      /* @__PURE__ */ jsx("span", { className: "text-3xl font-bold", style: {
        color
      }, children: value }),
      /* @__PURE__ */ jsx("span", { className: "text-xs text-muted-foreground", children: unit })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "h-12", children: /* @__PURE__ */ jsx(ResponsiveContainer, { children: /* @__PURE__ */ jsxs(AreaChart, { data, children: [
      /* @__PURE__ */ jsx("defs", { children: /* @__PURE__ */ jsxs("linearGradient", { id: `g-${label}`, x1: "0", x2: "0", y1: "0", y2: "1", children: [
        /* @__PURE__ */ jsx("stop", { offset: "0%", stopColor: color, stopOpacity: 0.6 }),
        /* @__PURE__ */ jsx("stop", { offset: "100%", stopColor: color, stopOpacity: 0 })
      ] }) }),
      /* @__PURE__ */ jsx(Area, { dataKey: "v", stroke: color, strokeWidth: 2, fill: `url(#g-${label})` })
    ] }) }) })
  ] });
}
function Hero() {
  return /* @__PURE__ */ jsx("section", { id: "home", className: "relative flex min-h-screen items-center px-6 py-20 md:px-12 lg:px-16", children: /* @__PURE__ */ jsxs("div", { className: "grid w-full gap-12 lg:grid-cols-2 lg:items-center", children: [
    /* @__PURE__ */ jsxs(motion.div, { initial: {
      opacity: 0,
      x: -30
    }, animate: {
      opacity: 1,
      x: 0
    }, transition: {
      duration: 0.6
    }, children: [
      /* @__PURE__ */ jsxs("div", { className: "mb-6 inline-flex items-center gap-2 rounded-full border border-[oklch(0.85_0.17_200/0.3)] bg-[oklch(0.85_0.17_200/0.05)] px-4 py-1.5 text-xs uppercase tracking-widest neon-text", children: [
        /* @__PURE__ */ jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-[var(--neon)] shadow-[0_0_8px_var(--neon)]" }),
        "Sleep Quality Prediction"
      ] }),
      /* @__PURE__ */ jsxs("h1", { className: "font-display text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl", children: [
        "SLEEP",
        " ",
        /* @__PURE__ */ jsx("span", { style: {
          background: "linear-gradient(90deg, var(--neon), var(--violet-accent))",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }, children: "QUALITY" }),
        /* @__PURE__ */ jsx("br", {}),
        "PREDICTION"
      ] }),
      /* @__PURE__ */ jsx("p", { className: "mt-6 max-w-xl text-base text-muted-foreground sm:text-lg", children: "Predict your next night’s sleep quality with an elegant dashboard designed for activity tracking, nightly guidance, and easy habit improvement." }),
      /* @__PURE__ */ jsxs("div", { className: "mt-8 flex flex-wrap gap-4", children: [
        /* @__PURE__ */ jsxs(Link, { to: "/dashboard", className: "neon-glow-btn neon-glow-btn-hover inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold", children: [
          /* @__PURE__ */ jsx(LayoutDashboard, { className: "h-4 w-4" }),
          " Open Dashboard"
        ] }),
        /* @__PURE__ */ jsxs("a", { href: "#predict", className: "inline-flex items-center gap-2 rounded-lg border border-[oklch(0.85_0.17_200/0.3)] px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-[oklch(0.85_0.17_200/0.08)]", children: [
          "Try Prediction ",
          /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-10 grid max-w-md grid-cols-2 gap-3", children: [{
        v: "Personalized",
        l: "Insights"
      }, {
        v: "Live",
        l: "Notifications"
      }, {
        v: "Actionable",
        l: "Advice"
      }, {
        v: "Instant",
        l: "Feedback"
      }].map((s) => /* @__PURE__ */ jsxs("div", { className: "glass px-4 py-4 text-center", children: [
        /* @__PURE__ */ jsx("div", { className: "text-xl font-bold neon-text", children: s.v }),
        /* @__PURE__ */ jsx("div", { className: "text-[10px] uppercase tracking-wider text-muted-foreground", children: s.l })
      ] }, s.l)) })
    ] }),
    /* @__PURE__ */ jsxs(motion.div, { initial: {
      opacity: 0,
      x: 30
    }, animate: {
      opacity: 1,
      x: 0
    }, transition: {
      duration: 0.6,
      delay: 0.2
    }, className: "grid grid-cols-1 gap-4 sm:grid-cols-2", children: [
      /* @__PURE__ */ jsx(MiniMetric, { icon: Footprints, label: "Steps", value: "8,432", unit: "/day", data: stepsData, color: "oklch(0.85 0.17 200)" }),
      /* @__PURE__ */ jsx(MiniMetric, { icon: Heart, label: "Heart Rate", value: "68", unit: "bpm", data: hrData, color: "oklch(0.70 0.22 0)" }),
      /* @__PURE__ */ jsx(MiniMetric, { icon: Activity, label: "Active Minutes", value: "42", unit: "min", data: activeData, color: "oklch(0.70 0.22 295)" }),
      /* @__PURE__ */ jsx(MiniMetric, { icon: Moon, label: "Sleep Efficiency", value: "89.4", unit: "%", data: sleepEffData, color: "oklch(0.85 0.17 200)" })
    ] })
  ] }) });
}
function AboutSection() {
  const cards = [{
    icon: Target,
    title: "Stay on Track",
    text: "Turn daily activity into clear sleep guidance without extra setup."
  }, {
    icon: Sparkles,
    title: "Sleep Confidence",
    text: "See whether tonight’s rest is trending toward good recovery."
  }, {
    icon: CheckCircle2,
    title: "Build Habits",
    text: "Receive practical tips that make your bedtime routine easier."
  }];
  return /* @__PURE__ */ jsxs("section", { className: "px-6 py-24 md:px-12 lg:px-16", children: [
    /* @__PURE__ */ jsx(SectionHeader, { eyebrow: "Why it matters", title: "Sleep that Feels Predictable" }),
    /* @__PURE__ */ jsx("div", { className: "mt-12 grid gap-6 md:grid-cols-3", children: cards.map((c, i) => /* @__PURE__ */ jsxs(motion.div, { initial: {
      opacity: 0,
      y: 30
    }, whileInView: {
      opacity: 1,
      y: 0
    }, viewport: {
      once: true
    }, transition: {
      delay: i * 0.1
    }, whileHover: {
      y: -6
    }, className: "glass p-6 transition-shadow hover:shadow-[0_0_40px_var(--neon-glow)]", children: [
      /* @__PURE__ */ jsx("div", { className: "mb-4 flex h-11 w-11 items-center justify-center rounded-lg neon-border", children: /* @__PURE__ */ jsx(c.icon, { className: "h-5 w-5 text-[var(--neon)]" }) }),
      /* @__PURE__ */ jsx("h3", { className: "mb-2 text-lg font-semibold", children: c.title }),
      /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: c.text })
    ] }, c.title)) })
  ] });
}
function TechStack() {
  const groups = [{
    title: "Daily insights",
    items: ["Steps", "Heart rate", "Sleep score"]
  }, {
    title: "Personalized advice",
    items: ["Bedtime cues", "Recovery steps", "Sleep reminders"]
  }, {
    title: "Modern design",
    items: ["Responsive layout", "Vibrant charts", "Polished cards"]
  }, {
    title: "Built for users",
    items: ["Secure auth", "History tracking", "Fast prediction"]
  }];
  return /* @__PURE__ */ jsxs("section", { className: "px-6 py-24 md:px-12 lg:px-16", children: [
    /* @__PURE__ */ jsx(SectionHeader, { eyebrow: "What you get", title: "A Better Sleep Routine" }),
    /* @__PURE__ */ jsx("div", { className: "mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4", children: groups.map((g, i) => /* @__PURE__ */ jsxs(motion.div, { initial: {
      opacity: 0,
      y: 20
    }, whileInView: {
      opacity: 1,
      y: 0
    }, viewport: {
      once: true
    }, transition: {
      delay: i * 0.08
    }, whileHover: {
      y: -4
    }, className: "glass p-5", children: [
      /* @__PURE__ */ jsx("div", { className: "mb-3 text-xs uppercase tracking-widest neon-text", children: g.title }),
      /* @__PURE__ */ jsx("ul", { className: "space-y-2", children: g.items.map((it) => /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-2 text-sm", children: [
        /* @__PURE__ */ jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-[var(--neon)] shadow-[0_0_6px_var(--neon)]" }),
        it
      ] }, it)) })
    ] }, g.title)) })
  ] });
}
function FeaturesSection() {
  const cards = [{
    icon: Target,
    title: "Daily sleep score",
    text: "Know if tonight’s rest is likely to be good or needs better preparation."
  }, {
    icon: Sparkles,
    title: "Actionable reminders",
    text: "Get gentle guidance like bedtime cues and screen-time alerts."
  }, {
    icon: Heart,
    title: "Routine progress",
    text: "Track trends over time and see what works for your body."
  }, {
    icon: Moon,
    title: "Clear insights",
    text: "A beautiful interface that makes sleep data easy to understand."
  }];
  return /* @__PURE__ */ jsxs("section", { id: "tft", className: "px-6 py-24 md:px-12 lg:px-16", children: [
    /* @__PURE__ */ jsx(SectionHeader, { eyebrow: "Features", title: "Everything You Need for Better Sleep" }),
    /* @__PURE__ */ jsxs("div", { className: "mt-12 grid gap-6 lg:grid-cols-2", children: [
      cards.map((card, i) => /* @__PURE__ */ jsxs(motion.div, { initial: {
        opacity: 0,
        y: 20
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true
      }, transition: {
        delay: i * 0.1
      }, className: "glass p-6", children: [
        /* @__PURE__ */ jsx("div", { className: "mb-4 flex h-11 w-11 items-center justify-center rounded-lg neon-border", children: /* @__PURE__ */ jsx(card.icon, { className: "h-5 w-5 text-[var(--neon)]" }) }),
        /* @__PURE__ */ jsx("h3", { className: "mb-2 text-lg font-semibold", children: card.title }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: card.text })
      ] }, card.title)),
      /* @__PURE__ */ jsxs("div", { className: "glass p-6", children: [
        /* @__PURE__ */ jsx("div", { className: "mb-4 text-xs uppercase tracking-widest text-muted-foreground", children: "Daily snapshots" }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "rounded-2xl bg-[#0B0F19]/80 p-4", children: [
            /* @__PURE__ */ jsx("div", { className: "text-sm text-muted-foreground", children: "Tonight's recommendation" }),
            /* @__PURE__ */ jsx("div", { className: "mt-2 text-xl font-semibold neon-text", children: "Wind down 30 minutes earlier" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "rounded-2xl bg-[#0B0F19]/80 p-4", children: [
            /* @__PURE__ */ jsx("div", { className: "text-sm text-muted-foreground", children: "Sleep window" }),
            /* @__PURE__ */ jsx("div", { className: "mt-2 text-xl font-semibold", children: "10:45 PM – 6:30 AM" })
          ] })
        ] })
      ] })
    ] })
  ] });
}
function UpdatesSection() {
  const updates = [{
    title: "Reminder",
    description: "Log today’s activity to keep your sleep history accurate.",
    type: "info"
  }, {
    title: "Tip",
    description: "Try an evening wind-down routine for steadier sleep efficiency.",
    type: "success"
  }, {
    title: "Note",
    description: "Your dashboard now includes personalized recommendations.",
    type: "neutral"
  }];
  return /* @__PURE__ */ jsxs("section", { id: "results", className: "px-6 py-24 md:px-12 lg:px-16", children: [
    /* @__PURE__ */ jsx(SectionHeader, { eyebrow: "Updates", title: "Live Notifications & Advice", icon: BarChart3 }),
    /* @__PURE__ */ jsx("div", { className: "mt-12 grid gap-6 lg:grid-cols-3", children: updates.map((update, i) => /* @__PURE__ */ jsxs(motion.div, { initial: {
      opacity: 0,
      y: 20
    }, whileInView: {
      opacity: 1,
      y: 0
    }, viewport: {
      once: true
    }, transition: {
      delay: i * 0.1
    }, className: "glass p-6", children: [
      /* @__PURE__ */ jsx("div", { className: "mb-3 text-xs uppercase tracking-widest text-muted-foreground", children: update.title }),
      /* @__PURE__ */ jsx("div", { className: "text-sm text-muted-foreground", children: update.description })
    ] }, update.title)) }),
    /* @__PURE__ */ jsxs("div", { className: "mt-8 grid gap-4 lg:grid-cols-2", children: [
      /* @__PURE__ */ jsxs("div", { className: "glass p-6", children: [
        /* @__PURE__ */ jsx("div", { className: "mb-4 text-xs uppercase tracking-widest text-muted-foreground", children: "Why this helps" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Actionable notifications keep you connected with your sleep health and make the experience feel responsive and personal." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "glass p-6", children: [
        /* @__PURE__ */ jsx("div", { className: "mb-4 text-xs uppercase tracking-widest text-muted-foreground", children: "Pro tip" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Use the dashboard every day to build consistency and turn predictions into better sleep habits." })
      ] })
    ] })
  ] });
}
function PredictionDemo() {
  const [form, setForm] = useState({
    steps: 8500,
    active: 45,
    hr: 68,
    bed: 8
  });
  const [result, setResult] = useState(null);
  const predict = () => {
    const score = form.steps / 1e4 * 0.45 + form.active / 60 * 0.35 + (1 - Math.abs(form.hr - 65) / 30) * 0.2;
    const eff = Math.min(95, 60 + score * 35);
    const hours = Math.min(9, form.bed * (eff / 100));
    setResult({
      hours: +hours.toFixed(2),
      eff: +eff.toFixed(1),
      quality: eff > 80 ? "GOOD SLEEP" : "POOR SLEEP"
    });
  };
  return /* @__PURE__ */ jsxs("section", { id: "predict", className: "px-6 py-24 md:px-12 lg:px-16", children: [
    /* @__PURE__ */ jsx(SectionHeader, { eyebrow: "Demo", title: "Try a Live Prediction", icon: Zap }),
    /* @__PURE__ */ jsxs("p", { className: "mx-auto mt-4 max-w-2xl text-center text-sm text-muted-foreground", children: [
      "Quick preview — for saved history and trends, ",
      /* @__PURE__ */ jsx(Link, { to: "/dashboard", className: "neon-text underline", children: "open the Dashboard" }),
      "."
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "mt-12 grid gap-8 lg:grid-cols-2", children: [
      /* @__PURE__ */ jsxs("div", { className: "glass p-6", children: [
        [{
          k: "steps",
          l: "Steps",
          min: 0,
          max: 2e4
        }, {
          k: "active",
          l: "Active Minutes",
          min: 0,
          max: 120
        }, {
          k: "hr",
          l: "Heart Rate (bpm)",
          min: 40,
          max: 120
        }, {
          k: "bed",
          l: "Time in Bed (hrs)",
          min: 4,
          max: 12
        }].map((f) => /* @__PURE__ */ jsxs("div", { className: "mb-5", children: [
          /* @__PURE__ */ jsxs("div", { className: "mb-1.5 flex justify-between text-sm", children: [
            /* @__PURE__ */ jsx("label", { htmlFor: `demo-${f.k}`, className: "text-muted-foreground", children: f.l }),
            /* @__PURE__ */ jsx("span", { className: "font-semibold neon-text", children: form[f.k] })
          ] }),
          /* @__PURE__ */ jsx("input", { id: `demo-${f.k}`, type: "range", min: f.min, max: f.max, value: form[f.k], onChange: (e) => setForm({
            ...form,
            [f.k]: +e.target.value
          }), className: "w-full accent-[var(--neon)]" })
        ] }, f.k)),
        /* @__PURE__ */ jsx("button", { onClick: predict, className: "neon-glow-btn neon-glow-btn-hover mt-2 w-full rounded-lg py-3 text-sm font-semibold", children: "Predict Sleep Quality" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "glass neon-border p-8 flex flex-col justify-center", children: result ? /* @__PURE__ */ jsxs(motion.div, { initial: {
        opacity: 0,
        scale: 0.9
      }, animate: {
        opacity: 1,
        scale: 1
      }, className: "space-y-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsx("div", { className: `text-3xl font-bold ${result.quality === "GOOD SLEEP" ? "neon-text" : "text-[var(--pink-accent)]"}`, children: result.quality }),
          /* @__PURE__ */ jsx("div", { className: "mt-1 text-xs uppercase tracking-widest text-muted-foreground", children: "Prediction" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxs("div", { className: "text-3xl font-bold", children: [
              result.hours,
              "h"
            ] }),
            /* @__PURE__ */ jsx("div", { className: "text-xs uppercase text-muted-foreground", children: "Predicted Sleep" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxs("div", { className: "text-3xl font-bold", children: [
              result.eff,
              "%"
            ] }),
            /* @__PURE__ */ jsx("div", { className: "text-xs uppercase text-muted-foreground", children: "Efficiency" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("div", { className: "mb-2 flex justify-between text-xs", children: [
            /* @__PURE__ */ jsx("span", { className: "text-muted-foreground", children: "Confidence" }),
            /* @__PURE__ */ jsxs("span", { className: "neon-text font-semibold", children: [
              result.eff,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "h-3 overflow-hidden rounded-full bg-[oklch(0.25_0.04_265)]", children: /* @__PURE__ */ jsx(motion.div, { initial: {
            width: 0
          }, animate: {
            width: `${result.eff}%`
          }, className: "h-full rounded-full", style: {
            background: "linear-gradient(90deg, var(--neon), var(--violet-accent))",
            boxShadow: "0 0 12px var(--neon)"
          } }) })
        ] }),
        /* @__PURE__ */ jsx(Link, { to: "/dashboard", className: "neon-glow-btn neon-glow-btn-hover block rounded-lg py-2.5 text-center text-sm font-semibold", children: "Save to Dashboard" })
      ] }) : /* @__PURE__ */ jsxs("div", { className: "text-center text-muted-foreground", children: [
        /* @__PURE__ */ jsx(Brain, { className: "mx-auto mb-4 h-12 w-12 text-[var(--neon)] opacity-60" }),
        /* @__PURE__ */ jsx("p", { children: "Adjust inputs and run prediction to see AI output." })
      ] }) })
    ] })
  ] });
}
function ContactSection() {
  const links = [{
    icon: Github,
    label: "GitHub",
    href: "https://github.com/Poornitha2023"
  }, {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/poornitha-yanamala/"
  }, {
    icon: Mail,
    label: "Email",
    href: "mailto:yanamalapoornitha2023@gmail.com"
  }, {
    icon: FileText,
    label: "Documentation",
    href: "#"
  }];
  return /* @__PURE__ */ jsxs("footer", { id: "contact", className: "border-t border-[oklch(0.85_0.17_200/0.15)] px-6 py-16 md:px-12 lg:px-16", children: [
    /* @__PURE__ */ jsx(SectionHeader, { eyebrow: "Contact", title: "Get in Touch" }),
    /* @__PURE__ */ jsx("div", { className: "mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4", children: links.map((l) => /* @__PURE__ */ jsxs("a", { href: l.href, className: "glass group flex items-center gap-3 p-5 transition-all hover:shadow-[0_0_30px_var(--neon-glow)]", children: [
      /* @__PURE__ */ jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-lg neon-border text-[var(--neon)]", children: /* @__PURE__ */ jsx(l.icon, { className: "h-5 w-5" }) }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "font-semibold", children: l.label }),
        /* @__PURE__ */ jsx("div", { className: "text-xs text-muted-foreground", children: "Connect →" })
      ] })
    ] }, l.label)) }),
    /* @__PURE__ */ jsxs("div", { className: "mt-12 flex flex-col items-center justify-between gap-4 border-t border-[oklch(0.85_0.17_200/0.1)] pt-6 text-xs text-muted-foreground sm:flex-row", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " Sleep Quality AI — Research Project"
      ] }),
      /* @__PURE__ */ jsx(Link, { to: "/login", className: "hover:text-[var(--neon)]", children: "Researcher Login" })
    ] })
  ] });
}
function SectionHeader({
  eyebrow,
  title,
  icon: Icon
}) {
  return /* @__PURE__ */ jsxs(motion.div, { initial: {
    opacity: 0,
    y: 20
  }, whileInView: {
    opacity: 1,
    y: 0
  }, viewport: {
    once: true
  }, className: "text-center", children: [
    /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 rounded-full border border-[oklch(0.85_0.17_200/0.3)] bg-[oklch(0.85_0.17_200/0.05)] px-4 py-1.5 text-xs uppercase tracking-widest neon-text", children: [
      Icon && /* @__PURE__ */ jsx(Icon, { className: "h-3.5 w-3.5" }),
      " ",
      eyebrow
    ] }),
    /* @__PURE__ */ jsx("h2", { className: "mt-4 font-display text-4xl font-bold sm:text-5xl", children: title })
  ] });
}
export {
  Home as component
};
