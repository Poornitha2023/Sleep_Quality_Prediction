import { createServerFn } from "@tanstack/react-start";
import { findSession, findUserById } from "@/integrations/auth.server";
import { getRequest } from "@tanstack/react-start/server";

export const getUserFromToken = createServerFn({ method: "GET" })
  .handler(async () => {
    const request = getRequest();
    
    if (!request?.headers) {
      throw new Error("Unauthorized");
    }
    
    const authHeader = request.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new Error("Unauthorized");
    }
    
    const token = authHeader.replace("Bearer ", "");
    if (!token) {
      throw new Error("Unauthorized");
    }
    
    const session = await findSession(token);
    if (!session) {
      throw new Error("Unauthorized");
    }
    
    const user = await findUserById(session.user_id);
    if (!user) {
      throw new Error("Unauthorized");
    }
    
    return {
      id: user._id.toString(),
      email: user.email,
    };
  });
