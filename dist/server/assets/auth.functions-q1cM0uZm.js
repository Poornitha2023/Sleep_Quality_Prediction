import { c as createServerRpc } from "./createServerRpc-BzSKeECc.js";
import { a as createServerFn } from "./server-Jk0aue_U.js";
import { z } from "zod";
import { f as findUserByEmail, h as hashPassword, c as createUser, a as createSession, v as verifyPassword, d as deleteSession } from "./auth.server-DQ_aLxx0.js";
import "node:async_hooks";
import "h3-v2";
import "@tanstack/router-core";
import "seroval";
import "@tanstack/history";
import "@tanstack/router-core/ssr/client";
import "@tanstack/router-core/ssr/server";
import "react";
import "@tanstack/react-router";
import "react/jsx-runtime";
import "@tanstack/react-router/ssr/server";
import "node:crypto";
import "mongodb";
const AuthInput = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});
const signUp_createServerFn_handler = createServerRpc({
  id: "1f796d9fe3f1ffcd9564eb58d37ab04030dc28b0abac6e8dab8882a5e1a53f93",
  name: "signUp",
  filename: "src/backend/auth.functions.ts"
}, (opts) => signUp.__executeServer(opts));
const signUp = createServerFn({
  method: "POST"
}).validator((input) => AuthInput.parse(input)).handler(signUp_createServerFn_handler, async ({
  data
}) => {
  const existing = await findUserByEmail(data.email);
  if (existing) {
    throw new Error("Email already exists.");
  }
  const passwordHash = hashPassword(data.password);
  const user = await createUser(data.email, passwordHash);
  const token = await createSession(user.id);
  return {
    token,
    user
  };
});
const signIn_createServerFn_handler = createServerRpc({
  id: "7508d9033d01afa7619c17b2bbfae75e9a71d2f550c698c03ba783524ca9c6a3",
  name: "signIn",
  filename: "src/backend/auth.functions.ts"
}, (opts) => signIn.__executeServer(opts));
const signIn = createServerFn({
  method: "POST"
}).validator((input) => AuthInput.parse(input)).handler(signIn_createServerFn_handler, async ({
  data
}) => {
  const user = await findUserByEmail(data.email);
  if (!user) {
    throw new Error("Invalid email or password.");
  }
  const valid = await verifyPassword(data.password, user.password_hash);
  if (!valid) {
    throw new Error("Invalid email or password.");
  }
  const token = await createSession(user._id.toString());
  return {
    token,
    user: {
      id: user._id.toString(),
      email: user.email
    }
  };
});
const signOut_createServerFn_handler = createServerRpc({
  id: "c6cd86bd5a33ef7e61f43d17184922701f43cddb64e2ddc482a1317e3ec97e06",
  name: "signOut",
  filename: "src/backend/auth.functions.ts"
}, (opts) => signOut.__executeServer(opts));
const signOut = createServerFn({
  method: "POST"
}).handler(signOut_createServerFn_handler, async ({
  context
}) => {
  if (!context.token) {
    throw new Error("No auth token provided.");
  }
  await deleteSession(context.token);
  return {
    ok: true
  };
});
export {
  signIn_createServerFn_handler,
  signOut_createServerFn_handler,
  signUp_createServerFn_handler
};
