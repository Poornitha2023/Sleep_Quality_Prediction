import { c as createMiddleware, g as getRequest } from "./server-Jk0aue_U.js";
import { b as findSession, e as findUserById } from "./auth.server-DQ_aLxx0.js";
const requireAuth = createMiddleware({ type: "function" }).server(
  async ({ next }) => {
    const request = getRequest();
    if (!request?.headers) {
      throw new Error("Unauthorized: No request headers available");
    }
    const authHeader = request.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new Error("Unauthorized: No authorization header provided");
    }
    const token = authHeader.replace("Bearer ", "");
    if (!token) {
      throw new Error("Unauthorized: No token provided");
    }
    const session = await findSession(token);
    if (!session) {
      throw new Error("Unauthorized: Invalid or expired session");
    }
    const user = await findUserById(session.user_id);
    if (!user) {
      throw new Error("Unauthorized: User not found");
    }
    return next({
      context: {
        userId: session.user_id,
        token,
        user: { id: user._id.toString(), email: user.email }
      }
    });
  }
);
export {
  requireAuth as r
};
