import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import {
  createUser,
  findUserByEmail,
  hashPassword,
  verifyPassword,
  createSession,
  deleteSession,
  findSession,
  findUserById,
} from "@/integrations/auth.server";

const AuthInput = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const signUp = createServerFn({ method: "POST" })
  .validator((input: unknown) => AuthInput.parse(input))
  .handler(async ({ data }) => {
    console.log("🔐 SIGNUP REQUEST:", data.email);
    
    const existing = await findUserByEmail(data.email);
    if (existing) {
      console.error("❌ Email already exists:", data.email);
      throw new Error("Email already exists.");
    }

    const passwordHash = hashPassword(data.password);
    console.log("✅ Password hashed");
    
    const user = await createUser(data.email, passwordHash);
    console.log("✅ User created:", user);
    
    const token = await createSession(user.id);
    console.log("✅ Session created");

    return { token, user };
  });

export const signIn = createServerFn({ method: "POST" })
  .validator((input: unknown) => AuthInput.parse(input))
  .handler(async ({ data }) => {
    const user = await findUserByEmail(data.email);
    if (!user) {
      throw new Error("Invalid email or password.");
    }

    const valid = await verifyPassword(data.password, user.password_hash);
    if (!valid) {
      throw new Error("Invalid email or password.");
    }

    const token = await createSession(user._id.toString());
    return { token, user: { id: user._id.toString(), email: user.email } };
  });

export const signOut = createServerFn({ method: "POST" })
  .handler(async (opts: any) => {
    const context = opts?.context;
    if (!context?.token) {
      throw new Error("No auth token provided.");
    }
    await deleteSession(context.token);
    return { ok: true };
  });

export const getAuthenticatedUser = createServerFn({ method: "GET" })
  .handler(async (opts: any) => {
    const context = opts?.context;
    if (!context?.token) {
      throw new Error("Not authenticated");
    }
    
    const session = await findSession(context.token);
    if (!session) {
      throw new Error("Session not found");
    }
    
    const user = await findUserById(session.user_id);
    if (!user) {
      throw new Error("User not found");
    }
    
    return { id: user._id.toString(), email: user.email };
  });
