import { json, error, readJson, withCors } from "../_lib.js";

export async function onRequest(context) {
  const { request, env, params } = context;
  const id = params.id;

  if (request.method === "OPTIONS") return withCors(new Response(null, { status: 204 }));

  if (request.method === "PATCH") {
    const body = await readJson(request);
    if (!body) return withCors(error(400, "Invalid JSON"));

    const status = String(body.status || "");
    const examResult = String(body.examResult || "");
    const examScore = String(body.examScore || "");
    const examinerNotes = String(body.examinerNotes || "");
    const completedAt = body.completedAt ? String(body.completedAt) : null;

    const res = await env.DB.prepare(
      `UPDATE bookings
       SET status = ?, examResult = ?, examScore = ?, examinerNotes = ?, completedAt = ?
       WHERE id = ?`
    ).bind(status, examResult, examScore, examinerNotes, completedAt, id).run();

    if ((res.changes || 0) === 0) return withCors(error(404, "Not found"));
    return withCors(json({ ok: true }));
  }

  if (request.method === "DELETE") {
    const res = await env.DB.prepare("DELETE FROM bookings WHERE id = ?").bind(id).run();
    if ((res.changes || 0) === 0) return withCors(error(404, "Not found"));
    return withCors(json({ ok: true }));
  }

  return withCors(error(405, "Method not allowed"));
}
