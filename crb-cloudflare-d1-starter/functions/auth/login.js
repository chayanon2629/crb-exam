import { json, error, readJson, withCors } from "../_lib.js";
import { hashPassword } from "../_password.js";

export async function onRequest(context) {
  const { request, env } = context;

  if (request.method === "OPTIONS") return withCors(new Response(null, { status: 204 }));
  if (request.method !== "POST") return withCors(error(405, "Method not allowed"));

  const body = await readJson(request);
  if (!body) return withCors(error(400, "Invalid JSON"));

  const email = (body.email || "").trim().toLowerCase();
  const password = body.password || "";
  if (!email || !password) return withCors(error(400, "Missing fields"));

  const row = await env.DB.prepare(
    "SELECT userId, fullName, email, passwordSalt, passwordHash FROM users WHERE email = ?"
  ).bind(email).first();

  if (!row) return withCors(error(401, "Invalid credentials"));

  const { hash } = await hashPassword(password, row.passwordSalt);
  if (hash !== row.passwordHash) return withCors(error(401, "Invalid credentials"));

  return withCors(json({ userId: row.userId, fullName: row.fullName, email: row.email }));
}
