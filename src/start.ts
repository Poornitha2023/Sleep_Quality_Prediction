import { createStart, createMiddleware } from "@tanstack/react-start";

import { renderErrorPage } from "./lib/error-page";

const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

let middlewares: any[] = [];

// Auth token attacher is handled by auth-attacher.client.ts directly
// No need to dynamically inject it here

export const startInstance = createStart(() => ({
  functionMiddleware: middlewares,
  requestMiddleware: [errorMiddleware],
}));
