import { json, error, readJson, withCors } from "../_lib.js";

export async function onRequest(context) {
  const { request, env } = context;

  if (request.method === "OPTIONS") return withCors(new Response(null, { status: 204 }));

  if (request.method === "GET") {
    const rs = await env.DB.prepare(
      "SELECT * FROM bookings ORDER BY createdAt DESC"
    ).all();
    return withCors(json(rs.results ?? []));
  }

  if (request.method === "POST") {
    const body = await readJson(request);
    if (!body) return withCors(error(400, "Invalid JSON"));

    const id = crypto.randomUUID();
    const createdAt = new Date().toISOString();

    const required = ["userId","fullName","email","topicId","topicName","examDate","examType","examiner","status"];
    for (const k of required) {
      if (!body[k] || String(body[k]).trim() === "") return withCors(error(400, `Missing ${k}`));
    }

    await env.DB.prepare(
      `INSERT INTO bookings (
        id, userId, fullName, email, topicId, topicName, subtopicName, examDate, examType, examiner,
        status, examResult, examScore, examinerNotes, createdAt, completedAt
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(
      id,
      String(body.userId),
      String(body.fullName),
      String(body.email).toLowerCase(),
      String(body.topicId),
      String(body.topicName),
      String(body.subtopicName || ""),
      String(body.examDate),
      String(body.examType),
      String(body.examiner),
      String(body.status),
      String(body.examResult || ""),
      String(body.examScore || ""),
      String(body.examinerNotes || ""),
      createdAt,
      body.completedAt ? String(body.completedAt) : null
    ).run();

    return withCors(json({ id, createdAt }, { status: 201 }));
  }

  return withCors(error(405, "Method not allowed"));
}
