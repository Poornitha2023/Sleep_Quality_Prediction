import { jsxs, jsx } from "react/jsx-runtime";
import { Home, LayoutDashboard, Microscope, BarChart3, Zap, Mail, LogIn } from "lucide-react";
import { useRouterState, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
const items = [
  { icon: Home, label: "Home", href: "/#home", id: "home" },
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard", id: "dashboard" },
  { icon: Microscope, label: "Features", href: "/#tft", id: "tft" },
  { icon: BarChart3, label: "Updates", href: "/#results", id: "results" },
  { icon: Zap, label: "Predict", href: "/#predict", id: "predict" },
  { icon: Mail, label: "Contact", href: "/#contact", id: "contact" }
];
function Sidebar() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return /* @__PURE__ */ jsxs("aside", { className: "fixed left-0 top-0 z-40 hidden h-screen w-20 flex-col items-center justify-between border-r border-[oklch(0.85_0.17_200/0.15)] bg-[#0B0F19]/80 py-6 backdrop-blur-xl md:flex", children: [
    /* @__PURE__ */ jsx(Link, { to: "/", "aria-label": "Sleep Quality Prediction Home", className: "flex h-12 w-12 items-center justify-center rounded-lg neon-border", children: /* @__PURE__ */ jsx("span", { className: "font-display text-lg font-bold neon-text", children: "SQ" }) }),
    /* @__PURE__ */ jsx("nav", { className: "flex flex-1 flex-col items-center justify-center gap-3", children: items.map((item) => {
      const isActive = item.href === "/dashboard" && path === "/dashboard";
      return /* @__PURE__ */ jsxs("a", { href: item.href, "aria-label": item.label, className: "group relative", children: [
        /* @__PURE__ */ jsx(
          motion.div,
          {
            whileHover: { scale: 1.15 },
            className: `flex h-11 w-11 items-center justify-center rounded-lg transition-all hover:text-[var(--neon)] hover:shadow-[0_0_20px_var(--neon-glow)] hover:bg-[oklch(0.85_0.17_200/0.08)] ${isActive ? "text-[var(--neon)] bg-[oklch(0.85_0.17_200/0.1)]" : "text-muted-foreground"}`,
            children: /* @__PURE__ */ jsx(item.icon, { className: "h-5 w-5" })
          }
        ),
        /* @__PURE__ */ jsx("span", { className: "pointer-events-none absolute left-14 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md bg-[#0B0F19] px-3 py-1.5 text-xs font-medium text-[var(--neon)] opacity-0 shadow-[0_0_15px_var(--neon-glow)] transition-opacity group-hover:opacity-100 border border-[oklch(0.85_0.17_200/0.3)]", children: item.label })
      ] }, item.id);
    }) }),
    /* @__PURE__ */ jsxs(Link, { to: "/login", "aria-label": "Login", className: "group relative", children: [
      /* @__PURE__ */ jsx(motion.div, { whileHover: { scale: 1.15 }, className: "flex h-11 w-11 items-center justify-center rounded-lg text-muted-foreground transition-all hover:text-[var(--neon)] hover:shadow-[0_0_20px_var(--neon-glow)]", children: /* @__PURE__ */ jsx(LogIn, { className: "h-5 w-5" }) }),
      /* @__PURE__ */ jsx("span", { className: "pointer-events-none absolute left-14 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md bg-[#0B0F19] px-3 py-1.5 text-xs text-[var(--neon)] opacity-0 transition-opacity group-hover:opacity-100 border border-[oklch(0.85_0.17_200/0.3)]", children: "Login" })
    ] })
  ] });
}
export {
  Sidebar as S
};
