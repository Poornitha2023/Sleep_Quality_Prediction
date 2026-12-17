import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { motion } from "framer-motion";
import { useState } from "react";
import { Activity, ArrowLeft } from "lucide-react";
import { signIn } from "@/backend/auth.functions";

export const Route = createFileRoute("/login")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Login — Sleep Quality Prediction" },
      { name: "description", content: "Sign in to the Sleep Quality AI Researcher Portal to run predictions and view your dashboard." },
      { property: "og:title", content: "Login — Sleep Quality Prediction" },
      { property: "og:description", content: "Sign in to the Sleep Quality AI Researcher Portal." },
      { property: "og:url", content: "https://slumber-predict.lovable.app/login" },
    ],
    links: [
      { rel: "canonical", href: "https://slumber-predict.lovable.app/login" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const signInFn = useServerFn(signIn);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const result = await signInFn({ data: { email, password } });
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('sleep_quality_ai_token', result.token);
      }
      navigate({ to: "/dashboard" });
    } catch (err: any) {
      setError(err.message ?? "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center px-4">
      <Link to="/" className="absolute left-6 top-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-[var(--neon)]">
        <ArrowLeft className="h-4 w-4" /> Back
      </Link>
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="glass w-full max-w-md p-8 neon-border"
      >
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl neon-border">
            <Activity className="h-7 w-7 text-[var(--neon)]" />
          </div>
          <h1 className="text-2xl font-bold neon-text">Login to Your Account</h1>
          <p className="mt-2 text-sm text-muted-foreground">Enter your email and password to open the dashboard.</p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Email</label>
            <input
              type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="researcher@sleepai.com"
              className="w-full rounded-lg border border-[oklch(0.85_0.17_200/0.2)] bg-[oklch(0.18_0.03_260/0.6)] px-4 py-2.5 text-sm outline-none transition focus:border-[var(--neon)] focus:shadow-[0_0_15px_var(--neon-glow)]"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Password</label>
            <input
              type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg border border-[oklch(0.85_0.17_200/0.2)] bg-[oklch(0.18_0.03_260/0.6)] px-4 py-2.5 text-sm outline-none transition focus:border-[var(--neon)] focus:shadow-[0_0_15px_var(--neon-glow)]"
            />
          </div>
          {error && <p className="rounded-md bg-[oklch(0.70_0.22_25/0.1)] px-3 py-2 text-xs text-[var(--pink-accent)]">{error}</p>}
          <button
            type="submit" disabled={loading}
            className="neon-glow-btn neon-glow-btn-hover w-full rounded-lg py-2.5 text-sm font-semibold disabled:opacity-60"
          >
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>
        <p className="mt-4 text-center text-xs text-muted-foreground">
          Don’t have an account? <Link to="/signup" className="text-[var(--neon)] hover:underline">Sign up here</Link>.
        </p>
      </motion.div>
    </main>
  );
}
