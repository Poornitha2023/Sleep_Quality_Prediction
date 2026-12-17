import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, useRouter, Link, Outlet, HeadContent, Scripts, createFileRoute, lazyRouteComponent, redirect, createRouter } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect } from "react";
const appCss = "/assets/styles-CRmzKjN-.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-7xl font-bold neon-text", children: "404" }),
    /* @__PURE__ */ jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist." }),
    /* @__PURE__ */ jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsx(Link, { to: "/", className: "neon-glow-btn neon-glow-btn-hover inline-flex items-center justify-center rounded-md px-5 py-2 text-sm font-semibold", children: "Go home" }) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  const router2 = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong. Try refreshing." }),
    /* @__PURE__ */ jsx("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: /* @__PURE__ */ jsx("button", { onClick: () => {
      router2.invalidate();
      reset();
    }, className: "neon-glow-btn neon-glow-btn-hover rounded-md px-4 py-2 text-sm font-semibold", children: "Try again" }) })
  ] }) });
}
const Route$5 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Sleep Quality Prediction — AI Healthcare Research" },
      { name: "description", content: "Predicting sleep quality from wearable-device activity data using Ensemble Learning and Temporal Fusion Transformer (TFT)." },
      { property: "og:title", content: "Sleep Quality Prediction — AI Healthcare" },
      { property: "og:description", content: "Predicting sleep quality from wearable-device activity data using Ensemble Learning and Temporal Fusion Transformer." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700;800&display=swap" }
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Sleep Quality AI Research",
        url: "https://slumber-predict.lovable.app/"
      })
    }]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$5.useRouteContext();
  return /* @__PURE__ */ jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsx(Outlet, {}) });
}
const BASE_URL = "https://slumber-predict.lovable.app";
const Route$4 = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/login", changefreq: "monthly", priority: "0.5" }
        ];
        const urls = entries.map(
          (e) => [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`
          ].filter(Boolean).join("\n")
        );
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`
        ].join("\n");
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600"
          }
        });
      }
    }
  }
});
const $$splitComponentImporter$3 = () => import("./login-VO1O8e-C.js");
const Route$3 = createFileRoute("/login")({
  head: () => ({
    meta: [{
      title: "Login — Sleep Quality Prediction"
    }, {
      name: "description",
      content: "Sign in to the Sleep Quality AI Researcher Portal to run predictions and view your dashboard."
    }, {
      property: "og:title",
      content: "Login — Sleep Quality Prediction"
    }, {
      property: "og:description",
      content: "Sign in to the Sleep Quality AI Researcher Portal."
    }, {
      property: "og:url",
      content: "https://slumber-predict.lovable.app/login"
    }],
    links: [{
      rel: "canonical",
      href: "https://slumber-predict.lovable.app/login"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./route-BFsOu0JM.js");
const Route$2 = createFileRoute("/_authenticated")({
  ssr: false,
  // Client-only route; skips server-side rendering
  beforeLoad: async () => {
    if (typeof window === "undefined") {
      return {};
    }
    const token = window.localStorage?.getItem?.("sleep_quality_ai_token");
    if (!token) throw redirect({
      to: "/login"
    });
    return {
      token
    };
  },
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./index-BPWwsnVu.js");
const Route$1 = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "Sleep Quality Prediction — AI Healthcare Research"
    }, {
      name: "description",
      content: "Predict sleep quality from wearable-device activity using Ensemble Learning and Temporal Fusion Transformer."
    }, {
      property: "og:title",
      content: "Sleep Quality Prediction — AI Healthcare Research"
    }, {
      property: "og:description",
      content: "Predict sleep quality from wearable-device activity using Ensemble Learning and Temporal Fusion Transformer."
    }, {
      property: "og:url",
      content: "https://slumber-predict.lovable.app/"
    }, {
      property: "og:type",
      content: "website"
    }, {
      property: "og:image",
      content: "https://slumber-predict.lovable.app/og-image.jpg"
    }, {
      name: "twitter:card",
      content: "summary_large_image"
    }],
    links: [{
      rel: "canonical",
      href: "https://slumber-predict.lovable.app/"
    }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "Sleep Quality Prediction",
        description: "AI-powered sleep quality prediction from wearable data using Ensemble Learning and Temporal Fusion Transformer.",
        url: "https://slumber-predict.lovable.app/"
      })
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./dashboard-DdODg8LP.js");
const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [{
      title: "Dashboard — Sleep Quality AI"
    }, {
      name: "description",
      content: "Researcher dashboard for running sleep quality predictions and tracking results over time."
    }, {
      property: "og:title",
      content: "Dashboard — Sleep Quality AI"
    }, {
      property: "og:description",
      content: "Run predictions, track trends, and review your sleep quality research data."
    }, {
      property: "og:url",
      content: "https://slumber-predict.lovable.app/dashboard"
    }],
    links: [{
      rel: "canonical",
      href: "https://slumber-predict.lovable.app/dashboard"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const SitemapDotxmlRoute = Route$4.update({
  id: "/sitemap.xml",
  path: "/sitemap.xml",
  getParentRoute: () => Route$5
});
const LoginRoute = Route$3.update({
  id: "/login",
  path: "/login",
  getParentRoute: () => Route$5
});
const AuthenticatedRouteRoute = Route$2.update({
  id: "/_authenticated",
  getParentRoute: () => Route$5
});
const IndexRoute = Route$1.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$5
});
const AuthenticatedDashboardRoute = Route.update({
  id: "/dashboard",
  path: "/dashboard",
  getParentRoute: () => AuthenticatedRouteRoute
});
const AuthenticatedRouteRouteChildren = {
  AuthenticatedDashboardRoute
};
const AuthenticatedRouteRouteWithChildren = AuthenticatedRouteRoute._addFileChildren(AuthenticatedRouteRouteChildren);
const rootRouteChildren = {
  IndexRoute,
  AuthenticatedRouteRoute: AuthenticatedRouteRouteWithChildren,
  LoginRoute,
  SitemapDotxmlRoute
};
const routeTree = Route$5._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  Route as R,
  router as r
};
