import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated")({
  ssr: false, // Client-only route; skips server-side rendering
  beforeLoad: async () => {
    if (typeof window === 'undefined') {
      // Server-side: no-op (ssr: false prevents this in practice)
      return {};
    }
    const pathname = window.location.pathname;
    // Client-side: check auth token using string key
    const token = window.localStorage?.getItem?.('sleep_quality_ai_token');
    if (!token) throw redirect({ to: "/login" });
    
    return { token };
  },
  component: () => <Outlet />,
});
