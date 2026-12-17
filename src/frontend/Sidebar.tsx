import { Home, BarChart3, Microscope, Mail, LogIn, LayoutDashboard, Zap, LogOut } from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { signOut } from "@/backend/auth.functions";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const items = [
  { icon: Home, label: "Home", href: "/#home", id: "home" },
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard", id: "dashboard" },
  { icon: Microscope, label: "Features", href: "/#tft", id: "tft" },
  { icon: BarChart3, label: "Updates", href: "/#results", id: "results" },
  { icon: Zap, label: "Predict", href: "/#predict", id: "predict" },
  { icon: Mail, label: "Contact", href: "/#contact", id: "contact" },
];

export function Sidebar() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const signOutFn = useServerFn(signOut);
  const [isAuthed, setIsAuthed] = useState(false);

  useEffect(() => {
    const check = () => setIsAuthed(!!(typeof window !== 'undefined' && window.localStorage?.getItem('sleep_quality_ai_token')));
    check();
    const onStorage = () => check();
    window.addEventListener?.('storage', onStorage);
    return () => window.removeEventListener?.('storage', onStorage);
  }, []);
  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-20 flex-col items-center justify-between border-r border-[oklch(0.85_0.17_200/0.15)] bg-[#0B0F19]/80 py-6 backdrop-blur-xl md:flex">
      <Link to="/" aria-label="Sleep Quality Prediction Home" className="flex h-12 w-12 items-center justify-center rounded-lg neon-border">
        <span className="font-display text-lg font-bold neon-text">SQ</span>
      </Link>
      <nav className="flex flex-1 flex-col items-center justify-center gap-3">
        {items.map((item) => {
          const isActive = item.href === "/dashboard" && path === "/dashboard";
          return (
            <Link key={item.id} to={item.href} aria-label={item.label} className="group relative">
              <motion.div
                whileHover={{ scale: 1.15 }}
                className={`flex h-11 w-11 items-center justify-center rounded-lg transition-all hover:text-[var(--neon)] hover:shadow-[0_0_20px_var(--neon-glow)] hover:bg-[oklch(0.85_0.17_200/0.08)] ${isActive ? "text-[var(--neon)] bg-[oklch(0.85_0.17_200/0.1)]" : "text-muted-foreground"}`}
              >
                <item.icon className="h-5 w-5" />
              </motion.div>
              <span className="pointer-events-none absolute left-14 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md bg-[#0B0F19] px-3 py-1.5 text-xs font-medium text-[var(--neon)] opacity-0 shadow-[0_0_15px_var(--neon-glow)] transition-opacity group-hover:opacity-100 border border-[oklch(0.85_0.17_200/0.3)]">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
      {isAuthed ? (
        <button aria-label="Sign out" onClick={async () => {
          try {
            await signOutFn();
          } catch (e) {
            // ignore
          }
          if (typeof window !== 'undefined') {
            window.localStorage.removeItem('sleep_quality_ai_token');
            window.location.href = '/login';
          }
        }} className="group relative">
          <motion.div whileHover={{ scale: 1.15 }} className="flex h-11 w-11 items-center justify-center rounded-lg text-muted-foreground transition-all hover:text-[var(--neon)] hover:shadow-[0_0_20px_var(--neon-glow)]">
            <LogOut className="h-5 w-5" />
          </motion.div>
          <span className="pointer-events-none absolute left-14 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md bg-[#0B0F19] px-3 py-1.5 text-xs text-[var(--neon)] opacity-0 transition-opacity group-hover:opacity-100 border border-[oklch(0.85_0.17_200/0.3)]">Sign out</span>
        </button>
      ) : (
        <Link to="/login" aria-label="Login" className="group relative">
          <motion.div whileHover={{ scale: 1.15 }} className="flex h-11 w-11 items-center justify-center rounded-lg text-muted-foreground transition-all hover:text-[var(--neon)] hover:shadow-[0_0_20px_var(--neon-glow)]">
            <LogIn className="h-5 w-5" />
          </motion.div>
          <span className="pointer-events-none absolute left-14 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md bg-[#0B0F19] px-3 py-1.5 text-xs text-[var(--neon)] opacity-0 transition-opacity group-hover:opacity-100 border border-[oklch(0.85_0.17_200/0.3)]">Login</span>
        </Link>
      )}
    </aside>
  );
}
