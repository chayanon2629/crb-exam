import { json, error, readJson, withCors } from "./_lib.js";
import { hashPassword } from "./_password.js";

export async function onRequest(context) {
  const { request, env } = context;

  if (request.method === "OPTIONS") return withCors(new Response(null, { status: 204 }));

  try {
    if (request.method === "GET") {
      const rs = await env.DB.prepare(
        "SELECT userId, fullName, email, createdAt FROM users ORDER BY createdAt DESC"
      ).all();

      return withCors(json(rs.results ?? []));
    }

    if (request.method === "POST") {
      const body = await readJson(request);
      if (!body) return withCors(error(400, "Invalid JSON"));

      const fullName = (body.fullName || "").trim();
      const email = (body.email || "").trim().toLowerCase();
      const password = body.password || "";

      if (!fullName || !email || !password) return withCors(error(400, "Missing fields"));

      const userId = (body.userId && String(body.userId)) || crypto.randomUUID();
      const createdAt = new Date().toISOString();

      const { salt, hash } = await hashPassword(password);

      await env.DB.prepare(
        "INSERT INTO users (userId, fullName, email, passwordSalt, passwordHash, createdAt) VALUES (?, ?, ?, ?, ?, ?)"
      ).bind(userId, fullName, email, salt, hash, createdAt).run();

      return withCors(json({ userId, fullName, email, createdAt }, { status: 201 }));
    }

    return withCors(error(405, "Method not allowed"));
  } catch (e) {
    return withCors(error(500, "Database error"));
  }
}
