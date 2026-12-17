import { jsxs, jsx } from "react/jsx-runtime";
import { useNavigate, Link } from "@tanstack/react-router";
import { c as createSsrRpc, u as useServerFn } from "./createSsrRpc-CTaPmQxO.js";
import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowLeft, Activity } from "lucide-react";
import { a as createServerFn } from "./server-Jk0aue_U.js";
import { z } from "zod";
import "node:async_hooks";
import "h3-v2";
import "@tanstack/router-core";
import "seroval";
import "@tanstack/history";
import "@tanstack/router-core/ssr/client";
import "@tanstack/router-core/ssr/server";
import "@tanstack/react-router/ssr/server";
const AuthInput = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});
const signUp = createServerFn({
  method: "POST"
}).validator((input) => AuthInput.parse(input)).handler(createSsrRpc("1f796d9fe3f1ffcd9564eb58d37ab04030dc28b0abac6e8dab8882a5e1a53f93"));
const signIn = createServerFn({
  method: "POST"
}).validator((input) => AuthInput.parse(input)).handler(createSsrRpc("7508d9033d01afa7619c17b2bbfae75e9a71d2f550c698c03ba783524ca9c6a3"));
createServerFn({
  method: "POST"
}).handler(createSsrRpc("c6cd86bd5a33ef7e61f43d17184922701f43cddb64e2ddc482a1317e3ec97e06"));
function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const signInFn = useServerFn(signIn);
  const signUpFn = useServerFn(signUp);
  const onSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const result = mode === "signup" ? await signUpFn({
        data: {
          email,
          password
        }
      }) : await signInFn({
        data: {
          email,
          password
        }
      });
      if (typeof window !== "undefined") {
        window.localStorage.setItem("sleep_quality_ai_token", result.token);
      }
      navigate({
        to: "/_authenticated/dashboard"
      });
    } catch (err) {
      setError(err.message ?? "Authentication failed");
    } finally {
      setLoading(false);
    }
  };
  return /* @__PURE__ */ jsxs("main", { className: "relative flex min-h-screen items-center justify-center px-4", children: [
    /* @__PURE__ */ jsxs(Link, { to: "/", className: "absolute left-6 top-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-[var(--neon)]", children: [
      /* @__PURE__ */ jsx(ArrowLeft, { className: "h-4 w-4" }),
      " Back"
    ] }),
    /* @__PURE__ */ jsxs(motion.div, { initial: {
      opacity: 0,
      y: 20
    }, animate: {
      opacity: 1,
      y: 0
    }, className: "glass w-full max-w-md p-8 neon-border", children: [
      /* @__PURE__ */ jsxs("div", { className: "mb-8 flex flex-col items-center text-center", children: [
        /* @__PURE__ */ jsx("div", { className: "mb-4 flex h-14 w-14 items-center justify-center rounded-xl neon-border", children: /* @__PURE__ */ jsx(Activity, { className: "h-7 w-7 text-[var(--neon)]" }) }),
        /* @__PURE__ */ jsxs("h1", { className: "text-2xl font-bold", children: [
          /* @__PURE__ */ jsx("span", { className: "neon-text", children: mode === "signin" ? "Welcome" : "Create" }),
          " ",
          mode === "signin" ? "Back" : "Account"
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Sleep Quality AI · Researcher Portal" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mb-6 grid grid-cols-2 gap-2 rounded-lg border border-[oklch(0.85_0.17_200/0.2)] p-1", children: ["signin", "signup"].map((m) => /* @__PURE__ */ jsx("button", { onClick: () => setMode(m), type: "button", className: `rounded-md py-1.5 text-xs font-semibold uppercase tracking-wider transition ${mode === m ? "bg-[oklch(0.85_0.17_200/0.15)] text-[var(--neon)]" : "text-muted-foreground hover:text-foreground"}`, children: m === "signin" ? "Sign In" : "Sign Up" }, m)) }),
      /* @__PURE__ */ jsxs("form", { onSubmit, className: "space-y-4", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-xs font-medium text-muted-foreground", children: "Email" }),
          /* @__PURE__ */ jsx("input", { type: "email", required: true, value: email, onChange: (e) => setEmail(e.target.value), placeholder: "researcher@sleepai.com", className: "w-full rounded-lg border border-[oklch(0.85_0.17_200/0.2)] bg-[oklch(0.18_0.03_260/0.6)] px-4 py-2.5 text-sm outline-none transition focus:border-[var(--neon)] focus:shadow-[0_0_15px_var(--neon-glow)]" })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-xs font-medium text-muted-foreground", children: "Password" }),
          /* @__PURE__ */ jsx("input", { type: "password", required: true, minLength: 6, value: password, onChange: (e) => setPassword(e.target.value), placeholder: "••••••••", className: "w-full rounded-lg border border-[oklch(0.85_0.17_200/0.2)] bg-[oklch(0.18_0.03_260/0.6)] px-4 py-2.5 text-sm outline-none transition focus:border-[var(--neon)] focus:shadow-[0_0_15px_var(--neon-glow)]" })
        ] }),
        error && /* @__PURE__ */ jsx("p", { className: "rounded-md bg-[oklch(0.70_0.22_25/0.1)] px-3 py-2 text-xs text-[var(--pink-accent)]", children: error }),
        /* @__PURE__ */ jsx("button", { type: "submit", disabled: loading, className: "neon-glow-btn neon-glow-btn-hover w-full rounded-lg py-2.5 text-sm font-semibold disabled:opacity-60", children: loading ? "Please wait…" : mode === "signin" ? "Sign In" : "Create Account" })
      ] })
    ] })
  ] });
}
export {
  LoginPage as component
};
